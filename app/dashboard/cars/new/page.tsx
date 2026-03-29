"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  CarFront,
  ArrowLeft,
  MapPin,
  Settings2,
  BadgeDollarSign,
  FileText,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { createCar, type CreateCarInput } from "@/lib/dashboard-api";
import { addMyRole } from "@/lib/dashboard-api";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/* ──────────── Bangladesh location data ──────────────────────── */
const BD_DIVISIONS = [
  "Dhaka",
  "Chittagong",
  "Rajshahi",
  "Khulna",
  "Barishal",
  "Sylhet",
  "Rangpur",
  "Mymensingh",
];

const BD_DISTRICTS: Record<string, string[]> = {
  Dhaka: ["Dhaka", "Gazipur", "Narayanganj", "Narsingdi", "Manikganj", "Munshiganj", "Rajbari", "Faridpur", "Madaripur", "Shariatpur", "Gopalganj"],
  Chittagong: ["Chittagong", "Cox's Bazar", "Comilla", "Noakhali", "Feni", "Lakshmipur", "Chandpur", "Brahmanbaria", "Khagrachari", "Rangamati", "Bandarban"],
  Rajshahi: ["Rajshahi", "Natore", "Naogaon", "Chapai Nawabganj", "Pabna", "Sirajganj", "Bogura", "Joypurhat"],
  Khulna: ["Khulna", "Bagerhat", "Satkhira", "Jessore", "Magura", "Jhenaidah", "Narail", "Chuadanga", "Kushtia", "Meherpur"],
  Barishal: ["Barishal", "Bhola", "Patuakhali", "Pirojpur", "Jhalokati", "Barguna"],
  Sylhet: ["Sylhet", "Moulvibazar", "Habiganj", "Sunamganj"],
  Rangpur: ["Rangpur", "Gaibandha", "Nilphamari", "Lalmonirhat", "Kurigram", "Dinajpur", "Thakurgaon", "Panchagarh"],
  Mymensingh: ["Mymensingh", "Jamalpur", "Sherpur", "Netrokona"],
};

/* ──────────── Field config ──────────────────────────────────── */
type FormData = {
  title: string;
  brand: string;
  model: string;
  year: string;
  transmission: string;
  fuelType: string;
  seatCount: string;
  locationDivision: string;
  locationDistrict: string;
  locationArea: string;
  dailyRate: string;
  description: string;
};

const INITIAL: FormData = {
  title: "", brand: "", model: "", year: "",
  transmission: "", fuelType: "", seatCount: "",
  locationDivision: "", locationDistrict: "", locationArea: "",
  dailyRate: "", description: "",
};

function FieldLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="block text-xs font-semibold uppercase tracking-wide text-foreground/70 mb-1.5">
      {children}{required && <span className="text-destructive ml-1">*</span>}
    </label>
  );
}

