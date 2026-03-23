import { authClient } from "./auth-client";

export const auth = authClient;

export const authApi = {
  getSession: authClient.getSession,
  signIn: authClient.signIn,
  signUp: authClient.signUp,
  signOut: authClient.signOut,
  updateUser: authClient.updateUser,
  changePassword: authClient.changePassword,
};

export type { AuthClient, AuthSession, AuthUser } from "./auth-client";
