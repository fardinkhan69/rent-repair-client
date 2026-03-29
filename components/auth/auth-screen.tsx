"use client";

import type { ComponentType, FormEvent } from "react";
import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CarFront,
  CheckCircle2,
  CircleAlert,
  Clock3,
  Gauge,
  Loader2,
  Mail,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  UserRound,
  Car,
  Wrench,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { addMyRole } from "@/lib/dashboard-api";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type AuthMode = "sign-in" | "sign-up";
type RegisterRole = "customer" | "driver" | "shop_owner";

const roleOptions: { value: RegisterRole; label: string; icon: ComponentType<{ className?: string }>; description: string }[] = [
  {
    value: "customer",
    label: "Customer",
    icon: UserRound,
    description: "Rent cars and book repair services.",
  },
  {
    value: "driver",
    label: "Driver",
    icon: Car,
    description: "Offer rides and list your vehicle for rent.",
  },
  {
    value: "shop_owner",
    label: "Shop Owner",
    icon: Wrench,
    description: "Register your repair workshop and manage bookings.",
  },
];

type AuthScreenProps = {
  mode: AuthMode;
  title: string;
  description: string;
  eyebrow: string;
  actionLabel: string;
  footerLabel: string;
  footerHref: string;
};

type AuthClientLike = {
  signIn: {
    email: (input: {
      email: string;
      password: string;
      callbackURL?: string;
    }) => Promise<{ data?: unknown; error?: { message?: string } | null }>;
    social: (input: {
      provider: "google" | "facebook";
      callbackURL?: string;
      errorCallbackURL?: string;
      newUserCallbackURL?: string;
      disableRedirect?: boolean;
    }) => Promise<{ data?: unknown; error?: { message?: string } | null } | undefined>;
  };
  signUp: {
    email: (input: {
      name: string;
      email: string;
      password: string;
      callbackURL?: string;
      image?: string;
    }) => Promise<{ data?: unknown; error?: { message?: string } | null }>;
  };
};

const client = authClient as unknown as AuthClientLike;

const authHighlights = [
  {
    icon: Gauge,
    title: "Request-first bookings",
    description: "Keep rental approvals, repair requests, and availability in one clean flow.",
  },
  {
    icon: ShieldCheck,
    title: "Verified repair shops",
    description: "Only trusted workshops should be visible once admin verification is complete.",
  },
  {
    icon: Clock3,
    title: "Live repair stages",
    description: "Track the vehicle through each workshop step with updates and email alerts.",
  },
];

const pageMotion = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