function PillGroup({
  options, value, onChange,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={cn(
            "px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-150",
            value === o.value
              ? "bg-primary text-primary-foreground border-primary shadow-sm"
              : "bg-secondary/50 text-muted-foreground border-border/60 hover:border-primary/40 hover:text-foreground"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* ──────────── Main component ────────────────────────────────── */
export default function ListCarPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormData>(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const set = (key: keyof FormData) => (value: string) =>
    setForm((prev) => ({
      ...prev,
      [key]: value,
      // Reset district when division changes
      ...(key === "locationDivision" ? { locationDistrict: "" } : {}),
    }));

  const availableDistricts = form.locationDivision
    ? BD_DISTRICTS[form.locationDivision] ?? []
    : [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    const required: (keyof FormData)[] = [
      "title", "brand", "model", "year", "transmission", "fuelType",
      "seatCount", "locationDivision", "locationDistrict", "locationArea", "dailyRate",
    ];
    for (const f of required) {
      if (!form[f].trim()) {
        setError(`Please fill in all required fields.`);
        return;
      }
    }

    setSubmitting(true);
    try {
      // Ensure car_owner role first (idempotent — backend ignores duplicates)
      await addMyRole("CAR_OWNER").catch(() => {});

      const input: CreateCarInput = {
        title: form.title.trim(),
        brand: form.brand.trim(),
        model: form.model.trim(),
        year: Number(form.year),
        transmission: form.transmission as CreateCarInput["transmission"],
        fuelType: form.fuelType as CreateCarInput["fuelType"],
        seatCount: Number(form.seatCount),
        locationDivision: form.locationDivision,
        locationDistrict: form.locationDistrict,
        locationArea: form.locationArea.trim(),
        dailyRate: Number(form.dailyRate),
        description: form.description.trim() || undefined,
      };

      await createCar(input);
      setSuccess(true);
      setTimeout(() => router.push("/dashboard/cars"), 1800);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to list car. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
        <div className="rounded-full bg-emerald-500/10 p-5">
          <CheckCircle2 size={40} className="text-emerald-500" />
        </div>
        <h2 className="text-xl font-bold tracking-tight font-display">Car Listed Successfully!</h2>
        <p className="text-sm text-muted-foreground">Redirecting you to My Cars…</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Header */}
      <div>
        <Link
          href="/dashboard/cars"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft size={13} /> Back to My Cars
        </Link>
        <div className="flex items-center gap-2 mb-1">
          <CarFront size={20} className="text-primary" />
          <h1 className="text-2xl font-bold tracking-tight font-display">List a Car</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Fill in your car details. You&apos;ll be registered as a Car Owner automatically.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Basic Info */}
        <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <FileText size={13} className="text-primary" /> Basic Info
          </h2>

          <div>
            <FieldLabel required>Listing Title</FieldLabel>
            <Input
              value={form.title}
              onChange={(e) => set("title")(e.target.value)}
              placeholder='e.g. "Toyota Premio 2019 for city rides"'
              maxLength={180}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <FieldLabel required>Brand</FieldLabel>
              <Input
                value={form.brand}
                onChange={(e) => set("brand")(e.target.value)}
                placeholder="Toyota"
              />
            </div>
            <div>
              <FieldLabel required>Model</FieldLabel>
              <Input
                value={form.model}
                onChange={(e) => set("model")(e.target.value)}
                placeholder="Premio"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <FieldLabel required>Year</FieldLabel>
              <Input
                type="number"
                value={form.year}
                onChange={(e) => set("year")(e.target.value)}
                placeholder="2019"
                min={1980}
                max={new Date().getFullYear() + 1}
              />
            </div>
            <div>
              <FieldLabel required>Seats</FieldLabel>
              <Input
                type="number"
                value={form.seatCount}
                onChange={(e) => set("seatCount")(e.target.value)}
                placeholder="5"
                min={1}
                max={50}
              />
            </div>
          </div>

          <div>
            <FieldLabel>Description</FieldLabel>
            <textarea
              value={form.description}
              onChange={(e) => set("description")(e.target.value)}
              placeholder="Describe your car, its condition, any special features…"
              rows={3}
              maxLength={2000}
              className="w-full px-3 py-2.5 text-sm bg-background border border-input rounded-lg placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none"
            />
          </div>
        </div>

        {/* Car Specs */}
        <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <Settings2 size={13} className="text-primary" /> Specs
          </h2>

          <div>
            <FieldLabel required>Transmission</FieldLabel>
            <PillGroup
              options={[
                { value: "automatic", label: "Automatic" },
                { value: "manual", label: "Manual" },
              ]}
              value={form.transmission}
              onChange={set("transmission")}
            />
          </div>

          <div>
            <FieldLabel required>Fuel Type</FieldLabel>
            <PillGroup
              options={[
                { value: "petrol", label: "Petrol" },
                { value: "diesel", label: "Diesel" },
                { value: "electric", label: "Electric" },
                { value: "hybrid", label: "Hybrid" },
                { value: "cng", label: "CNG" },
              ]}
              value={form.fuelType}
              onChange={set("fuelType")}
            />
          </div>
        </div>

        {/* Location */}
        <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <MapPin size={13} className="text-primary" /> Location
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <FieldLabel required>Division</FieldLabel>
              <select
                value={form.locationDivision}
                onChange={(e) => set("locationDivision")(e.target.value)}
                className="w-full h-10 px-3 text-sm bg-background border border-input rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              >
                <option value="">Select division</option>
                {BD_DIVISIONS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <FieldLabel required>District</FieldLabel>
              <select
                value={form.locationDistrict}
                onChange={(e) => set("locationDistrict")(e.target.value)}
                disabled={!form.locationDivision}
                className="w-full h-10 px-3 text-sm bg-background border border-input rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="">Select district</option>
                {availableDistricts.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <FieldLabel required>Area / Neighbourhood</FieldLabel>
            <Input
              value={form.locationArea}
              onChange={(e) => set("locationArea")(e.target.value)}
              placeholder="e.g. Gulshan, Dhanmondi"
            />
          </div>
        </div>

        {/* Pricing */}
        <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <BadgeDollarSign size={13} className="text-primary" /> Pricing
          </h2>
          <div>
            <FieldLabel required>Daily Rate (৳/day)</FieldLabel>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">৳</span>
              <Input
                type="number"
                value={form.dailyRate}
                onChange={(e) => set("dailyRate")(e.target.value)}
                placeholder="3500"
                min={1}
                className="pl-8"
              />
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-start gap-3 p-4 rounded-xl bg-destructive/8 border border-destructive/20 text-sm text-destructive">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            {error}
          </div>
        )}

        {/* Submit */}
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-60 transition-all"
          >
            {submitting ? (
              <><Loader2 size={15} className="animate-spin" /> Listing car…</>
            ) : (
              <><CarFront size={15} /> List My Car</>
            )}
          </button>
          <Link
            href="/dashboard/cars"
            className="px-5 py-2.5 rounded-xl text-sm font-medium border border-border hover:bg-secondary transition-colors"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
