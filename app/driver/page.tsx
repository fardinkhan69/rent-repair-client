"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Car,
  CalendarCheck,
  Clock3,
  TrendingUp,
  PlusCircle,
  Navigation2,
} from "lucide-react";
import { getDriverStats, type DriverStats } from "@/lib/ride-offer-api";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthSession } from "@/hooks/use-auth-session";

interface StatCardProps {
  label: string;
  value: number;
  icon: React.ElementType;
  color: string;
}

function StatCard({ label, value, icon: Icon, color }: StatCardProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-5 hover:shadow-md transition-shadow">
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
        style={{
          background: `linear-gradient(90deg, ${color}, transparent)`,
        }}
      />
    </div>
  );
}

export default function DriverOverviewPage() {
  const { user } = useAuthSession();
  const [stats, setStats] = useState<DriverStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDriverStats()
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
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{greeting()},</p>
          <h1 className="text-2xl font-bold tracking-tight font-display">
            {user?.name ?? "Driver"} 👋
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Here's an overview of your driver activity
          </p>
        </div>
        <Link
          href="/driver/rides/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors shadow-sm"
        >
          <PlusCircle size={16} />
          List a Ride
        </Link>
      </div>

      {/* Stats */}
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
          <StatCard label="My Rides" value={stats.totalOffers} icon={Car} color="oklch(0.65 0.18 200)" />
          <StatCard label="Upcoming" value={stats.upcomingRides} icon={Navigation2} color="oklch(0.65 0.18 145)" />
          <StatCard label="Total Bookings" value={stats.totalBookings} icon={TrendingUp} color="oklch(0.65 0.18 265)" />
          <StatCard label="Pending" value={stats.pendingBookings} icon={Clock3} color="oklch(0.70 0.19 45)" />
        </div>
      ) : null}

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/driver/rides"
          className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 hover:shadow-md transition-shadow group"
        >
          <div className="rounded-xl p-3 bg-primary/10 group-hover:bg-primary/15 transition-colors">
            <Car size={22} className="text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold">My Ride Listings</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              View, manage, and cancel your listed rides
            </p>
          </div>
        </Link>
        <Link
          href="/driver/bookings"
          className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 hover:shadow-md transition-shadow group"
        >
          <div className="rounded-xl p-3 bg-amber-500/10 group-hover:bg-amber-500/15 transition-colors">
            <CalendarCheck size={22} className="text-amber-500" />
          </div>
          <div>
            <p className="text-sm font-semibold">Booking Inbox</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Review and respond to incoming booking requests
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
