"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Fuel,
  Cog,
  Users,
  MapPin,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Tag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { fetchApi } from "@/lib/api";

/* ───────── Types ───────── */

interface CarDetail {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  slug: string;
  transmission: string;
  fuelType: string;
  seatCount: number;
  locationDivision: string;
  locationDistrict: string;
  locationArea: string;
  dailyRate: string;
  description: string | null;
  isActive: boolean;
  imageUrls: string[];
  createdAt: string;
}

/* ───────── Image gallery ───────── */

function ImageGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + images.length) % images.length);
  const next = () => setActive((i) => (i + 1) % images.length);

  if (images.length === 0) {
    return (
      <div className="w-full rounded-2xl bg-secondary/60 h-[320px] md:h-[460px] flex items-center justify-center">
        <div className="text-center">
          <Cog size={48} className="mx-auto text-muted-foreground/30" strokeWidth={1} />
          <p className="text-sm text-muted-foreground/50 mt-3">No images available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div className="relative w-full rounded-2xl overflow-hidden bg-secondary/60 h-[320px] md:h-[460px] group">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <Image
              src={images[active]}
              alt={`${title} — photo ${active + 1}`}
              fill
              priority={active === 0}
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/70"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/70"
            >
              <ChevronRight size={18} />
            </button>
            <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full">
              <span className="text-[11px] font-medium text-white">
                {active + 1} / {images.length}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              className={`relative rounded-lg overflow-hidden shrink-0 w-16 h-16 transition-all duration-200 ${
                i === active
                  ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={src}
                alt={`Thumbnail ${i + 1}`}
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ───────── Stat pill ───────── */

function StatPill({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5 p-4 rounded-xl bg-secondary/50 border border-border/40">
      <Icon size={20} className="text-primary" strokeWidth={1.5} />
      <span className="text-sm font-semibold text-foreground">{value}</span>
      <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
        {label}
      </span>
    </div>
  );
}

/* ───────── Skeleton ───────── */

function DetailSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-[320px] md:h-[460px] bg-secondary/60 rounded-2xl mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
        <div className="space-y-4">
          <div className="h-8 bg-secondary/60 rounded w-2/3" />
          <div className="h-4 bg-secondary/50 rounded w-1/3" />
          <div className="grid grid-cols-4 gap-3 mt-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-20 bg-secondary/50 rounded-xl" />
            ))}
          </div>
        </div>
        <div className="h-56 bg-secondary/50 rounded-2xl" />
      </div>
    </div>
  );
}

/* ───────── Main component ───────── */

export default function CarDetailContent({ carId }: { carId: string }) {
  const [car, setCar] = useState<CarDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchApi<CarDetail>(`/cars/${carId}`)
      .then(setCar)
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Car not found"),
      )
      .finally(() => setIsLoading(false));
  }, [carId]);

  return (
    <section className="py-8 lg:py-12 bg-background min-h-[60vh]">
      <div className="container mx-auto px-5 md:px-8">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <Link
            href="/rent-cars"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={15} />
            Back to listings
          </Link>
        </motion.div>

        {/* Error state */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 rounded-2xl bg-secondary/80 flex items-center justify-center mx-auto mb-5">
              <Cog size={28} className="text-muted-foreground" strokeWidth={1.5} />
            </div>
            <h2 className="text-xl font-bold font-display mb-2">Car Not Found</h2>
            <p className="text-sm text-muted-foreground mb-5">{error}</p>
            <Button asChild variant="outline" className="rounded-lg h-9 text-sm">
              <Link href="/rent-cars">Browse All Cars</Link>
            </Button>
          </motion.div>
        )}

        {isLoading && <DetailSkeleton />}

        {/* Main content */}
        {!isLoading && car && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Gallery */}
            <div className="mb-8 lg:mb-10">
              <ImageGallery images={car.imageUrls} title={car.title} />
            </div>

            {/* Content grid */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 items-start">
              {/* Left: info */}
              <div>
                {/* Title row */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-primary/10 text-primary border-0 text-[11px] font-semibold">
                        {car.year}
                      </Badge>
                      {car.isActive && (
                        <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-0 text-[11px] font-semibold flex items-center gap-1">
                          <CheckCircle2 size={10} />
                          Available
                        </Badge>
                      )}
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold tracking-tight font-display">
                      {car.title}
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">
                      {car.brand} · {car.model} · {car.year}
                    </p>
                  </div>
                </div>

                {/* Specs grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                  <StatPill
                    icon={Cog}
                    label="Transmission"
                    value={
                      car.transmission.charAt(0).toUpperCase() +
                      car.transmission.slice(1)
                    }
                  />
                  <StatPill
                    icon={Fuel}
                    label="Fuel Type"
                    value={
                      car.fuelType.charAt(0).toUpperCase() +
                      car.fuelType.slice(1)
                    }
                  />
                  <StatPill
                    icon={Users}
                    label="Seats"
                    value={`${car.seatCount} People`}
                  />
                  <StatPill
                    icon={MapPin}
                    label="Location"
                    value={car.locationDistrict}
                  />
                </div>

                {/* Location details */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6 p-4 rounded-xl bg-secondary/40 border border-border/30">
                  <MapPin size={15} className="text-primary shrink-0" />
                  <span>
                    {car.locationArea}, {car.locationDistrict},{" "}
                    {car.locationDivision}
                  </span>
                </div>

                {/* Description */}
                {car.description && (
                  <div className="mb-8">
                    <h2 className="text-base font-bold font-display mb-3">
                      About this car
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                      {car.description}
                    </p>
                  </div>
                )}

                {/* Listed date */}
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar size={13} />
                  Listed{" "}
                  {new Date(car.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
              </div>

              {/* Right: sticky booking card */}
              <div className="lg:sticky lg:top-24">
                <div className="bg-card border border-border/50 rounded-2xl p-6 shadow-sm shadow-black/4 dark:shadow-none">
                  {/* Price */}
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-3xl font-bold text-primary font-display">
                      ৳{Number(car.dailyRate).toLocaleString()}
                    </span>
                    <span className="text-sm text-muted-foreground">/day</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-6">
                    Final price confirmed upon booking approval
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2.5 mb-6">
                    {[
                      "Request-based approval",
                      "Owner-verified vehicle",
                      "Flexible pickup arrangements",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm">
                        <CheckCircle2
                          size={15}
                          className="text-primary shrink-0"
                        />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="h-px bg-border/50 mb-5" />

                  {/* CTA */}
                  <Button
                    className="w-full h-11 bg-primary hover:bg-accent-orange-hover text-primary-foreground font-semibold rounded-xl text-sm"
                    asChild
                  >
                    <Link href={`/rent-cars/${car.id}/book`}>
                      <Tag size={15} className="mr-2" />
                      Request to Rent
                    </Link>
                  </Button>
                  <p className="text-[11px] text-muted-foreground text-center mt-3">
                    You won&apos;t be charged until the owner approves
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
