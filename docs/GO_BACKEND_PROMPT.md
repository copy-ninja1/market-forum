

Add a complete production-shaped Go API server to this repository. Do not rewrite the React frontend in this pass. The frontend currently talks to Firebase; the new server must cover that same product so a later cutover is a client change, not a domain redesign.

The server must be **secure by default**, **encrypt sensitive data in transit and at rest**, and be **architected and load-tested to hold 15,000 concurrent users** (mixed HTTP + WebSocket) on a horizontally scaled API tier.

## Project context

Repo: Student Market Forum (campus marketplace). Root layout today:

- `frontend/` — React 19 + TypeScript + Vite + HeroUI + Tailwind. Feature folders: auth, listings, categories, profiles, reports, admin.
- `docs/` — architecture, data model, security, testing (still describe the old Firebase layout; update them as part of this work).
- `.github/workflows/` — add a Go CI workflow.
- No `backend/` directory yet.

Product (see `frontend/PRD.md` and `docs/DATA_MODEL.md`):

- Visitors browse/search/filter public listings and open detail pages without signing in.
- Members register, sign in, manage a profile, CRUD their own listings, upload 1–2 images, report listings.
- Admins moderate reports and manage categories. Admin is a privileged role, never a user-editable profile field.
- No payments, escrow, delivery, ratings, or in-app chat in MVP.
- Currency for new listings is NGN.
- Default browse shows `active` listings only. `hidden` is never public.
- Search is token/prefix matching on listing title/keywords, plus category, availability, and sort (newest, price asc/desc). Cursor pagination, page size 12.

Read before coding: `frontend/PRD.md`, `docs/DATA_MODEL.md`, `docs/SECURITY.md`, `frontend/src/features/*/types`, `frontend/src/features/*/schemas`, `frontend/src/constants/app.constants.ts`, `frontend/scripts/seed-categories.ts`.

## Locked stack

| Concern | Choice |
|---|---|
| HTTP | Gin, `http.Server` with explicit timeouts |
| DB | PostgreSQL 16 |
| Pooling | PgBouncer in transaction mode in front of Postgres |
| Cache / pub-sub / rate-limit | Redis 7 (required, not optional) |
| Data access | sqlc (not GORM). Hand-written SQL + generated Go. |
| Migrations | golang-migrate (`backend/migrations`) |
| Auth | JWT access + opaque rotating refresh tokens (`golang-jwt/jwt/v5`) |
| Password hashing | **argon2id** (not bcrypt). Use `golang.org/x/crypto/argon2`. |
| Field encryption | AES-256-GCM via envelope encryption (see Encryption) |
| Validation | go-playground/validator/v10 on request DTOs |
| API docs | swaggo/swag → `/swagger/index.html` (disabled or basic-auth in prod) |
| Logging | uber-go/zap, JSON in prod. Never log secrets, tokens, or plaintext PII. |
| Config | spf13/viper from env + `backend/configs/config.yaml` |
| Tests | stretchr/testify, httptest, testcontainers-go for Postgres **and** Redis |
| WebSockets | gorilla/websocket **plus Redis adapter** so WS works across N API instances |
| Object storage | S3-compatible API (MinIO in compose, AWS S3/R2 in prod). No local-disk images in the default path. |
| IDs | UUID (`google/uuid`) |
| Module | `github.com/copy-ninja1/market-forum/backend` |
| Metrics | Prometheus `/metrics` (process, http, db pool, redis, ws, cache) |
| Tracing | OpenTelemetry hooks on HTTP + sql (no-op exporter in dev) |

Do not add GORM, Echo, Fiber, Logrus, bcrypt as the primary hasher, or a second config library. Do not store listing images on the API container filesystem as the production design.

## Scale target: 15,000 concurrent users

Treat **15,000 concurrent users** as the hard capacity goal, not a slogan.

Definition of concurrent user for this project:

- Up to 15,000 clients with a live session at the same time.
- Mix: ~80% browse/read, ~15% authenticated writes (listing/profile), ~5% WebSocket subscribers (public listing room + a small admin room).
- Peak: ~3,000–5,000 HTTP requests/second bursts on browse, plus ~2,000–4,000 concurrent WebSocket connections.
- p95 browse latency **< 100ms** from API (excluding image CDN) on a warm cache.
- p95 authenticated write **< 300ms**.
- Error rate **< 0.1%** at the target, excluding client 4xx.

