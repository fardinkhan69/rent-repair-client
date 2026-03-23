import type { Metadata } from "next";

import { AuthScreen } from "@/components/auth/auth-screen";

export const metadata: Metadata = {
  title: "Sign In | CarRentRepair",
  description: "Sign in to manage rentals, bookings, and repair progress.",
};

export default function SignInPage() {
  return (
    <AuthScreen
      mode="sign-in"
      eyebrow="Welcome back"
      title="Sign in to your automotive workspace"
      description="Access your car listings, booking requests, and repair timelines from one secure account."
      actionLabel="Sign in"
      footerLabel="Need an account?"
      footerHref="/sign-up"
    />
  );
}
