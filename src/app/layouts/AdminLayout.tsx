import { Link, Navigate, NavLink, Outlet, useLocation } from "react-router-dom";
import { LoadingState } from "@/components/ui/LoadingState";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Icon, type IconName } from "@/components/ui/Icon";
import { BrandMark } from "@/components/layout/BrandMark";
import { APP_NAME } from "@/constants/app.constants";
import { ROUTES } from "@/constants/route.constants";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useScrollToTop } from "@/hooks/useScrollToTop";

const ADMIN_NAV: readonly { label: string; to: string; icon: IconName; end?: boolean }[] = [
  { label: "Overview", to: ROUTES.adminOverview, icon: "layoutDashboard", end: true },
  { label: "Moderation queue", to: ROUTES.adminReports, icon: "flag" },
  { label: "Categories", to: ROUTES.adminCategories, icon: "folder" },
];

const adminNavClass = ({ isActive }: { isActive: boolean }) =>
  [
    "flex min-h-10 items-center gap-2.5 rounded-lg px-3 text-sm font-medium transition",
    isActive
      ? "bg-white text-campus-ink shadow-sm"
      : "text-white/65 hover:bg-white/10 hover:text-white",
  ].join(" ");

const ADMIN_PAGE_TITLES: readonly { prefix: string; title: string }[] = [
  { prefix: "/admin/reports", title: "Moderation queue" },
  { prefix: "/admin/categories", title: "Categories" },
  { prefix: "/admin", title: "Admin overview" },
];

export function AdminLayout() {
  const { isAdmin, isAuthenticated, isLoading, profile, user, signOut } = useAuth();
  const { pathname } = useLocation();
  useScrollToTop();

  if (isLoading) {
    return <LoadingState message="Loading admin tools…" fullScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.signIn} replace />;
  }

  if (!isAdmin) {
    return <Navigate to={ROUTES.forbidden} replace />;
  }

  const pageTitle =
    ADMIN_PAGE_TITLES.find((entry) => pathname.startsWith(entry.prefix))?.title ?? "Admin console";
  const displayName = profile?.displayName ?? user?.displayName ?? "Administrator";
  const email = profile?.email ?? user?.email ?? "";

  return (
    <div className="min-h-dvh bg-campus-paper lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="sticky top-0 z-30 bg-campus-ink text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:px-4 lg:py-5">
        <div className="flex items-center justify-between gap-4 px-4 py-3 pt-safe lg:px-2 lg:py-0 lg:pt-0">
          <Link to={ROUTES.adminOverview} className="flex items-center gap-2.5 rounded-lg">
            <BrandMark className="bg-white text-campus-ink" />
            <span className="min-w-0">
              <span className="font-display block truncate text-sm leading-none text-white">
                {APP_NAME}
              </span>
              <span className="mt-1.5 flex items-center gap-1.5">
                <Badge className="border-white/15 bg-white/10 text-white/80" tone="neutral">
                  Admin console
                </Badge>
              </span>
            </span>
          </Link>
          <button
            className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-white/15 px-3 text-xs font-medium text-white/75 transition hover:bg-white/10 hover:text-white lg:hidden"
            type="button"
            onClick={() => {
              void signOut();
            }}
          >
            Sign out
          </button>
        </div>

        <nav
          className="flex gap-1.5 overflow-x-auto px-4 pb-4 lg:mt-8 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0"
          aria-label="Admin"
        >
          {ADMIN_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={adminNavClass}
              style={{ flexShrink: 0 }}
            >
              <Icon className="size-4" name={item.icon} />
              {item.label}
            </NavLink>
          ))}
          <div className="my-1 hidden h-px bg-white/10 lg:block" />
          <NavLink to={ROUTES.browse} className={adminNavClass}>
            <Icon className="size-4" name="externalLink" />
            View marketplace
          </NavLink>
          <NavLink to={ROUTES.safety} className={adminNavClass}>
            <Icon className="size-4" name="shieldCheck" />
            Trust &amp; safety
          </NavLink>
        </nav>

        <div className="mt-auto hidden border-t border-white/10 pt-4 lg:block">
          <div className="flex items-center gap-3 px-1">
            <Avatar
              name={displayName}
              size="sm"
              src={profile?.avatarUrl ?? null}
              tone="onDark"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">{displayName}</p>
              {email ? <p className="truncate text-xs text-white/50">{email}</p> : null}
            </div>
          </div>
          <button
            className="mt-3 flex min-h-10 w-full items-center gap-2.5 rounded-lg px-3 text-sm font-medium text-white/65 transition hover:bg-white/10 hover:text-white"
            type="button"
            onClick={() => {
              void signOut();
            }}
          >
            <Icon className="size-4" name="logOut" />
            Sign out
          </button>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 hidden h-16 items-center justify-between gap-4 border-b border-line bg-white/90 px-6 backdrop-blur-md lg:flex">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-campus-ink/45">Administration</span>
            <Icon className="size-3.5 text-campus-ink/30" name="chevronRight" />
            <span className="font-medium text-campus-ink">{pageTitle}</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-line px-3 text-sm font-medium text-campus-ink/75 transition hover:bg-surface-subtle hover:text-campus-ink"
              to={ROUTES.home}
            >
              <Icon className="size-4" name="home" />
              Marketplace home
            </Link>
            <Badge dot tone="brand">
              Moderator access
            </Badge>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 pb-[calc(2.5rem+env(safe-area-inset-bottom))] pt-5 md:px-8 md:pb-20 md:pt-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