This **cannot** be a single-process Gin server with in-memory WS hub and local disk. Design for **stateless, horizontally scaled API replicas** behind a load balancer.

### Required architecture for that load

1. **N API replicas** (start compose with 2; document 4–8 replicas for 15k). No in-memory session store. JWT access tokens are stateless; refresh-token hashes live in Redis + Postgres.
2. **PgBouncer** transaction pooling. Postgres `max_connections` stays modest (e.g. 100–200). API `pgx` pool per replica: small (10–20). Total backend connections through pgbouncer, never `replicas × huge pool`.
3. **Redis** for:
   - hot public listing pages and category list (short TTL, stampede protection)
   - rate limiting (token bucket / sliding window)
   - refresh-token denylist and reuse detection
   - WebSocket pub/sub between replicas
   - optional login-backoff counters
4. **S3-compatible object storage + CDN-friendly cache headers** for images. API never streams original bytes through Gin on the hot path if a public URL exists.
5. **Cursor pagination only.** No `OFFSET`. Default page size 12, max 50.
6. **Prepared statements via sqlc.** Covering indexes for the browse query (status+created_at, status+price, category+status, GIN `search_keywords`).
7. **Read-vs-write path split in code:** public GET listings hit cache then DB; writes invalidate the relevant keys after commit.
8. **Timeouts everywhere:** http read/write/idle, handler `context.WithTimeout`, pgx statement timeout, Redis deadline, WS write deadline.
9. **Graceful shutdown:** stop accepting, drain in-flight (≤ 15s), unsubscribe WS, close pools.
10. **Backpressure:** bounded WS send queues; drop slow consumers; 429 with `Retry-After` when rate-limited; gin `MaxMultipartMemory` and body size limits.
11. **Gzip / `jsoniter` or std `encoding/json` with pre-allocated DTOs.** Prefer stdlib json unless a benchmark in-repo proves otherwise. Do not premature-micro-optimize handlers before indexes and pooling.
12. **Load test is part of the deliverable**, not a future idea. Ship `backend/scripts/loadtest.js` (k6) or equivalent that ramps to 15k VUs against docker-compose (or a documented scaled profile) and writes a results note in `docs/TESTING.md`. If the laptop cannot actually hold 15k, ship a **scaled-down profile** (e.g. 500 VUs) plus a **capacity model** (connections, pool math, replica count) that shows how 15k is reached on a 4-replica + pgbouncer + redis + postgres 8 vCPU box. Do not claim 15k without either a test or a numeric model.

### Capacity math to encode in comments/README

Document these numbers and size compose/prod accordingly:

- Postgres through PgBouncer: target ≤ 80 active server connections.
- Per API replica pgx pool: 10–20.
- Redis: one instance for MVP, `allkeys-lru` for cache prefix only; token keys are not evicted (use a dedicated Redis DB or instance for tokens/ratelimit vs cache).
- File descriptors: raise `ulimit -n` in Docker (`nofile: 65535`).
- Gin: `gin.SetMode(ReleaseMode)` in prod; use `http.Server{ReadTimeout, ReadHeaderTimeout, WriteTimeout, IdleTimeout, MaxHeaderBytes}`.
- WebSocket: ping 30s, pong wait 60s, max message 4KB (control/auth only; events are server→client JSON < 2KB).

## Encryption (mandatory)

Encrypt data **in transit**, **at rest**, and **at the field level for PII**. Hash what must not be reversible.

### In transit

- TLS 1.2+ (prefer 1.3) terminated at the reverse proxy. Compose includes Caddy or Traefik with local TLS, or document that the API is HTTP-only behind an edge proxy and **refuses** to enable Secure cookies / HSTS when `ENV=prod` and TLS is off.
- Redis and Postgres connections: TLS in prod config; compose may use an internal docker network without TLS but the production config keys must exist (`DB_SSLMODE=require`, `REDIS_TLS=true`).
- S3: HTTPS only.
- HSTS, `Secure` + `HttpOnly` + `SameSite=Strict` (or `Lax` if a documented cookie refresh flow needs it) when cookies are used.

### At rest

- Postgres data directory on an encrypted volume in the prod runbook (LUKS / cloud disk encryption). Mention in README; do not fake TDE in compose.
- Object storage server-side encryption (`AES256` or KMS) enabled in the MinIO/S3 bucket policy.
- Backups encrypted; never dump plaintext PII to `backend/testdata`.

### Application-level field encryption (envelope encryption)

