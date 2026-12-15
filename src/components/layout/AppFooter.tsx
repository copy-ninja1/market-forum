import { Link } from "react-router-dom";
import { APP_NAME } from "@/constants/app.constants";
import { ROUTES } from "@/constants/route.constants";
import { BrandMark } from "@/components/layout/BrandMark";
import { Icon } from "@/components/ui/Icon";
import { useAuth } from "@/features/auth/hooks/useAuth";

const CURRENT_YEAR = new Date().getFullYear();

const linkClass =
  "inline-flex min-h-9 items-center gap-2 rounded-sm text-sm text-white/70 transition hover:text-white";

export function AppFooter() {
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <footer className="mt-auto bg-campus-ink text-campus-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[1.5fr_1fr_1fr_1.2fr] md:px-6 md:py-14">
        <div className="max-w-sm">
          <Link to={ROUTES.home} className="flex w-fit items-center gap-2.5 rounded-md">
            <BrandMark className="bg-white text-campus-ink" />
            <span className="font-display text-lg text-white">{APP_NAME}</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/65">
            A structured campus marketplace for buying and selling textbooks, electronics,
            and dorm essentials. Contact sellers directly — no checkout or delivery handled.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/65">
            <Icon className="size-4 text-emerald-400" name="shieldCheck" />
            Moderated reports · community listings
          </p>
        </div>

        <nav aria-label="Marketplace" className="space-y-2">
          <p className="meta-label-light">Marketplace</p>
          <ul className="space-y-1">
            <li>
              <Link className={linkClass} to={ROUTES.browse}>
                Browse listings
              </Link>
            </li>
            <li>
              <Link className={linkClass} to={ROUTES.createListing}>
                Post an item
              </Link>
            </li>
            <li>
              <Link className={linkClass} to={ROUTES.safety}>
                Trust &amp; safety
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Account" className="space-y-2">
          <p className="meta-label-light">Account</p>
          <ul className="space-y-1">
            {isAuthenticated ? (
              <>
                <li>
                  <Link className={linkClass} to={ROUTES.dashboard}>
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link className={linkClass} to={ROUTES.myListings}>
                    My listings
                  </Link>
                </li>
                <li>
                  <Link className={linkClass} to={ROUTES.profile}>
                    Profile settings
                  </Link>
                </li>
                {isAdmin ? (
                  <li>
                    <Link className={linkClass} to={ROUTES.adminOverview}>
                      Admin console
                    </Link>
                  </li>
                ) : null}
              </>
            ) : (
              <>
                <li>
                  <Link className={linkClass} to={ROUTES.signIn}>
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link className={linkClass} to={ROUTES.signUp}>
                    Create an account
                  </Link>
                </li>
                <li>
                  <Link className={linkClass} to={ROUTES.passwordReset}>
                    Reset password
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>

        <div className="space-y-2.5 text-sm text-white/65">
          <p className="meta-label-light">Before you meet</p>
          <p className="leading-relaxed">
            Listings are posted by community members. They are not identity-verified and this
            marketplace does not handle payment, escrow, or delivery.
          </p>
          <p className="leading-relaxed">
            Meet in a public campus place and keep the conversation on the contact method shown.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between md:px-6">
          <p>
            © {CURRENT_YEAR} {APP_NAME}. Listings are created by students.
          </p>
          <p className="inline-flex items-center gap-2">
            <Icon className="size-3.5" name="shield" />
            Built for campus communities
          </p>
        </div>
      </div>
    </footer>
  );
}
