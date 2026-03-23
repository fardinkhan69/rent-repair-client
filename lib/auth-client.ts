'use client';

import { createAuthClient } from "better-auth/react";

import { getAuthApiUrl } from "./env";

export const authClient = createAuthClient({
  baseURL: getAuthApiUrl(),
  basePath: "/api/auth",
  fetchOptions: {
    credentials: "include",
  },
  sessionOptions: {
    refetchInterval: 0,
    refetchOnWindowFocus: true,
    refetchWhenOffline: false,
  },
});

export type AuthClient = typeof authClient;
export type AuthSession = AuthClient["$Infer"]["Session"];
export type AuthUser = AuthSession["user"];
