"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, CarFront, Search, ShoppingCart } from "lucide-react";
import { authApi } from "@/lib/auth";
import { useAuthSession } from "@/hooks/use-auth-session";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { buttonVariants } from "@/components/ui/button";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated } = useAuthSession();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Rent Cars", href: "/rent-cars" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const handleSignOut = async () => {
    await authApi.signOut();
    window.location.href = "/";
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border/50 py-3"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-5 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="text-primary">
            <CarFront size={28} strokeWidth={2} />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight text-foreground">
              GariRent
              <span className="text-primary">N</span>
              Repair
            </span>
            <span className="text-[9px] text-muted-foreground tracking-widest uppercase">
              Car Rental
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-[13px] font-medium transition-colors duration-200 ${
                link.name === "Home"
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2">
          <ThemeToggle className="size-10" />
          <button className="p-2.5 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-foreground/5">
            <Search size={18} />
          </button>
          <button className="p-2.5 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-foreground/5 relative">
            <ShoppingCart size={18} />
            <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </button>
          {isAuthenticated ? (
            <>
              <span className="rounded-full border border-border/70 bg-foreground/5 px-3 py-2 text-xs font-medium text-foreground">
                {user?.name ?? user?.email ?? "Account"}
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                className={buttonVariants({
                  variant: "outline",
                  className: "h-10 rounded-full px-4",
                })}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/sign-in"
                className={buttonVariants({
                  variant: "outline",
                  className: "h-10 rounded-full px-4",
                })}
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className={buttonVariants({
                  className: "h-10 rounded-full px-4 bg-primary hover:bg-accent-orange-hover text-primary-foreground",
                })}
              >
                Create account
              </Link>
            </>
          )}
          <button
            className="p-2.5 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-foreground/5 lg:hidden"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={20} />
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle className="size-10" />
          <button
            className="text-foreground p-2"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 bg-background z-50 lg:hidden"
          >
            <div className="p-5 flex justify-between items-center border-b border-border">
              <Link href="/" className="flex items-center gap-2">
                <CarFront size={24} className="text-primary" />
                <span className="text-base font-bold">
                  GariRent<span className="text-primary">N</span>Repair
                </span>
              </Link>
              <div className="flex items-center gap-2">
                <ThemeToggle className="size-10" />
                <button onClick={() => setMobileMenuOpen(false)}>
                  <X size={24} />
                </button>
              </div>
            </div>
            <nav className="p-5 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="py-3 px-4 text-lg font-medium text-foreground hover:bg-foreground/5 rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-border my-4" />
              {isAuthenticated ? (
                <>
                  <div className="rounded-lg border border-border/60 bg-foreground/5 px-4 py-3 text-sm text-foreground">
                    Signed in as {user?.name ?? user?.email ?? "Account"}
                  </div>
                  <button
                    type="button"
                    className={buttonVariants({
                      variant: "outline",
                      className: "w-full justify-center mt-2",
                    })}
                    onClick={async () => {
                      setMobileMenuOpen(false);
                      await handleSignOut();
                    }}
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/sign-in"
                    className={buttonVariants({
                      variant: "outline",
                      className: "w-full justify-center",
                    })}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/sign-up"
                    className={buttonVariants({
                      className:
                        "w-full justify-center mt-2 bg-primary hover:bg-accent-orange-hover text-primary-foreground",
                    })}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Create account
                  </Link>
                </>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
