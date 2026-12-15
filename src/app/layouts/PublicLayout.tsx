import { useCallback, useMemo, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AppFooter } from "@/components/layout/AppFooter";
import { AppHeader } from "@/components/layout/AppHeader";
import { BottomNavigation } from "@/components/layout/BottomNavigation";
import { PageHeaderTitleContext } from "@/components/layout/pageHeaderContext";
import { Icon } from "@/components/ui/Icon";
import { isRootPagePath } from "@/constants/route.constants";
import { useScrollToTop } from "@/hooks/useScrollToTop";

export function PublicLayout() {
  const { pathname } = useLocation();
  const isMarketingHome = pathname === "/";
  const isRootPage = isRootPagePath(pathname);
  const [pageTitleState, setPageTitleState] = useState<{
    readonly pathname: string;
    readonly title: string;
  } | null>(null);
  const [footerOpenPath, setFooterOpenPath] = useState<string | null>(null);
  useScrollToTop();

  const setPageTitle = useCallback(
    (title: string | null) => {
      setPageTitleState(title ? { pathname, title } : null);
    },
    [pathname],
  );
  const pageTitleContext = useMemo(() => ({ setPageTitle }), [setPageTitle]);
  const pageTitle = pageTitleState?.pathname === pathname ? pageTitleState.title : null;
  const isFooterOpen = footerOpenPath === pathname;

  return (
    <div className="flex min-h-dvh flex-col bg-campus-paper">
      <a
        className="sr-only absolute left-4 top-4 z-50 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-campus-ink shadow-lg focus:not-sr-only"
        href="#main-content"
      >
        Skip to content
      </a>
      <AppHeader pageTitle={pageTitle} />
      <main
        id="main-content"
        className={
          isMarketingHome
            ? "flex-1"
            : "mx-auto w-full max-w-7xl flex-1 px-4 pb-12 pt-5 md:px-6 md:pb-20 md:pt-8"
        }
      >
        <PageHeaderTitleContext.Provider value={pageTitleContext}>
          <Outlet />
        </PageHeaderTitleContext.Provider>
      </main>
      {isRootPage ? (
        <>
          <AppFooter />
          <BottomNavigation />
        </>
      ) : (
        <>
          {isFooterOpen ? <AppFooter withBottomNav={false} /> : null}
          <div className="flex justify-center px-4 py-4">
            <button
              aria-expanded={isFooterOpen}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-white px-3.5 text-xs font-semibold text-campus-ink shadow-sm transition hover:bg-surface-subtle active:scale-95"
              type="button"
              onClick={() => setFooterOpenPath(isFooterOpen ? null : pathname)}
            >
              <Icon className="size-3.5 text-campus-ink/55" name="info" />
              {isFooterOpen ? "Hide footer" : "Show footer"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
