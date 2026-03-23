import type { Metadata } from "next";

import { AuthScreen } from "@/components/auth/auth-screen";

export const metadata: Metadata = {
  title: "Sign Up | CarRentRepair",
  description: "Create your account to rent cars or register repair services.",
};

export default function SignUpPage() {
  return (
    <AuthScreen
      mode="sign-up"
      eyebrow="Create your account"
      title="Open your CarRentRepair account"
      description="Join the platform to list vehicles, request rentals, or book and track repair jobs."
      actionLabel="Create account"
      footerLabel="Already registered?"
      footerHref="/sign-in"
    />
  );
}
