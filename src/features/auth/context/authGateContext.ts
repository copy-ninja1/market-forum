import { createContext } from "react";
import type { AuthGateContextValue } from "@/features/auth/types/auth.interfaces";

export const AuthGateContext = createContext<AuthGateContextValue | null>(null);
