import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@heroui/react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { APP_NAME } from "@/constants/app.constants";
import { ROUTES } from "@/constants/route.constants";
import { BrandMark } from "@/components/layout/BrandMark";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { PRIMARY_NAV_ITEMS } from "@/components/layout/nav.constants";

type MobileNavigationProps = {
  readonly tone?: "ink" | "light";
  readonly onOpenChange?: (open: boolean) => void;
};

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition active:scale-[0.99]",
    isActive
      ? "bg-brand-50 text-brand-700"
      : "text-campus-ink/75 hover:bg-surface-subtle hover:text-campus-ink",
  ].join(" ");

export function MobileNavigation({ onOpenChange }: MobileNavigationProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { isAuthenticated, isAdmin, profile, user, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const setOpen = (open: boolean) => {
    setMenuOpen(open);
    onOpenChange?.(open);
  };

  const closeMenu = () => {
    setOpen(false);
  };

  useEffect(() => {
    closeMenu();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menuOpen]);

  const visibleNav = PRIMARY_NAV_ITEMS.filter(
    (item) => !item.requiresAuth || isAuthenticated,
  );
  const displayName = profile?.displayName ?? user?.displayName ?? user?.email?.split("@")[0] ?? "Member";
  const email = profile?.email ?? user?.email ?? "";

  return (
    <div className="lg:hidden">
      <button
        aria-controls="mobile-nav-panel"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-white text-campus-ink transition hover:bg-surface-subtle active:scale-95"
        type="button"
        onClick={() => setOpen(!menuOpen)}
      >
        <Icon className="size-5" name={menuOpen ? "x" : "menu"} />
      </button>

      {menuOpen
        ? createPortal(
            <div className="fixed inset-0 z-50">
              <div
                aria-hidden
                className="modal-overlay absolute inset-0 bg-campus-ink/45 backdrop-blur-[2px]"
                onClick={closeMenu}
              />
              <div
                aria-labelledby="mobile-nav-title"
                aria-modal="true"
                className="drawer-sheet absolute inset-y-0 right-0 flex w-[min(20rem,88vw)] flex-col bg-white shadow-2xl"
                id="mobile-nav-panel"
                role="dialog"
              >
                <div className="flex min-h-16 shrink-0 items-center justify-between border-b border-line px-4 pt-safe">
                  <Link
                    to={ROUTES.home}
                    className="flex min-h-11 min-w-0 items-center gap-2.5"
                    onClick={closeMenu}
                  >
                    <BrandMark />
                    <span
                      className="font-display truncate text-[15px] text-campus-ink"
                      id="mobile-nav-title"
                    >
                      {APP_NAME}
                    </span>
                  </Link>
                  <button
                    aria-label="Close navigation menu"
                    className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-line text-campus-ink/70 transition hover:bg-surface-subtle active:scale-95"
                    type="button"
                    onClick={closeMenu}
                  >
                    <Icon className="size-5" name="x" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 pb-safe">
                  <Button
                    className="min-h-11 w-full"
                    variant="primary"
                    onPress={() => {
                      closeMenu();
                      navigate(
                        isAuthenticated ? ROUTES.createListing : ROUTES.signIn,
                        {
                          state: isAuthenticated
                            ? undefined
                            : { from: ROUTES.createListing },
                        },
                      );
                    }}
                  >
                    <Icon className="size-4" name="plus" />
                    Post a listing
                  </Button>

                  <nav className="mt-5 flex flex-col gap-0.5" aria-label="Mobile">
                    <p className="meta-label px-3 pb-1.5">Marketplace</p>
                    {visibleNav.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        className={mobileLinkClass}
                        onClick={closeMenu}
                      >
                        {item.icon ? <Icon className="size-4" name={item.icon} /> : null}
                        {item.label}
                      </NavLink>
                    ))}
                  </nav>

                  <div className="mt-5 border-t border-line pt-5">
                    <p className="meta-label px-3 pb-1.5">Account</p>
                    {isAuthenticated ? (
                      <>
                        <div className="mb-2 flex items-center gap-3 rounded-xl border border-line bg-surface-subtle px-3 py-3">
                          <Avatar name={displayName} size="md" src={profile?.avatarUrl ?? null} />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-campus-ink">
                              {displayName}
                            </p>
                            {email ? (
                              <p className="truncate text-xs text-campus-ink/55">{email}</p>
                            ) : null}
                            <div className="mt-1">
                              {isAdmin ? (
                                <Badge tone="brand">Administrator</Badge>
                              ) : (
                                <Badge>Member</Badge>
                              )}
                            </div>
                          </div>
                        </div>
                        <NavLink
                          className={mobileLinkClass}
                          to={ROUTES.profile}
                          onClick={closeMenu}
                        >
                          <Icon className="size-4" name="user" />
                          Profile settings
                        </NavLink>
                        {isAdmin ? (
                          <NavLink
                            className={mobileLinkClass}
                            to={ROUTES.adminOverview}
                            onClick={closeMenu}
                          >
                            <Icon className="size-4" name="shield" />
                            Admin console
                          </NavLink>
                        ) : null}
                        <button
                          className="mt-1 flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50 active:scale-[0.99]"
                          type="button"
                          onClick={async () => {
                            await signOut();
                            closeMenu();
                          }}
                        >
                          <Icon className="size-4" name="logOut" />
                          Sign out
                        </button>
                      </>
                    ) : (
                      <>
                        <NavLink className={mobileLinkClass} to={ROUTES.signIn} onClick={closeMenu}>
                          <Icon className="size-4" name="logOut" />
                          Sign in
                        </NavLink>
                        <NavLink className={mobileLinkClass} to={ROUTES.signUp} onClick={closeMenu}>
                          <Icon className="size-4" name="user" />
                          Create account
                        </NavLink>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
