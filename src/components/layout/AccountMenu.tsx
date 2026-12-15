import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { ROUTES } from "@/constants/route.constants";
import { useAuth } from "@/features/auth/hooks/useAuth";

type AccountMenuProps = {
  readonly isAdmin: boolean;
  readonly overlay?: boolean;
  readonly onSignOut: () => void;
};

const menuLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "flex min-h-10 items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium transition",
    isActive
      ? "bg-surface-subtle text-campus-ink"
      : "text-campus-ink/75 hover:bg-surface-subtle hover:text-campus-ink",
  ].join(" ");

export function AccountMenu({ isAdmin, onSignOut }: AccountMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const { user, profile } = useAuth();

  const displayName = profile?.displayName ?? user?.displayName ?? user?.email?.split("@")[0] ?? "Account";
  const email = profile?.email ?? user?.email ?? "";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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

  return (
    <div ref={containerRef} className="relative">
      <button
        aria-controls="account-menu-panel"
        aria-expanded={open}
        aria-haspopup="menu"
        className={`flex min-h-10 items-center gap-2 rounded-lg border border-transparent px-1.5 py-1 transition hover:bg-surface-subtle ${
          open ? "bg-surface-subtle" : ""
        }`}
        type="button"
        onClick={() => setOpen((current) => !current)}
      >
        <Avatar name={displayName} size="sm" src={profile?.avatarUrl ?? null} />
        <span className="hidden max-w-32 truncate text-sm font-medium text-campus-ink xl:block">
          {displayName}
        </span>
        <Icon className="size-4 text-campus-ink/45" name="chevronDown" />
      </button>

      {open ? (
        <div
          className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-line bg-white p-1.5 shadow-xl"
          id="account-menu-panel"
          role="menu"
        >
          <div className="flex items-center gap-3 border-b border-line px-2.5 py-3">
            <Avatar name={displayName} size="md" src={profile?.avatarUrl ?? null} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-campus-ink">{displayName}</p>
              {email ? <p className="truncate text-xs text-campus-ink/55">{email}</p> : null}
              <div className="mt-1 flex flex-wrap gap-1">
                {isAdmin ? <Badge tone="brand">Administrator</Badge> : <Badge>Member</Badge>}
              </div>
            </div>
          </div>

          <nav className="flex flex-col gap-0.5 py-1.5" aria-label="Account">
            <NavLink className={menuLinkClass} role="menuitem" to={ROUTES.dashboard} onClick={() => setOpen(false)}>
              <Icon className="size-4" name="layoutDashboard" />
              Dashboard
            </NavLink>
            <NavLink className={menuLinkClass} role="menuitem" to={ROUTES.myListings} onClick={() => setOpen(false)}>
              <Icon className="size-4" name="tag" />
              My listings
            </NavLink>
            <NavLink className={menuLinkClass} role="menuitem" to={ROUTES.profile} onClick={() => setOpen(false)}>
              <Icon className="size-4" name="user" />
              Profile settings
            </NavLink>
            {isAdmin ? (
              <NavLink className={menuLinkClass} role="menuitem" to={ROUTES.adminOverview} onClick={() => setOpen(false)}>
                <Icon className="size-4" name="shield" />
                Admin console
              </NavLink>
            ) : null}
          </nav>

          <div className="border-t border-line pt-1.5">
            <button
              className="flex min-h-10 w-full items-center gap-2.5 rounded-lg px-2.5 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
              role="menuitem"
              type="button"
              onClick={() => {
                setOpen(false);
                onSignOut();
              }}
            >
              <Icon className="size-4" name="logOut" />
              Sign out
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
