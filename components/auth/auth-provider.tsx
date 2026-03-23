'use client';

import type { ReactNode } from "react";
import { createContext, useContext } from "react";

import { authClient } from "@/lib/auth-client";

const AuthClientContext = createContext(authClient);

export function AuthProvider({ children }: { children: ReactNode }) {
  authClient.useSession();

  return (
    <AuthClientContext.Provider value={authClient}>
      {children}
    </AuthClientContext.Provider>
  );
}

export function useAuthClient() {
  return useContext(AuthClientContext);
}
