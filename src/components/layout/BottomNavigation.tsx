import { Link, useLocation } from "react-router-dom";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ROUTES } from "@/constants/route.constants";
import { useAuth } from "@/features/auth/hooks/useAuth";

type BottomTab = {
  readonly label: string;
  readonly to: string;
  readonly icon: IconName;
  readonly isActive: boolean;
  readonly state?: { readonly from: string };
};

function isEditListingPath(pathname: string): boolean {
  return /^\/listings\/[^/]+\/edit$/.test(pathname);
}

function isListingDetailsPath(pathname: string): boolean {
  return /^\/listings\/[^/]+$/.test(pathname);
}

export function BottomNavigation() {
  const { pathname } = useLocation();
  const { isAuthenticated } = useAuth();

  const sellActive = pathname === ROUTES.createListing || isEditListingPath(pathname);
  const browseActive = pathname === ROUTES.browse || isListingDetailsPath(pathname);
  const listingsActive = pathname === ROUTES.myListings;
  const accountActive = pathname === ROUTES.profile || pathname === ROUTES.dashboard;

  const sellTarget = isAuthenticated ? ROUTES.createListing : ROUTES.signIn;
  const listingsTarget = isAuthenticated ? ROUTES.myListings : ROUTES.signIn;
  const accountTarget = isAuthenticated ? ROUTES.profile : ROUTES.signIn;

  const leftTabs: readonly BottomTab[] = [
    {
      label: "Home",
      to: ROUTES.home,
      icon: "home",
      isActive: pathname === ROUTES.home,
    },
    {
      label: "Browse",
      to: ROUTES.browse,
      icon: "search",
      isActive: browseActive,
    },
  ];

  const rightTabs: readonly BottomTab[] = [
    {
      label: "Listings",
      to: listingsTarget,
      icon: "tag",
      isActive: listingsActive,
      state: isAuthenticated ? undefined : { from: ROUTES.myListings },
    },
    {
      label: isAuthenticated ? "Account" : "Sign in",
      to: accountTarget,
      icon: "user",
      isActive: accountActive,
      state: isAuthenticated ? undefined : { from: ROUTES.profile },
    },
  ];

  const renderTab = (tab: BottomTab) => (
    <Link
      key={tab.label}
      aria-current={tab.isActive ? "page" : undefined}
      className="group relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[10.5px] font-semibold leading-none transition active:scale-95"
      state={tab.state}
      to={tab.to}
    >
      <span
        className={`inline-flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
          tab.isActive
            ? "bg-brand-50 text-brand-700"
            : "text-campus-ink/55 group-hover:text-campus-ink"
        }`}
      >
        <Icon className="size-[21px]" name={tab.icon} />
      </span>
      <span
        className={`max-w-full truncate transition-colors ${
          tab.isActive ? "text-brand-700" : "text-campus-ink/55 group-hover:text-campus-ink"
        }`}
      >
        {tab.label}
      </span>
    </Link>
  );

  return (
    <nav
      aria-label="Mobile primary"
      className="fixed inset-x-0 bottom-0 z-40 pb-safe lg:hidden"
    >
      <div className="border-t border-line bg-white/95 shadow-[0_-10px_30px_-18px_oklch(0.2_0.03_260/0.4)] backdrop-blur-xl">
        <div className="relative mx-auto flex h-16 max-w-xl items-stretch px-2">
          {leftTabs.map(renderTab)}

          <Link
            aria-current={sellActive ? "page" : undefined}
            aria-label="Post a listing"
            className="group relative flex min-w-0 flex-1 flex-col items-center justify-end gap-0.5 rounded-xl px-1 pb-1.5 text-[10.5px] font-semibold leading-none transition active:scale-95"
            state={isAuthenticated ? undefined : { from: ROUTES.createListing }}
            to={sellTarget}
          >
            <span
              className={`absolute -top-5 inline-flex size-12 items-center justify-center rounded-full text-white shadow-[0_10px_22px_-8px_oklch(0.55_0.19_255/0.75)] ring-4 ring-white transition ${
                sellActive ? "bg-campus-leaf-deep" : "bg-campus-leaf"
              }`}
            >
              <Icon className="size-5" name="plus" strokeWidth={2.1} />
            </span>
            <span
              className={`mt-7 transition-colors ${
                sellActive ? "text-brand-700" : "text-campus-ink/55 group-hover:text-campus-ink"
              }`}
            >
              Sell
            </span>
          </Link>

          {rightTabs.map(renderTab)}
        </div>
      </div>
    </nav>
  );
}
