import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { ROUTES } from "@/constants/route.constants";

type AccountMenuProps = {
  readonly isAdmin: boolean;
  readonly overlay: boolean;
  readonly onSignOut: () => void;
};

export function AccountMenu({ isAdmin, overlay, onSignOut }: AccountMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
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

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const triggerClass = overlay
    ? "min-h-11 rounded-full px-3.5 text-sm font-semibold text-white/85 hover:bg-white/10 hover:text-white"
    : "min-h-11 rounded-full px-3.5 text-sm font-semibold text-campus-ink/80 hover:bg-white hover:text-campus-ink";
  const itemClass = ({ isActive }: { isActive: boolean }) =>
    [
      "flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold",
      isActive
        ? "bg-campus-mist text-campus-ink"
        : "text-campus-ink hover:bg-campus-mist/70",
    ].join(" ");

  return (
    <div ref={containerRef} className="relative">
      <button
        aria-controls="account-menu-panel"
        aria-expanded={open}
        aria-haspopup="menu"
        className={triggerClass}
        type="button"
        onClick={() => setOpen((current) => !current)}
      >
        Account
      </button>
      {open ? (
        <div
          className="absolute right-0 top-full z-50 mt-2 w-48 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-campus-ink/10"
          id="account-menu-panel"
          role="menu"
        >
          <nav className="flex flex-col gap-1" aria-label="Account">
            <NavLink
              className={itemClass}
              role="menuitem"
              to={ROUTES.profile}
              onClick={() => setOpen(false)}
            >
              Profile
            </NavLink>
            {isAdmin ? (
              <NavLink
                className={itemClass}
                role="menuitem"
                to={ROUTES.adminReports}
                onClick={() => setOpen(false)}
              >
                Admin desk
              </NavLink>
            ) : null}
            <button
              className="flex min-h-11 items-center rounded-xl px-3 text-left text-sm font-semibold text-campus-copper hover:bg-campus-mist/70"
              role="menuitem"
              type="button"
              onClick={() => {
                setOpen(false);
                onSignOut();
              }}
            >
              Sign out
            </button>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
