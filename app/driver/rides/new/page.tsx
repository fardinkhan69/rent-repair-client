"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Navigation2, CheckCircle2 } from "lucide-react";
import { createRideOffer, type CreateRideOfferInput } from "@/lib/ride-offer-api";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const BD_DIVISIONS = [
  "Dhaka", "Chittagong", "Rajshahi", "Khulna",
  "Barisal", "Sylhet", "Rangpur", "Mymensingh",
];

const DISTRICTS: Record<string, string[]> = {
  Dhaka: ["Dhaka", "Gazipur", "Narayanganj", "Manikganj", "Narsingdi", "Munshiganj"],
  Chittagong: ["Chittagong", "Cox's Bazar", "Comilla", "Feni", "Noakhali", "Lakshmipur"],
  Rajshahi: ["Rajshahi", "Bogra", "Pabna", "Naogaon", "Natore", "Chapai Nawabganj"],
  Khulna: ["Khulna", "Jessore", "Satkhira", "Bagerhat", "Narail", "Magura"],
  Barisal: ["Barisal", "Bhola", "Jhalokati", "Patuakhali", "Pirojpur", "Barguna"],
  Sylhet: ["Sylhet", "Moulvibazar", "Habiganj", "Sunamganj"],
  Rangpur: ["Rangpur", "Dinajpur", "Gaibandha", "Kurigram", "Lalmonirhat"],
  Mymensingh: ["Mymensingh", "Jamalpur", "Netrokona", "Sherpur"],
};

interface FormData {
  title: string;
  rideDate: string;
  departureTime: string;
  originDivision: string;
  originDistrict: string;
  originArea: string;
  originAddress: string;
  destinationDivision: string;
  destinationDistrict: string;
  destinationArea: string;
  destinationAddress: string;
  availableSeats: string;
  basePricePerSeat: string;
  negotiationAllowed: boolean;
  note: string;
}

const empty: FormData = {
  title: "", rideDate: "", departureTime: "",
  originDivision: "", originDistrict: "", originArea: "", originAddress: "",
  destinationDivision: "", destinationDistrict: "", destinationArea: "", destinationAddress: "",
  availableSeats: "1", basePricePerSeat: "", negotiationAllowed: true, note: "",
};

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-foreground uppercase tracking-wide">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      {children}
    </div>
  );
}

function Select({ value, onChange, options, placeholder }: {
  value: string; onChange: (v: string) => void; options: string[]; placeholder?: string;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
    >
      <option value="">{placeholder ?? "Select..."}</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

export default function NewRidePage() {
  const router = useRouter();
  const [form, setForm] = useState<FormData>(empty);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (key: keyof FormData) => (val: string | boolean) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const input: CreateRideOfferInput = {
        title: form.title,
        rideDate: form.rideDate,
        departureTime: form.departureTime,
        originDivision: form.originDivision,
        originDistrict: form.originDistrict,
        originArea: form.originArea,
        originAddress: form.originAddress,
        destinationDivision: form.destinationDivision,
        destinationDistrict: form.destinationDistrict,
        destinationArea: form.destinationArea,
        destinationAddress: form.destinationAddress,
        availableSeats: parseInt(form.availableSeats, 10),
        basePricePerSeat: parseFloat(form.basePricePerSeat),
        negotiationAllowed: form.negotiationAllowed,
        note: form.note || undefined,
      };
      await createRideOffer(input);
      router.push("/driver/rides");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create ride offer");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
        >
          <ArrowLeft size={16} /> Back
        </button>
        <div className="flex items-center gap-2 mb-1">
          <Navigation2 size={20} className="text-primary" />
          <h1 className="text-2xl font-bold tracking-tight font-display">List a Ride</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Post a ride offer so passengers can book seats with you
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basics */}
        <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            Ride Details
          </h2>
          <Field label="Title" required>
            <Input
              placeholder="e.g. Dhaka to Chittagong — AC Window"
              value={form.title}
              onChange={(e) => set("title")(e.target.value)}
              required
            />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Ride Date" required>
              <Input
                type="date"
                value={form.rideDate}
                onChange={(e) => set("rideDate")(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </Field>
            <Field label="Departure Time" required>
              <Input
                type="time"
                value={form.departureTime}
                onChange={(e) => set("departureTime")(e.target.value)}
                required
              />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Available Seats" required>
              <Input
                type="number" min={1} max={20}
                value={form.availableSeats}
                onChange={(e) => set("availableSeats")(e.target.value)}
                required
              />
            </Field>
            <Field label="Price Per Seat (৳)" required>
              <Input
                type="number" min={1} placeholder="e.g. 1200"
                value={form.basePricePerSeat}
                onChange={(e) => set("basePricePerSeat")(e.target.value)}
                required
              />
            </Field>
          </div>
          <Field label="Allow Price Negotiation">
            <div className="flex items-center gap-3 mt-1">
              {[true, false].map((val) => (
                <button
                  key={String(val)}
                  type="button"
                  onClick={() => set("negotiationAllowed")(val)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors",
                    form.negotiationAllowed === val
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-muted-foreground"
                  )}
                >
                  {form.negotiationAllowed === val && <CheckCircle2 size={14} />}
                  {val ? "Yes" : "No"}
                </button>
              ))}
            </div>
          </Field>
        </div>

        {/* Origin → Destination */}
        {(["origin", "destination"] as const).map((type) => (
          <div key={type} className="rounded-2xl border border-border bg-card p-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className={cn(
                "w-2.5 h-2.5 rounded-full",
                type === "origin" ? "bg-emerald-500" : "bg-primary"
              )} />
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                {type === "origin" ? "Pickup / Origin" : "Drop-off / Destination"}
              </h2>
              {type === "origin" && <ArrowRight size={14} className="text-muted-foreground ml-auto" />}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Division" required>
                <Select
                  value={form[`${type}Division`]}
                  onChange={set(`${type}Division`)}
                  options={BD_DIVISIONS}
                  placeholder="Division"
                />
              </Field>
              <Field label="District" required>
                <Select
                  value={form[`${type}District`]}
                  onChange={set(`${type}District`)}
                  options={DISTRICTS[form[`${type}Division`]] ?? []}
                  placeholder="District"
                />
              </Field>
            </div>
            <Field label="Area / Thana" required>
              <Input
                placeholder="e.g. Dhanmondi, Mirpur"
                value={form[`${type}Area`]}
                onChange={(e) => set(`${type}Area`)(e.target.value)}
                required
              />
            </Field>
            <Field label="Full Address" required>
              <Input
                placeholder="Street address or landmark"
                value={form[`${type}Address`]}
                onChange={(e) => set(`${type}Address`)(e.target.value)}
                required
              />
            </Field>
          </div>
        ))}

        {/* Note */}
        <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            Additional Info
          </h2>
          <Field label="Note for Riders">
            <textarea
              placeholder="AC, luggage space, stops, etc."
              value={form.note}
              onChange={(e) => set("note")(e.target.value)}
              rows={3}
              className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
            />
          </Field>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors disabled:opacity-60 shadow-md"
        >
          {submitting ? "Publishing..." : "Publish Ride Offer"}
        </button>
      </form>
    </div>
  );
}
