import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@heroui/react";
import { APP_NAME } from "@/constants/app.constants";
import {
  defaultHeaderTitleFor,
  isRootPagePath,
  ROUTES,
} from "@/constants/route.constants";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useAuthGate } from "@/features/auth/hooks/useAuthGate";
import type { AppHeaderProps } from "@/components/layout/layout.interfaces";
import { AccountMenu } from "@/components/layout/AccountMenu";
import { BackButton } from "@/components/layout/BackButton";
import { BrandMark } from "@/components/layout/BrandMark";
import { Icon } from "@/components/ui/Icon";
import { MainNavigation } from "@/components/layout/MainNavigation";
import { MobileNavigation } from "@/components/layout/MobileNavigation";

export function AppHeader({ className, pageTitle }: AppHeaderProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { isAuthenticated, isAdmin, isLoading, signOut } = useAuth();
  const { requireAuth } = useAuthGate();
  const isRootPage = isRootPagePath(pathname);
  const resolvedPageTitle = pageTitle ?? (defaultHeaderTitleFor(pathname) || APP_NAME);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-line bg-white/90 pt-safe text-campus-ink backdrop-blur-md ${className ?? ""}`.trim()}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 md:h-16 md:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-2 md:gap-4 lg:gap-7">
          {isRootPage ? (
            <>
              <Link
                to={ROUTES.home}
                aria-label={APP_NAME}
                className="flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg transition active:scale-[0.98]"
              >
                <BrandMark />
                <span className="font-display max-w-[9.5rem] truncate text-[15px] leading-none text-campus-ink sm:max-w-none sm:text-base">
                  {APP_NAME}
                </span>
              </Link>
              <MainNavigation />
            </>
          ) : (
            <>
              <BackButton />
              <h1 className="min-w-0 flex-1 truncate font-display text-base font-semibold leading-none text-campus-ink sm:text-lg lg:max-w-[20rem] lg:flex-none">
                {resolvedPageTitle}
              </h1>
              <MainNavigation />
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 lg:flex">
            {isLoading ? (
              <span
                aria-label="Checking account"
                className="inline-block size-9 animate-pulse rounded-full bg-campus-mist"
              />
            ) : isAuthenticated ? (
              <AccountMenu
                isAdmin={isAdmin}
                onSignOut={() => {
                  void signOut();
                }}
              />
            ) : (
              <NavLink
                className="inline-flex min-h-10 items-center rounded-lg px-3 text-sm font-medium text-campus-ink/75 transition hover:bg-surface-subtle hover:text-campus-ink"
                to={ROUTES.signIn}
              >
                Sign in
              </NavLink>
            )}
            <Button
              className="min-h-10"
              size="md"
              variant="primary"
              onPress={() => {
                if (!requireAuth({ from: ROUTES.createListing })) {
                  return;
                }
                navigate(ROUTES.createListing);
              }}
            >
              <Icon className="size-4" name="plus" />
              Post a listing
            </Button>
          </div>

          {isRootPage ? <MobileNavigation /> : null}
        </div>
      </div>
    </header>
  );
}
