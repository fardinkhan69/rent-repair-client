"use client";

import { useEffect, useState, useCallback } from "react";
import { Settings, Save, Shield, PlusCircle, Check } from "lucide-react";
import { getMyProfile, updateMyProfile, getMyRoles, addMyRole, type UserProfile, type UserRole } from "@/lib/dashboard-api";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const AVAILABLE_ROLES = [
  { value: "DRIVER", label: "Driver", desc: "Offer ride-sharing trips" },
  { value: "CAR_OWNER", label: "Car Owner", desc: "List cars for rent" },
];

export default function SettingsPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [name, setName] = useState("");

  const load = useCallback(async () => {
    try {
      const [p, r] = await Promise.all([getMyProfile(), getMyRoles()]);
      setProfile(p);
      setRoles(r);
      setName(p.name ?? "");
    } catch {} finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    try {
      const updated = await updateMyProfile({ name });
      setProfile(updated);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {} finally { setSaving(false); }
  };

  const handleAddRole = async (role: string) => {
    try {
      await addMyRole(role);
      setRoles((prev) => [...prev, { role }]);
    } catch {}
  };

  const hasRole = (r: string) => roles.some((ur) => ur.role === r);

  if (loading) {
    return (
      <div className="space-y-6 max-w-xl">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-32 rounded-2xl" />
        <Skeleton className="h-32 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Settings size={20} className="text-primary" />
          <h1 className="text-2xl font-bold tracking-tight font-display">Settings</h1>
        </div>
        <p className="text-sm text-muted-foreground">Manage your profile and roles</p>
      </div>

      {/* Profile */}
      <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Profile</h2>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide">Name</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide">Email</label>
            <Input value={profile?.email ?? ""} disabled className="opacity-60" />
          </div>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className={cn(
            "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all",
            saved
              ? "bg-emerald-500/10 text-emerald-600"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {saved ? <><Check size={15} /> Saved!</> : <><Save size={15} /> {saving ? "Saving..." : "Save Changes"}</>}
        </button>
      </div>

      {/* Roles */}
      <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
          <Shield size={14} /> Roles
        </h2>

        <div className="flex flex-wrap gap-2">
          {roles.map((r) => (
            <Badge key={r.role} variant="outline" className="bg-primary/10 text-primary border-primary/20 text-xs">
              {r.role}
            </Badge>
          ))}
        </div>

        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">Add a role to unlock more features:</p>
          {AVAILABLE_ROLES.map((ar) => (
            <div key={ar.value} className="flex items-center justify-between gap-3 p-3 rounded-xl border border-border bg-muted/20">
              <div>
                <p className="text-sm font-medium">{ar.label}</p>
                <p className="text-xs text-muted-foreground">{ar.desc}</p>
              </div>
              {hasRole(ar.value) ? (
                <Badge variant="outline" className="text-[10px] bg-emerald-500/10 text-emerald-600 border-emerald-500/20">
                  <Check size={10} className="mr-1" /> Active
                </Badge>
              ) : (
                <button
                  onClick={() => handleAddRole(ar.value)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                >
                  <PlusCircle size={13} /> Add
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
