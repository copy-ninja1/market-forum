import { useContext } from "react";
import { AuthGateContext } from "@/features/auth/context/authGateContext";
import type { AuthGateContextValue } from "@/features/auth/types/auth.interfaces";

export function useAuthGate(): AuthGateContextValue {
  const context = useContext(AuthGateContext);
  if (!context) {
    throw new Error("useAuthGate must be used within an AuthGateProvider.");
  }
  return context;
}