const itemMotion = {
  hidden: { opacity: 0, y: 22, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const inputBase =
  "flex h-11 w-full rounded-xl border border-border/70 bg-background/60 px-4 text-sm text-foreground shadow-sm shadow-black/20 outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20";

export function AuthScreen({
  mode,
  title,
  description,
  eyebrow,
  actionLabel,
  footerLabel,
  footerHref,
}: AuthScreenProps) {
  const router = useRouter();
  const isSignUp = mode === "sign-up";

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [selectedRole, setSelectedRole] = useState<RegisterRole>("customer");
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const updateField = (field: keyof typeof form) => (value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (isSignUp && form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    startTransition(async () => {
      try {
        if (isSignUp) {
          const response = await client.signUp.email({
            name: form.name.trim(),
            email: form.email.trim(),
            password: form.password,
            callbackURL: "/",
          });

          if (response.error) {
            setError(response.error.message ?? "Unable to create your account.");
            return;
          }

          // Assign selected role after account creation
          if (selectedRole !== "customer") {
            try {
              await addMyRole(selectedRole);
            } catch {
              // Role assignment is best-effort; don't block the sign-up flow
            }
          }

          setSuccess("Account created. Redirecting...");
          router.replace("/");
          return;
        }

        const response = await client.signIn.email({
          email: form.email.trim(),
          password: form.password,
          callbackURL: "/",
        });

        if (response.error) {
          setError(response.error.message ?? "Unable to sign in.");
          return;
        }

        setSuccess("Signed in successfully. Redirecting...");
        router.replace("/");
      } catch {
        setError("Something went wrong. Please try again.");
      }
    });
  };

  const signInWithSocial = (provider: "google" | "facebook") => {
    setError(null);
    setSuccess(null);

    startTransition(async () => {
      try {
        const response = await client.signIn.social({
          provider,
          callbackURL: "/",
          newUserCallbackURL: "/",
          errorCallbackURL: `/${mode}`,
        });

        if (response?.error) {
          setError(response.error.message ?? `Unable to sign in with ${provider}.`);
        }
      } catch {
        setError(`Something went wrong while connecting ${provider}.`);
      }
    });
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-background bg-[radial-gradient(circle_at_top_left,_rgba(217,119,6,0.12),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(15,23,42,0.06),_transparent_28%)] dark:bg-[radial-gradient(circle_at_top_left,_rgba(217,119,6,0.18),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.07),_transparent_28%)]">
      <div className="absolute right-4 top-4 z-20 md:right-8 md:top-8">
        <ThemeToggle className="size-10" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] bg-[size:72px_72px] opacity-25 dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)]" />
      <div className="absolute left-[-8rem] top-[-8rem] h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-[-10rem] right-[-6rem] h-96 w-96 rounded-full bg-foreground/8 blur-3xl" />

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-stretch gap-8 px-4 py-6 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-8">
        <motion.section
          variants={pageMotion}
          initial="hidden"
          animate="show"
          className="flex flex-col justify-between rounded-[2rem] border border-border/60 bg-card/70 p-6 shadow-2xl shadow-black/10 backdrop-blur-xl dark:shadow-black/30 md:p-8 lg:p-10"
        >
          <motion.div variants={itemMotion} className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary shadow-lg shadow-primary/10">
              <CarFront className="size-5" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                CarRentRepair
              </div>
              <div className="text-sm text-muted-foreground">
                Rentals, bookings, and repair tracking
              </div>
            </div>
          </motion.div>

          <div className="mt-10 grid gap-6 lg:mt-0">
            <motion.div variants={itemMotion} className="max-w-xl space-y-4">
              <Badge variant="outline" className="border-primary/25 bg-primary/10 px-3 py-1 text-primary">
                {eyebrow}
              </Badge>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-6xl">
                {title}
              </h1>
              <p className="max-w-lg text-base leading-7 text-muted-foreground md:text-lg">
                {description}
              </p>
            </motion.div>

            <motion.div variants={itemMotion} className="grid gap-4 md:grid-cols-3 lg:max-w-4xl">
              {authHighlights.map((item) => {
                const Icon = item.icon;

                return (
                  <Card
                    key={item.title}
                    className="border-border/60 bg-background/75 shadow-xl shadow-black/10 backdrop-blur-md dark:shadow-black/20"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <Icon className="size-4" />
                        </div>
                        <CardTitle className="text-base">{item.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pb-5">
                      <CardDescription className="text-sm leading-6 text-muted-foreground">
                        {item.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                );
              })}
            </motion.div>
          </div>

          <motion.div variants={itemMotion} className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { label: "Verified shops", value: "Bangladesh-wide" },
              { label: "Rental flow", value: "Request based" },
              { label: "Status updates", value: "Email + in-app" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border/60 bg-background/75 px-4 py-4 backdrop-blur-sm"
              >
                <div className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  {stat.label}
                </div>
                <div className="mt-2 text-lg font-medium text-foreground">{stat.value}</div>
              </div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          variants={pageMotion}
          initial="hidden"
          animate="show"
          className="flex items-center"
        >
          <Card className="w-full border-border/60 bg-background/80 shadow-2xl shadow-black/15 backdrop-blur-xl dark:shadow-black/40">
            <CardHeader className="space-y-3 border-b border-border/60 pb-5">
              <motion.div variants={itemMotion} className="flex items-center justify-between gap-3">
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  Secure access
                </Badge>
                <Link
                  href={footerHref}
                  className="inline-flex items-center gap-1 text-sm text-muted-foreground transition hover:text-foreground"
                >
                  {footerLabel}
                  <ArrowRight className="size-4" />
                </Link>
              </motion.div>
              <motion.div variants={itemMotion} className="space-y-2">
                <CardTitle className="font-display text-3xl tracking-tight">{title}</CardTitle>
                <CardDescription className="text-base leading-7">
                  {isSignUp
                    ? "Create your account to start listing cars or booking repair services."
                    : "Sign in to manage your bookings, listings, and repair progress."}
                </CardDescription>
              </motion.div>
            </CardHeader>

            <CardContent className="space-y-6 px-6 py-6 md:px-8">
              <div className="grid gap-3 sm:grid-cols-2">
                <SocialButton
                  label="Continue with Google"
                  onClick={() => signInWithSocial("google")}
                  disabled={isPending}
                  icon={<span className="text-base font-semibold text-[#EA4335]">G</span>}
                />
                <SocialButton
                  label="Continue with Facebook"
                  onClick={() => signInWithSocial("facebook")}
                  disabled={isPending}
                  icon={<span className="text-base font-bold text-[#1877F2]">f</span>}
                />
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border/60" />
                </div>
                <div className="relative flex justify-center text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  <span className="bg-background/70 px-3">Or continue with email</span>
                </div>
              </div>

              <form onSubmit={submit} className="space-y-4">
                {isSignUp ? (
                  <>
                    {/* Role selector */}
                    <div className="space-y-2">
                      <span className="text-sm font-medium text-foreground">Register as</span>
                      <div className="grid grid-cols-3 gap-2">
                        {roleOptions.map((role) => {
                          const RoleIcon = role.icon;
                          const isSelected = selectedRole === role.value;
                          return (
                            <button
                              key={role.value}
                              type="button"
                              onClick={() => setSelectedRole(role.value)}
                              className={cn(
                                "flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center transition-all duration-150",
                                isSelected
                                  ? "border-primary bg-primary/10 text-primary shadow-sm shadow-primary/10"
                                  : "border-border/60 bg-background/50 text-muted-foreground hover:border-primary/40 hover:bg-primary/5"
                              )}
                            >
                              <RoleIcon className="size-4" />
                              <span className="text-xs font-semibold leading-tight">{role.label}</span>
                            </button>
                          );
                        })}
                      </div>
                      <p className="text-xs text-muted-foreground pl-0.5">
                        {roleOptions.find((r) => r.value === selectedRole)?.description}
                      </p>
                    </div>

                    <FormField
                      label="Full name"
                      icon={UserRound}
                      value={form.name}
                      onChange={updateField("name")}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </>
                ) : null}

                <FormField
                  label="Email"
                  icon={Mail}
                  value={form.email}
                  onChange={updateField("email")}
                  placeholder="you@example.com"
                  autoComplete="email"
                  type="email"
                />

                <FormField
                  label="Password"
                  icon={LockKeyhole}
                  value={form.password}
                  onChange={updateField("password")}
                  placeholder="Enter your password"
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                  type="password"
                />

                {isSignUp ? (
                  <FormField
                    label="Confirm password"
                    icon={LockKeyhole}
                    value={form.confirmPassword}
                    onChange={updateField("confirmPassword")}
                    placeholder="Repeat your password"
                    autoComplete="new-password"
                    type="password"
                  />
                ) : null}

                <div className="flex items-center justify-between gap-3 pt-1">
                  <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                    <input
                      type="checkbox"
                      className="size-4 rounded border-border/80 bg-transparent text-primary accent-primary"
                    />
                    {isSignUp ? "I agree to the terms" : "Remember me"}
                  </label>
                  {!isSignUp ? (
                    <span
                      className="text-sm text-primary/80"
                      title="Password reset can be added after the auth flow is finalized."
                    >
                      Forgot password?
                    </span>
                  ) : null}
                </div>

                <Button
                  type="submit"
                  className="h-12 w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={isPending}
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Working...
                    </>
                  ) : (
                    <>
                      {actionLabel}
                      <ArrowRight className="ml-2 size-4" />
                    </>
                  )}
                </Button>
              </form>

              {(error || success) && (
                <div
                  className={cn(
                    "flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm",
                    error
                      ? "border-destructive/30 bg-destructive/10 text-destructive"
                      : "border-primary/30 bg-primary/10 text-foreground"
                  )}
                  aria-live="polite"
                >
                  {error ? <CircleAlert className="mt-0.5 size-4 shrink-0" /> : <CheckCircle2 className="mt-0.5 size-4 shrink-0" />}
                  <p>{error ?? success}</p>
                </div>
              )}
            </CardContent>

            <div className="flex flex-col gap-4 border-t border-border/60 px-6 py-5 md:px-8">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Sparkles className="size-4 text-primary" />
                Built for car owners, drivers, and verified repair shops across Bangladesh.
              </div>
              <p className="text-sm text-muted-foreground">
                {isSignUp ? (
                  <>
                    Already have an account?{" "}
                    <Link href="/sign-in" className="text-primary hover:underline">
                      Sign in instead
                    </Link>
                    .
                  </>
                ) : (
                  <>
                    New here?{" "}
                    <Link href="/sign-up" className="text-primary hover:underline">
                      Create an account
                    </Link>
                    .
                  </>
                )}
              </p>
            </div>
          </Card>
        </motion.section>
      </div>
    </main>
  );
}

type FormFieldProps = {
  label: string;
  icon: ComponentType<{ className?: string }>;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  autoComplete?: string;
  type?: string;
};

function FormField({
  label,
  icon: Icon,
  value,
  onChange,
  placeholder,
  autoComplete,
  type = "text",
}: FormFieldProps) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={cn(inputBase, "pl-11")}
        />
      </div>
    </label>
  );
}

type SocialButtonProps = {
  label: string;
  icon: React.ReactNode;
  disabled?: boolean;
  onClick: () => void;
};

function SocialButton({ label, icon, disabled, onClick }: SocialButtonProps) {
  return (
    <Button
      type="button"
      variant="outline"
      className="h-12 rounded-xl border-border/60 bg-background/70 text-foreground hover:bg-muted/70"
      disabled={disabled}
      onClick={onClick}
    >
      <span className="mr-2 flex size-5 items-center justify-center">{icon}</span>
      {label}
    </Button>
  );
}
