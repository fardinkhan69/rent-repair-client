"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Fuel, Cog, Users, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

export interface CarCardData {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  transmission: string;
  fuelType: string;
  seatCount: number;
  locationDivision: string;
  locationDistrict: string;
  dailyRate: string;
  imageUrls: string[];
}

interface CarCardProps {
  car: CarCardData;
  index?: number;
}

function formatFuelType(fuel: string): string {
  return fuel.charAt(0).toUpperCase() + fuel.slice(1).toLowerCase();
}

function formatTransmission(t: string): string {
  return t.charAt(0).toUpperCase() + t.slice(1).toLowerCase();
}

export default function CarCard({ car, index = 0 }: CarCardProps) {
  const hasImage = car.imageUrls.length > 0;
  const mainImage = hasImage ? car.imageUrls[0] : null;
  const carHref = `/rent-cars/${car.id}`;
  const location = [car.locationDistrict, car.locationDivision]
    .filter(Boolean)
    .join(", ");

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
    >
      <Card className="group overflow-hidden bg-card border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-400 hover:-translate-y-1 pt-0 shadow-sm shadow-black/4 dark:shadow-none h-full flex flex-col">
        {/* Image */}
        <div className="relative h-[200px] w-full bg-secondary/60 overflow-hidden">
          {mainImage ? (
            <Image
              src={mainImage}
              alt={car.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Cog
                  size={40}
                  className="mx-auto text-muted-foreground/30"
                  strokeWidth={1}
                />
                <p className="text-xs text-muted-foreground/50 mt-2">
                  No image
                </p>
              </div>
            </div>
          )}

          {/* Year badge */}
          <div className="absolute top-3 left-3">
            <Badge className="bg-primary text-primary-foreground text-[10px] font-semibold tracking-wide border-0">
              {car.year}
            </Badge>
          </div>

          {/* Image count */}
          {car.imageUrls.length > 1 && (
            <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full">
              <span className="text-[10px] font-medium text-white">
                +{car.imageUrls.length - 1} photos
              </span>
            </div>
          )}

          {location && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent px-4 py-3">
              <div className="flex items-center gap-1.5 text-white/90">
                <MapPin size={13} strokeWidth={1.8} className="shrink-0" />
                <span className="text-[11px] font-medium truncate">{location}</span>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <CardContent className="p-5 flex-1 flex flex-col">
          {/* Title & Price */}
          <div className="flex justify-between items-start mb-3">
            <div className="min-w-0 flex-1 pr-3">
              <Link href={carHref} className="inline-block">
                <h3 className="text-base font-bold tracking-tight font-display group-hover:text-primary transition-colors leading-snug">
                  {car.title}
                </h3>
              </Link>
              <p className="text-xs text-muted-foreground mt-0.5">
                {car.brand} {car.model}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mb-0.5">
                From
              </p>
              <p className="text-lg font-bold text-primary leading-tight">
                ৳{Number(car.dailyRate).toLocaleString()}
              </p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                per day
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            <Badge className="border-0 bg-primary/10 text-primary hover:bg-primary/10">
              {formatTransmission(car.transmission)}
            </Badge>
            <Badge className="border-0 bg-secondary text-secondary-foreground hover:bg-secondary">
              {formatFuelType(car.fuelType)}
            </Badge>
            <Badge className="border-0 bg-secondary text-secondary-foreground hover:bg-secondary">
              {car.seatCount} Seats
            </Badge>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-2 py-3 border-t border-border/50 mt-auto">
            <div className="flex items-center gap-2">
              <Cog
                size={14}
                className="text-muted-foreground shrink-0"
                strokeWidth={1.5}
              />
              <span className="text-[11px] font-medium text-foreground truncate">
                {formatTransmission(car.transmission)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Fuel
                size={14}
                className="text-muted-foreground shrink-0"
                strokeWidth={1.5}
              />
              <span className="text-[11px] font-medium text-foreground truncate">
                {formatFuelType(car.fuelType)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Users
                size={14}
                className="text-muted-foreground shrink-0"
                strokeWidth={1.5}
              />
              <span className="text-[11px] font-medium text-foreground">
                {car.seatCount} Seats
              </span>
            </div>
            <div className="flex items-center gap-2 col-span-2">
              <MapPin
                size={14}
                className="text-muted-foreground shrink-0"
                strokeWidth={1.5}
              />
              <span className="text-[11px] font-medium text-foreground truncate">
                {location || car.locationDistrict}
              </span>
            </div>
          </div>

          {/* CTA */}
          <Link
            href={carHref}
            className={buttonVariants({
              className:
                "w-full mt-3 h-10 bg-primary hover:bg-accent-orange-hover text-primary-foreground font-semibold rounded-lg text-sm",
            })}
          >
            View Details & Pricing
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}
