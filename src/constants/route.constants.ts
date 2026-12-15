export const ROUTES = {
  home: "/",
  browse: "/browse",
  safety: "/safety",
  privacy: "/privacy",
  terms: "/terms",
  cookies: "/cookies",
  acceptableUse: "/acceptable-use",
  dashboard: "/dashboard",
  listingDetails: "/listings/:listingId",
  createListing: "/listings/new",
  editListing: "/listings/:listingId/edit",
  myListings: "/my-listings",
  signIn: "/auth/sign-in",
  signUp: "/auth/sign-up",
  passwordReset: "/auth/password-reset",
  authAction: "/auth/action",
  profile: "/profile",
  member: "/members/:uid",
  adminOverview: "/admin",
  adminReports: "/admin/reports",
  adminCategories: "/admin/categories",
  forbidden: "/forbidden",
  notFound: "*",
} as const;

const AUTH_REQUIRED_PATH_PATTERNS: readonly RegExp[] = [
  /^\/dashboard(?:\/|$)/,
  /^\/my-listings(?:\/|$)/,
  /^\/profile(?:\/|$)/,
  /^\/listings\/new(?:\/|$)/,
  /^\/listings\/[^/]+\/edit(?:\/|$)/,
  /^\/admin(?:\/|$)/,
];

export function isAuthRequiredPath(pathname: string): boolean {
  return AUTH_REQUIRED_PATH_PATTERNS.some((pattern) => pattern.test(pathname));
}

const AUTH_REQUIRED_PATH_MESSAGES: readonly { readonly pattern: RegExp; readonly message: string }[] = [
  {
    pattern: /^\/listings\/new(?:\/|$)/,
    message: "You need to sign in to list your product.",
  },
  {
    pattern: /^\/listings\/[^/]+\/edit(?:\/|$)/,
    message: "You need to sign in to edit this listing.",
  },
  {
    pattern: /^\/my-listings(?:\/|$)/,
    message: "You need to sign in to manage your listings.",
  },
  {
    pattern: /^\/dashboard(?:\/|$)/,
    message: "You need to sign in to view your dashboard.",
  },
  {
    pattern: /^\/profile(?:\/|$)/,
    message: "You need to sign in to manage your profile.",
  },
  {
    pattern: /^\/admin(?:\/|$)/,
    message: "You need to sign in to access the admin console.",
  },
];

export function authRequiredMessage(path: string): string {
  const pathname = path.split(/[?#]/, 1)[0] ?? path;
  const match = AUTH_REQUIRED_PATH_MESSAGES.find((entry) => entry.pattern.test(pathname));
  return match?.message ?? "You need to sign in to use this feature.";
}

const ROOT_PAGE_PATHS: ReadonlySet<string> = new Set([
  ROUTES.home,
  ROUTES.browse,
  ROUTES.safety,
  ROUTES.privacy,
  ROUTES.terms,
  ROUTES.cookies,
  ROUTES.acceptableUse,
  ROUTES.forbidden,
  ROUTES.dashboard,
  ROUTES.myListings,
  ROUTES.profile,
  ROUTES.createListing,
]);

/**
 * Root pages are top-level destinations that keep the hamburger menu.
 * Dynamic detail pages (listing details, edit listing, public member) are deep.
 */
export function isRootPagePath(pathname: string): boolean {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return ROOT_PAGE_PATHS.has(normalized);
}

/**
 * Fallback header title for nested pages until the page publishes its own.
 */
export function defaultHeaderTitleFor(pathname: string): string {
  if (/^\/listings\/[^/]+\/edit(?:\/|$)/.test(pathname)) {
    return "Edit listing";
  }
  if (/^\/listings\/[^/]+(?:\/|$)/.test(pathname)) {
    return "Listing";
  }
  if (/^\/members\/[^/]+(?:\/|$)/.test(pathname)) {
    return "Member profile";
  }
  return "";
}

/**
 * Parent destination used when a back button has no browser history to pop.
 * Keeps direct deep-link visits inside the app instead of leaving the site.
 */
export function fallbackPathFor(pathname: string): string {
  if (/^\/listings\/new(?:\/|$)/.test(pathname)) {
    return ROUTES.myListings;
  }
  if (/^\/listings\/[^/]+\/edit(?:\/|$)/.test(pathname)) {
    return ROUTES.myListings;
  }
  if (/^\/listings\/[^/]+(?:\/|$)/.test(pathname)) {
    return ROUTES.browse;
  }
  if (/^\/members\/[^/]+(?:\/|$)/.test(pathname)) {
    return ROUTES.browse;
  }
  if (/^\/profile(?:\/|$)/.test(pathname)) {
    return ROUTES.dashboard;
  }
  if (/^\/my-listings(?:\/|$)/.test(pathname)) {
    return ROUTES.dashboard;
  }
  return ROUTES.home;
}

export function listingDetailsPath(listingId: string): string {
  return `/listings/${listingId}`;
}

export function editListingPath(listingId: string): string {
  return `/listings/${listingId}/edit`;
}

export function memberPath(uid: string): string {
  return `/members/${encodeURIComponent(uid)}`;
}