Implement `internal/crypto`:

- **Master key** (`SMF_DATA_KEY`, 32-byte hex/base64) from env/secret manager. Never commit it. Support **key versioning** (`kid`) so keys can rotate.
- Data-encryption-key (DEK) wrapped with the master key, **or** simpler MVP: one master key with `kid` in the ciphertext header, plus a `SMF_DATA_KEY_PREVIOUS` for rotation dual-decrypt.
- Algorithm: **AES-256-GCM**. Ciphertext format: `v1:<kid>:<nonce>:<ciphertext+tag>` (base64). Associated data binds the column + row id to prevent mix-and-match.
- Encrypt at the repository/service boundary **before sqlc insert**; decrypt on read. Never log decrypted values.

**Must encrypt at rest (ciphertext in Postgres):**

| Column | Why |
|---|---|
| `users.email` | PII, account identifier at rest |
| `users.preferred_contact_value` | phone/email/other |
| `listings.contact_value` | public at read time, still encrypted at rest |
| `users.avatar_url` if it embeds emails/tokens | otherwise optional |

Store a **blind index** for lookups that must remain queryable:

- `users.email_hash` = HMAC-SHA256(email_normalized, `SMF_BLIND_INDEX_KEY`) UNIQUE. Login looks up by hash, then decrypts email for response.
- Do **not** encrypt `display_name`, listing title/description (they are public marketplace content). Do **not** encrypt UUIDs, prices, statuses, or search keywords.

**Must hash (one-way, not encryption):**

- Passwords: argon2id (`memory ≥ 64 MiB`, `iterations ≥ 3`, `parallelism ≥ 2`, salt 16 bytes, key 32 bytes). Params in config, upgrade on login if params change.
- Refresh tokens, email-verify tokens, password-reset tokens: `SHA-256` of a 32-byte random token; store only the hash + expiry + consumed_at.
- Optional: HMAC of IP for audit rows if storing IP is required; prefer not to store raw IP long-term.

### Secrets

- All keys 32+ bytes, from env. Distinct keys for: JWT access, JWT refresh (if JWT refresh is used — prefer opaque refresh), data encryption, blind index, cookie signing.
- `.env.example` has **placeholder lengths**, not real keys.
- Fail fast at boot if `ENV=prod` and any secret is missing, short, or equal to the example value.

## Scope

Create `backend/` as a sibling of `frontend/`. Deliver a complete, runnable API:

1. Auth, users/profiles, listings, images, categories, reports, admin moderation.
2. WebSocket hub for live listing and moderation events (not chat), Redis-backed for multi-replica.
3. S3-compatible image storage with encryption-at-rest and strict MIME/size checks.
4. Docker Compose: api (2 replicas), postgres, pgbouncer, redis, minio, (optional) caddy.
5. Makefile, README, env example, seed + admin bootstrap commands.
6. Unit + handler + repository + crypto + load-test artifacts.
7. GitHub Actions CI for the Go module (tests, vet, govulncheck).
8. Update root/docs so the two-stack layout is accurate. Do not delete Firebase frontend docs; mark Firebase as the current frontend backend and the Go API as the new server.

Out of scope: rewriting React hooks/repositories to call this API; native apps; payments; chat.

## Layout

```text
backend/
  cmd/api/main.go
  cmd/seed/main.go
  internal/
    config/
    crypto/                     # AES-GCM envelope, blind index, key ring
    http/
      middleware/               # request ID, zap, CORS, JWT, admin, rate limit,
                                # recovery, security headers, body limit, timeout
      handlers/
      dto/
    domain/
    service/
    repository/
    auth/                       # argon2id, jwt, opaque refresh, claims
    ws/                         # gorilla hub + Redis pub/sub adapter
    storage/                    # object store interface + S3/MinIO impl
    cache/                      # Redis listing/category cache, singleflight
    ratelimit/                  # Redis token bucket
    metrics/
    validate/
    logger/
  sql/queries/
  migrations/
  api/
  configs/config.yaml
  docs/                         # swag output
  scripts/loadtest.js           # k6
  testdata/
  Dockerfile
  docker-compose.yml
  Makefile
  sqlc.yaml
  .env.example
  README.md
```

Clean architecture: handlers → services → repositories. Handlers never import sqlc or database/sql. Services never import Gin. Domain has no infrastructure imports. Crypto is used from repository or a thin encrypting wrapper around sqlc models — pick one place and do not encrypt twice.

