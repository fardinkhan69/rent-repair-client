"use client";

import { useEffect, useState } from "react";
import {
  Users,
  Car,
  Wrench,
  CalendarCheck,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";
import { getAdminStats, type AdminStats } from "@/lib/admin-api";
import { Skeleton } from "@/components/ui/skeleton";

interface StatCardProps {
  label: string;
  value: number | string;
  icon: React.ElementType;
  accent?: string;
  trend?: string;
}

function StatCard({ label, value, icon: Icon, accent, trend }: StatCardProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {label}
          </p>
          <p className="text-3xl font-bold tracking-tight text-card-foreground font-display">
            {value}
          </p>
          {trend && (
            <div className="flex items-center gap-1 text-xs text-emerald-500">
              <TrendingUp size={12} />
              <span>{trend}</span>
            </div>
          )}
        </div>
        <div
          className="rounded-lg p-2.5"
          style={{
            backgroundColor: accent
              ? `color-mix(in oklab, ${accent} 12%, transparent)`
              : undefined,
          }}
        >
          <Icon
            size={22}
            style={{ color: accent }}
            className={!accent ? "text-primary" : undefined}
          />
        </div>
      </div>
      {/* Subtle gradient accent */}
      <div
        className="absolute -bottom-1 left-0 right-0 h-1 rounded-b-xl"
        style={{
          background: accent
            ? `linear-gradient(90deg, ${accent}, transparent)`
            : "linear-gradient(90deg, var(--primary), transparent)",
        }}
      />
    </div>
  );
}

function StatsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="rounded-xl border border-border bg-card p-5 space-y-3"
        >
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-2 w-full" />
        </div>
      ))}
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getAdminStats();
        setStats(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load stats");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <ShieldCheck size={20} className="text-primary" />
          <h1 className="text-2xl font-bold tracking-tight text-foreground font-display">
            Admin Dashboard
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Overview of platform activity and management
        </p>
      </div>

      {/* Stats Cards */}
      {loading ? (
        <StatsSkeleton />
      ) : error ? (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center">
          <p className="text-sm text-destructive">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-3 text-xs text-primary hover:underline"
          >
            Retry
          </button>
        </div>
      ) : stats ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          <StatCard
            label="Total Users"
            value={stats.totalUsers}
            icon={Users}
            accent="oklch(0.55 0.18 200)"
          />
          <StatCard
            label="Active Cars"
            value={stats.activeCars}
            icon={Car}
            accent="oklch(0.60 0.16 145)"
          />
          <StatCard
            label="Pending Shops"
            value={stats.pendingShops}
            icon={Wrench}
            accent="oklch(0.70 0.19 45)"
          />
          <StatCard
            label="Rental Bookings"
            value={stats.totalRentalBookings}
            icon={CalendarCheck}
            accent="oklch(0.52 0.14 330)"
          />
          <StatCard
            label="Repair Bookings"
            value={stats.totalRepairBookings}
            icon={Wrench}
            accent="oklch(0.58 0.12 265)"
          />
        </div>
      ) : null}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <a
          href="/admin/repair-shops"
          className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 hover:shadow-md transition-shadow group"
        >
          <div className="rounded-lg p-3 bg-primary/10 group-hover:bg-primary/15 transition-colors">
            <Wrench size={22} className="text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold text-card-foreground">
              Repair Shop Verification
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Review and approve pending repair shop applications
            </p>
          </div>
        </a>
        <a
          href="/admin/users"
          className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 hover:shadow-md transition-shadow group"
        >
          <div className="rounded-lg p-3 bg-blue-500/10 group-hover:bg-blue-500/15 transition-colors">
            <Users size={22} className="text-blue-500" />
          </div>
          <div>
            <p className="text-sm font-semibold text-card-foreground">
              User Management
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              View all users, manage roles, and suspend accounts
            </p>
          </div>
        </a>
      </div>
    </div>
  );
}
