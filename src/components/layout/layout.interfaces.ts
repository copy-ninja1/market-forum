import type { IconName } from "@/components/ui/Icon";

export type AppHeaderProps = {
  className?: string;
  readonly pageTitle?: string | null;
};

export type NavItem = {
  label: string;
  to: string;
  end?: boolean;
  icon?: IconName;
  requiresAuth?: boolean;
};