## PostgreSQL model

Translate the Firestore collections. Use `timestamptz`, UUIDs, check constraints for enums.

**users**

- id UUID PK
- email BYTEA/TEXT NOT NULL (ciphertext)
- email_hash BYTEA NOT NULL UNIQUE (blind index)
- password_hash TEXT NOT NULL (argon2id encoded string, includes params/salt)
- display_name TEXT NOT NULL
- institution TEXT NOT NULL
- avatar_url TEXT NULL
- preferred_contact_type TEXT NOT NULL CHECK IN ('email','phone','other')
- preferred_contact_value TEXT (ciphertext)
- account_status TEXT NOT NULL CHECK IN ('active','restricted','disabled') DEFAULT 'active'
- email_verified BOOLEAN NOT NULL DEFAULT false
- is_admin BOOLEAN NOT NULL DEFAULT false
- created_at / updated_at timestamptz

Admin is a column written only by seed/bootstrap/admin service, never by profile update.

**categories**

- id, name, slug UNIQUE, description, is_active, sort_order, created_at, updated_at

**listings**

- id, owner_id FK users
- owner_display_name (snapshot)
- title, description
- category_id FK, category_name (denormalized snapshot)
- price NUMERIC(12,2) >= 0, currency_code CHAR(3) DEFAULT 'NGN'
- condition CHECK ('new','like-new','good','fair')
- location_label
- contact_type TEXT
- contact_value TEXT (ciphertext)
- status CHECK ('active','sold','unavailable','hidden')
- search_keywords TEXT[] (generated on write from normalized **title** tokens/prefixes only — never from encrypted contact fields)
- created_at / updated_at
- Indexes: (status, created_at DESC), (status, price), (category_id, status), GIN on search_keywords, (owner_id, created_at DESC)

**listing_images**

- id, listing_id FK ON DELETE CASCADE
- url, storage_path, alt_text, sort_order
- Constraint: 1–2 images per listing enforced in service (MIN 1, MAX 2)

**reports**

- id, listing_id FK, reporter_id FK
- reason_code CHECK ('misleading','prohibited','spam','safety','other')
- details TEXT
- status CHECK ('open','reviewing','resolved','dismissed') DEFAULT 'open'
- reviewed_at, reviewed_by_id, moderation_action CHECK ('dismiss','hide','remove','none'), moderation_reason
- Unique (listing_id, reporter_id) where status IN ('open','reviewing') to limit duplicate open reports
- Not publicly readable

**refresh_tokens**

- token_hash BYTEA PK, user_id, expires_at, revoked_at, replaced_by_hash, family_id (reuse detection), user_agent, created_at

**email_tokens**

- hashed token, purpose (`verify_email`|`reset_password`), user_id, expires_at, consumed_at

**audit_events** (append-only)

- id, actor_id, action, target_type, target_id, metadata JSONB (no plaintext PII), created_at
- Record admin moderation, admin flag changes, account status changes.

Do not expose email or preferred-contact fields on public member/listing-owner payloads except `contact_type`/`contact_value` on listings (seller-chosen public contact, decrypted for authorized/public listing detail) and public profile: uid, displayName, institution, avatarUrl, accountStatus, createdAt.

## HTTP API

Base: `/api/v1`. JSON only.

Envelope:

```json
{ "data": {}, "error": null, "meta": { "requestId": "...", "nextCursor": null, "hasMore": false } }
```

Error:

```json
{ "data": null, "error": { "code": "validation|unauthenticated|forbidden|not-found|conflict|rate-limited|internal", "message": "...", "details": { "field": "msg" } } }
```

Map to the frontend `AppErrorCode` set: unauthenticated, forbidden, not-found, validation, conflict, network, storage, unknown. Never put stack traces or SQL in error bodies.

### Auth

- `POST /auth/register` — email, password min 8 with complexity (upper/lower/digit or a documented zxcvbn-style check; keep frontend min 6 compatibility in docs if needed — **server min 8**), displayName 2–60, institution 2–80. Create user + profile. Send verify token (log **masked** URL in dev).
- `POST /auth/login` — constant-time-ish response (same timing on unknown email vs bad password as far as practical). Lock/backoff after N failures via Redis. Reject disabled accounts. Restricted accounts can sign in but cannot create listings/reports.
- `POST /auth/refresh` — rotate refresh; reuse of an old token in the family **revokes the whole family**.
- `POST /auth/logout` — revoke refresh (auth required)
- `POST /auth/forgot-password` — always 204; do not leak account existence
- `POST /auth/reset-password`
- `POST /auth/verify-email`
- `GET /auth/me`

