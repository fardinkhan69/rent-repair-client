"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Car, Wrench, Navigation2, CarFront, TrendingUp } from "lucide-react";
import { getDashboardStats, type DashboardStats } from "@/lib/dashboard-api";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthSession } from "@/hooks/use-auth-session";

interface StatCardProps {
  label: string;
  value: number;
  icon: React.ElementType;
  color: string;
  href: string;
}

function StatCard({ label, value, icon: Icon, color, href }: StatCardProps) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {label}
          </p>
          <p className="text-3xl font-bold tracking-tight font-display">{value}</p>
        </div>
        <div
          className="rounded-xl p-2.5"
          style={{ background: `color-mix(in oklab, ${color} 12%, transparent)` }}
        >
          <Icon size={20} style={{ color }} />
        </div>
      </div>
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      />
    </Link>
  );
}

export default function DashboardOverviewPage() {
  const { user } = useAuthSession();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats()
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-muted-foreground">{greeting()},</p>
        <h1 className="text-2xl font-bold tracking-tight font-display">
          {user?.name ?? "there"} 👋
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Here's a quick look at your activity across the platform
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-border bg-card p-5 space-y-3">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-8 w-12" />
            </div>
          ))}
        </div>
      ) : stats ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Rentals" value={stats.rentalBookings} icon={Car} color="oklch(0.65 0.18 200)" href="/dashboard/rentals" />
          <StatCard label="Repairs" value={stats.repairBookings} icon={Wrench} color="oklch(0.65 0.18 145)" href="/dashboard/repairs" />
          <StatCard label="Rides" value={stats.rideBookings} icon={Navigation2} color="oklch(0.65 0.18 265)" href="/dashboard/rides" />
          <StatCard label="My Cars" value={stats.listedCars} icon={CarFront} color="oklch(0.70 0.19 45)" href="/dashboard/cars" />
        </div>
      ) : null}

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link
          href="/dashboard/rentals"
          className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 hover:shadow-md transition-shadow group"
        >
          <div className="rounded-xl p-3 bg-primary/10 group-hover:bg-primary/15 transition-colors">
            <Car size={22} className="text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold">Rental Bookings</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              View and manage your car rentals
            </p>
          </div>
        </Link>
        <Link
          href="/dashboard/repairs"
          className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 hover:shadow-md transition-shadow group"
        >
          <div className="rounded-xl p-3 bg-emerald-500/10 group-hover:bg-emerald-500/15 transition-colors">
            <Wrench size={22} className="text-emerald-500" />
          </div>
          <div>
            <p className="text-sm font-semibold">Repair Bookings</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Track your vehicle repair requests
            </p>
          </div>
        </Link>
        <Link
          href="/rent-cars"
          className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 hover:shadow-md transition-shadow group"
        >
          <div className="rounded-xl p-3 bg-amber-500/10 group-hover:bg-amber-500/15 transition-colors">
            <TrendingUp size={22} className="text-amber-500" />
          </div>
          <div>
            <p className="text-sm font-semibold">Browse Cars</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Find a car to rent for your trip
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
