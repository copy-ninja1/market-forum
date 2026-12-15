import { ROUTES } from "@/constants/route.constants";
import type { NavItem } from "@/components/layout/layout.interfaces";

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Browse", to: ROUTES.browse, icon: "search" },
  { label: "Dashboard", to: ROUTES.dashboard, icon: "layoutDashboard", requiresAuth: true },
  { label: "My listings", to: ROUTES.myListings, icon: "tag", requiresAuth: true },
  { label: "Trust & safety", to: ROUTES.safety, icon: "shieldCheck" },
];
