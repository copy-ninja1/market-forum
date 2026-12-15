import { Outlet, useLocation } from "react-router-dom";
import { AppFooter } from "@/components/layout/AppFooter";
import { AppHeader } from "@/components/layout/AppHeader";
import { BottomNavigation } from "@/components/layout/BottomNavigation";
import { useScrollToTop } from "@/hooks/useScrollToTop";

export function PublicLayout() {
  const { pathname } = useLocation();
  const isMarketingHome = pathname === "/";
  useScrollToTop();

  return (
    <div className="flex min-h-dvh flex-col bg-campus-paper">
      <a
        className="sr-only absolute left-4 top-4 z-50 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-campus-ink shadow-lg focus:not-sr-only"
        href="#main-content"
      >
        Skip to content
      </a>
      <AppHeader />
      <main
        id="main-content"
        className={
          isMarketingHome
            ? "flex-1"
            : "mx-auto w-full max-w-7xl flex-1 px-4 pb-12 pt-5 md:px-6 md:pb-20 md:pt-8"
        }
      >
        <Outlet />
      </main>
      <AppFooter />
      <BottomNavigation />
    </div>
  );
}
