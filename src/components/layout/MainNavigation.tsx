import { NavLink } from "react-router-dom";
import { PRIMARY_NAV_ITEMS } from "@/components/layout/nav.constants";
import { useAuth } from "@/features/auth/hooks/useAuth";

type MainNavigationProps = {
  readonly tone?: "ink" | "light";
};

export function MainNavigation({ tone = "ink" }: MainNavigationProps) {
  const { isAuthenticated } = useAuth();
  const items = PRIMARY_NAV_ITEMS.filter(
    (item) => !item.requiresAuth || isAuthenticated,
  );

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      "rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150",
      tone === "light"
        ? isActive
          ? "text-white"
          : "text-white/70 hover:text-white"
        : isActive
          ? "bg-surface-subtle text-campus-ink"
          : "text-campus-ink/60 hover:bg-surface-subtle hover:text-campus-ink",
    ].join(" ");

  return (
    <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={navLinkClass}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
