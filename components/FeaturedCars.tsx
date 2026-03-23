"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Gauge, Users, Zap, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedCars() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: headerRef.current, start: "top 85%" },
        }
      );

      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll("[data-card]");
        gsap.fromTo(
          cards,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: { trigger: cardsRef.current, start: "top 80%" },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const cars = [
    {
      id: 1,
      name: "Ferrari Roma",
      type: "Exotic Sports Car",
      price: "$1,200",
      period: "/day",
      image: "/assets/exotic_car_front_1773917764246.png",
      rating: 4.9,
      specs: { power: "612 hp", seats: "2", acceleration: "3.4s" },
      tag: "Most Popular",
    },
    {
      id: 2,
      name: "Range Rover SV",
      type: "Premium Luxury SUV",
      price: "$850",
      period: "/day",
      image: "/assets/premium_suv_city_1773917781949.png",
      rating: 4.8,
      specs: { power: "523 hp", seats: "5", acceleration: "4.4s" },
      tag: "Best Value",
    },
    {
      id: 3,
      name: "Porsche 911 GT3",
      type: "Track-Focused Coupe",
      price: "$1,500",
      period: "/day",
      image: "/assets/luxury_sports_car_hero_1773917745808.png",
      rating: 5.0,
      specs: { power: "502 hp", seats: "2", acceleration: "3.2s" },
      tag: "Editor\u2019s Pick",
    },
  ];

  return (
    <section ref={sectionRef} id="fleet" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-5 md:px-8">
        {/* Header */}
        <div ref={headerRef} style={{ opacity: 0 }} className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-3">
                Our Fleet
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight font-display">
                Explore Our{" "}
                <span className="text-primary">Premium</span> Vehicles
              </h2>
            </div>
            <Button
              variant="outline"
              className="gap-2 text-sm w-fit h-10 px-5 rounded-lg border-border hover:bg-foreground/5"
            >
              View All <ArrowRight size={14} />
            </Button>
          </div>
        </div>

        {/* Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => (
            <div key={car.id} data-card>
              <Card className="group overflow-hidden bg-card border-border/50 hover:border-primary/30 transition-all duration-400 hover:-translate-y-1 pt-0 shadow-sm shadow-black/4 dark:shadow-none">
                {/* Image */}
                <div className="relative h-[240px] w-full bg-secondary overflow-hidden">
                  <Image
                    src={car.image}
                    alt={car.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-primary text-primary-foreground text-[10px] font-semibold tracking-wide border-0">
                      {car.tag}
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Star size={11} className="text-amber-400 fill-amber-400" />
                    <span className="text-[11px] font-bold text-white">{car.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold tracking-tight font-display group-hover:text-primary transition-colors">
                        {car.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{car.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">{car.price}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                        {car.period}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 py-4 border-t border-border/50">
                    {[
                      { icon: Gauge, value: car.specs.power },
                      { icon: Users, value: `${car.specs.seats} Seats` },
                      { icon: Zap, value: car.specs.acceleration },
                    ].map((spec, i) => (
                      <div key={i} className="flex flex-col items-center gap-1.5">
                        <spec.icon size={16} className="text-muted-foreground" strokeWidth={1.5} />
                        <span className="text-[11px] font-medium text-foreground">{spec.value}</span>
                      </div>
                    ))}
                  </div>

                  <Button className="w-full mt-4 h-10 bg-primary hover:bg-accent-orange-hover text-primary-foreground font-semibold rounded-lg">
                    Reserve Now
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
