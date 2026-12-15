import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Button, Disclosure } from "@heroui/react";
import { ROUTES } from "@/constants/route.constants";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { PRIMARY_NAV_ITEMS } from "@/components/layout/nav.constants";

type MobileNavigationProps = {
  readonly tone?: "ink" | "light";
  readonly onOpenChange?: (open: boolean) => void;
};

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "flex min-h-11 items-center rounded-xl px-3 py-2.5 text-sm font-semibold",
    isActive
      ? "bg-campus-ink text-campus-paper"
      : "text-campus-ink hover:bg-campus-mist/70",
  ].join(" ");

export function MobileNavigation({ tone = "ink", onOpenChange }: MobileNavigationProps) {
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const setOpen = (open: boolean) => {
    setMenuOpen(open);
    onOpenChange?.(open);
  };

  const closeMenu = () => {
    setOpen(false);
  };

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menuOpen]);

  return (
    <div ref={containerRef} className="lg:hidden">
      <Button
        aria-controls="mobile-nav-panel"
        aria-expanded={menuOpen}
        className={
          tone === "light" && !menuOpen
            ? "min-h-11 bg-white/15 text-white"
            : "min-h-11"
        }
        size="md"
        variant="secondary"
        onPress={() => {
          setOpen(!menuOpen);
        }}
      >
        {menuOpen ? "Close" : "Menu"}
      </Button>

      {menuOpen ? (
        <div
          className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto bg-campus-paper px-4 py-4 shadow-lg"
          id="mobile-nav-panel"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            <Button
              className="mb-2 min-h-11 w-full"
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
              List an item
            </Button>

            {PRIMARY_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={mobileLinkClass}
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            ))}

            <Disclosure className="mt-2 border-t border-campus-ink/10 pt-2">
              <Disclosure.Heading>
                <Disclosure.Trigger className="min-h-11 w-full justify-between text-sm font-semibold text-campus-ink">
                  Account
                  <Disclosure.Indicator />
                </Disclosure.Trigger>
              </Disclosure.Heading>
              <Disclosure.Content>
                <Disclosure.Body className="flex flex-col gap-1 pt-2">
                  {isAuthenticated ? (
                    <>
                      <NavLink
                        to={ROUTES.profile}
                        className={mobileLinkClass}
                        onClick={closeMenu}
                      >
                        Profile
                      </NavLink>
                      {isAdmin ? (
                        <NavLink
                          to={ROUTES.adminReports}
                          className={mobileLinkClass}
                          onClick={closeMenu}
                        >
                          Admin desk
                        </NavLink>
                      ) : null}
                      <Button
                        variant="tertiary"
                        className="min-h-11 justify-start"
                        onPress={async () => {
                          await signOut();
                          closeMenu();
                        }}
                      >
                        Sign out
                      </Button>
                    </>
                  ) : (
                    <>
                      <NavLink
                        to={ROUTES.signIn}
                        className={mobileLinkClass}
                        onClick={closeMenu}
                      >
                        Sign in
                      </NavLink>
                      <NavLink
                        to={ROUTES.signUp}
                        className={mobileLinkClass}
                        onClick={closeMenu}
                      >
                        Create account
                      </NavLink>
                    </>
                  )}
                </Disclosure.Body>
              </Disclosure.Content>
            </Disclosure>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