JWT access claims: `sub`, `is_admin`, `account_status`, `email_verified`, `jti`, short TTL (**15m**). Do **not** put email in the JWT (PII). Refresh: opaque 32-byte random, TTL 7d, rotate on use, hash at rest.

### Profiles / categories / listings / images / reports / admin / ops

Same product surface as the existing app:

- Profiles: `GET/PATCH /profiles/me`, `POST /profiles/me/avatar`, `GET /profiles/{id}` public
- Categories: public list/get; admin create/patch
- Listings: public cursor list/search/filter/sort; get by id; create/patch/status/delete; `/listings/mine`; `/profiles/{id}/listings`
- Images: 1–2, WebP only (client resizes, minifies, and converts before upload), max 5MB, paths `listings/{ownerId}/{listingId}/{file}` ending in `.smf.webp`; MIME sniffed from magic bytes not client `Content-Type`
- Reports: create (not owner), mine, admin queue, moderate dismiss|hide|remove
- Admin: user status; seed `--admin-email`
- Ops: `GET /healthz`, `GET /readyz` (postgres + redis + bucket ping), `GET /metrics`, `GET /swagger/index.html`

Listing validation (mirror `listingSchemas.ts`):

- title 3–80, description 10–2000, location 2–80, contactValue 3–120
- price 0–1_000_000, currencyCode must be NGN
- condition, active categoryId
- owner_id from JWT, never from body
- owner cannot set status `hidden`; only admin moderation can

CORS: allow `FRONTEND_ORIGIN` (default `http://localhost:5173`). Access token: `Authorization: Bearer`. Refresh: httpOnly Secure cookie in prod; body token allowed in tests.

Rate limits (Redis, per IP + per user when authed):

- login / register / forgot-password: tight (e.g. 5/min)
- reports: 10/hour per user
- writes: 30/min
- public GET: generous but bounded (e.g. 120/min/IP)

## WebSockets (Gorilla + Redis)

Endpoint: `GET /ws` with JWT (first message preferred; query token allowed for browser but documented as leaky in logs/referrers). Origin check.

Rooms:

- `listings:public` — listing.created/updated/removed/status_changed for **public-visible** listings only
- `admin:moderation` — report.created/moderated (admin only)

Hub must work with **multiple API processes**: publish events to Redis; each replica fans in to local sockets. Heartbeat, bounded send queues, drop slow clients, max 4KB client messages. Broadcast **after** DB commit.

Do not implement chat.

## Security baseline (beyond encryption)

- Security headers: `Content-Security-Policy` for API JSON is limited; set `X-Content-Type-Options=nosniff`, `X-Frame-Options=DENY`, `Referrer-Policy=no-referrer`, `Cache-Control=no-store` on auth responses, `Permissions-Policy`.
- Recover from panics; log `request_id` only.
- sqlc only — no string-concat SQL.
- Validate UUIDs and enums; reject unknown JSON fields on auth bodies if practical (`DisallowUnknownFields` on those decoders).
- Multipart max 5MB+overhead; decompress bombs: do not trust `Content-Length` alone.
- Disable Gin debug in prod. Hide `Server` header.
- Swagger **off** or basic-auth when `ENV=prod`.
- `govulncheck` in CI. Depend on current module versions.
- Admin routes require `is_admin` from server-side claims, not a body flag.
- Restricted: read ok, write listings/reports 403. Disabled: cannot authenticate.
- Hidden listings absent from public GET, public cache, and public WS.
- Image upload: re-encode or at least verify magic bytes; strip paths; random object keys; private ACL + signed GET **or** public-read only on listing images that are already public content.
- Do not implement user-supplied HTML. JSON API only.

## Config (Viper)

Env prefix `SMF_`. Required keys include:

`HTTP_ADDR`, `ENV`, `LOG_LEVEL`, `DB_URL`, `DB_SSLMODE`, `PGBOUNCER_*`, `REDIS_URL`, `JWT_ACCESS_SECRET`, `DATA_KEY`, `DATA_KEY_ID`, `BLIND_INDEX_KEY`, `FRONTEND_ORIGIN`, `S3_*`, `UPLOAD_MAX_BYTES`, `SMTP_*` (if unset, log masked tokens), `SEED_ADMIN_EMAIL`.

