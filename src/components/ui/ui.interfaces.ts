import type { ReactNode } from "react";
import type { BreadcrumbItem } from "@/components/ui/Breadcrumbs";
import type { IconName } from "@/components/ui/Icon";

export type EmptyStateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: IconName;
  className?: string;
};

export type ErrorStateProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
};

export type LoadingStateProps = {
  message?: string;
  className?: string;
  fullScreen?: boolean;
};

export type PageHeaderProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  actions?: ReactNode;
  breadcrumbs?: readonly BreadcrumbItem[];
  className?: string;
};

export type ConfirmDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  isConfirmLoading?: boolean;
  isDestructive?: boolean;
  errorMessage?: string | null;
};

export type FormErrorProps = {
  message: string;
  title?: string;
  className?: string;
};

export type SuccessMessageProps = {
  message: string;
  title?: string;
  className?: string;
};
