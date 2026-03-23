'use client';

import { authClient } from "@/lib/auth-client";

export function useAuthSession() {
  const session = authClient.useSession();

  return {
    session: session.data,
    user: session.data?.user ?? null,
    isAuthenticated: Boolean(session.data?.user),
    isPending: session.isPending,
    isRefetching: session.isRefetching,
    error: session.error,
    refetch: session.refetch,
  };
}

export function useAuthUser() {
  const { user } = useAuthSession();
  return user;
}

export function useAuthStatus() {
  const { isAuthenticated, isPending, isRefetching, error } = useAuthSession();
  return {
    isAuthenticated,
    isPending,
    isRefetching,
    error,
  };
}