Boot **must fail** in prod if encryption keys or JWT secrets are missing.

## Tooling

- Go 1.23+
- `Makefile`: `build`, `run`, `test`, `test-int`, `lint`, `vuln`, `migrate-up`, `migrate-down`, `sqlc`, `swagger`, `seed`, `docker-up`, `loadtest`
- `docker-compose.yml`: postgres 16, pgbouncer, redis, minio, api ×2, optional caddy
- API container: non-root, `nofile` ulimit, read-only rootfs where possible, tmpfs for tmp
- Dockerfile multi-stage, distroless or alpine non-root
- sqlc generated code committed
- golangci-lint config
- `.github/workflows/backend.yml`: `go test ./...`, vet, govulncheck
- Seed categories: Textbooks, Electronics, Furniture, Clothing, Services, Other (same slugs/sortOrder as `frontend/scripts/seed-categories.ts`)

## Testing (Testify)

Must have:

- Crypto unit tests: encrypt/decrypt, wrong key fails, AAD mismatch fails, key rotation with previous key, blind index stability, argon2id verify, token hash uniqueness.
- Service tests: listing status transitions, search keyword generation, moderation effects, duplicate report rejection, authorization matrix (visitor, owner, other user, admin, restricted).
- Handler tests with gin + httptest + mocked services.
- Integration tests with testcontainers Postgres **and** Redis: migrate, register, login, create listing, public query hides hidden, cache invalidation, refresh reuse detection.
- WS test across the Redis adapter (two hub instances, event published on A received on B).
- A k6 (or vegeta) script for browse+login+list; document how to scale the test to 15k VUs.
- Table-driven tests. No live network. No real SMTP.

## Docs to write/update

- `backend/README.md`: compose, migrate, seed, swagger, env, JWT, encryption, WS, **capacity model for 15k concurrent**, how to run load test.
- `docs/ARCHITECTURE.md`: Go server, Redis, PgBouncer, S3, replica model; Firebase remains current frontend backend.
- `docs/DATA_MODEL.md`: PostgreSQL tables, which columns are encrypted/hashed.
- `docs/SECURITY.md`: TLS, AES-GCM fields, argon2id, JWT, admin flag, report privacy, image rules, rate limits, key rotation.
- `docs/TESTING.md`: backend tests + load-test command and results template.

## Implementation order

1. Module, config fail-fast secrets, logger (PII redaction), docker-compose (postgres, pgbouncer, redis, minio), health/ready/metrics.
2. `internal/crypto` + tests.
3. Migrations + sqlc for users/categories with encrypted email + blind index.
4. Auth (register/login/refresh/me) + lockout + tests.
5. Profiles + categories.
6. Listings + S3 images + search/filter/pagination + Redis cache.
7. Reports + admin moderation + audit_events.
8. WebSocket hub + Redis pub/sub.
9. Rate limits, security headers, swagger, seed, CI, k6 script, docs.
10. Run `go test ./...` and a compose smoke: register, create listing, browse, report, moderate. Run the loadtest profile you can on this machine and record the capacity model for 15k.

## Acceptance

- `cd backend && go test ./...` passes, including crypto and Redis-backed WS adapter tests.
- `docker compose up` serves API on the published port; `/readyz` is 200; Swagger works in non-prod.
- PII columns are ciphertext in Postgres (verify with a test that raw SQL on `users.email` is not the plaintext email).
- Login uses `email_hash`, not decrypted table scan.
- Visitor can list/search active listings without a token; paged by cursor.
- Member can register, login, create a valid listing with 1–2 images, edit/status/delete own, cannot mutate another user's listing.
- Hidden listings absent from public GET, cache, and public WS.
- Duplicate open report → conflict.
- Non-admin cannot hit `/admin/*` or admin WS room.
- Refresh-token reuse revokes the family.
- Invalid bodies return 400 with field details, not 500. 5xx never includes internals.
- Rate limit returns 429.
- Two API replicas both receive a listing.created WS event.
- README contains an explicit 15k concurrent capacity model (replica count, pool sizes, redis, pgbouncer) and a load-test command.
- No Firebase imports in `backend/`.
- Frontend remains runnable.

Start by scaffolding `backend/` and crypto + users/categories migrations, then implement vertically (handler + service + sqlc + tests) per feature. Keep diffs focused. Do not add unused libraries. Do not ship a single-process in-memory design and call it 15k-ready.
