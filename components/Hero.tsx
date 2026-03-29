"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { CalendarDays, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fetchApi } from "@/lib/api";

const slides = [
  {
    image: "/assets/hero_slide_1.png",
    headline: "Arrive in Style and Comfort",
    highlight: "GariRentNRepair",
    subtitle:
      "Premium chauffeured car rentals for business, leisure, and special occasions.",
  },
  {
    image: "/assets/hero_slide_2.png",
    headline: "Experience the Thrill of",
    highlight: "Luxury Driving",
    subtitle:
      "Handpicked exotic cars ready for your next unforgettable journey.",
  },
  {
    image: "/assets/hero_slide_3.png",
    headline: "Your Ride, Your Way with",
    highlight: "Premium SUVs",
    subtitle:
      "Spacious, powerful, and refined — perfect for city or adventure.",
  },
];

interface FilterOptions {
  brands: string[];
  districts: string[];
}

export default function Hero() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Booking form state
  const [district, setDistrict] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [districts, setDistricts] = useState<string[]>([]);

  // Fetch districts on mount
  useEffect(() => {
    fetchApi<FilterOptions>("/cars/filters")
      .then((res) => setDistricts(res.districts ?? []))
      .catch(() => {});
  }, []);

  // Minimum date is today
  const today = new Date().toISOString().split("T")[0];

  const handleBookNow = () => {
    const params = new URLSearchParams();
    if (district) params.set("district", district);
    if (startDate) params.set("startDate", startDate);
    if (endDate) params.set("endDate", endDate);
    const qs = params.toString();
    router.push(qs ? `/rent-cars?${qs}` : "/rent-cars");
  };

  const animateText = useCallback(() => {
    if (!textRef.current) return;
    const elements = textRef.current.querySelectorAll("[data-animate]");
    gsap.fromTo(
      elements,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      }
    );
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrent(index);
      setTimeout(() => {
        animateText();
        setIsAnimating(false);
      }, 100);
    },
    [isAnimating, animateText]
  );

  const nextSlide = useCallback(() => {
    goToSlide((current + 1) % slides.length);
  }, [current, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((current - 1 + slides.length) % slides.length);
  }, [current, goToSlide]);

  // Auto-play
  useEffect(() => {
    timerRef.current = setInterval(nextSlide, 5000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [nextSlide]);

  // Initial animation
  useEffect(() => {
    animateText();
  }, [animateText]);

  const slide = slides[current];

  return (
    <section className="relative h-svh w-full overflow-hidden">
      {/* Slide Images */}
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={s.image}
            alt={s.headline}
            fill
            priority={i === 0}
            className="object-cover"
            sizes="100vw"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/50" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-5">
        <div ref={textRef} className="max-w-3xl mx-auto">
          <h1
            data-animate
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight text-white mb-6 font-display"
          >
            {slide.headline}{" "}
            <span className="text-primary">{slide.highlight}</span>
          </h1>
          <p
            data-animate
            className="text-base sm:text-lg text-white/70 mb-10 max-w-xl mx-auto leading-relaxed"
          >
            {slide.subtitle}
          </p>
          <div data-animate>
            <Button
              size="lg"
              onClick={handleBookNow}
              className="bg-primary hover:bg-accent-orange-hover text-white font-semibold px-8 h-12 rounded-lg gap-2.5 text-sm"
            >
              Start Booking <CalendarDays size={16} />
            </Button>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-32 sm:bottom-28 left-1/2 -translate-x-1/2 flex items-center gap-3">
          <button
            onClick={prevSlide}
            className="p-2 rounded-full border border-white/20 text-white/60 hover:text-white hover:border-white/40 transition-all backdrop-blur-sm"
            aria-label="Previous slide"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goToSlide(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-8 bg-primary"
                    : "w-4 bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={nextSlide}
            className="p-2 rounded-full border border-white/20 text-white/60 hover:text-white hover:border-white/40 transition-all backdrop-blur-sm"
            aria-label="Next slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Booking Form Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="container mx-auto px-5 md:px-8">
          <div className="bg-card/95 backdrop-blur-xl border border-border/80 rounded-t-2xl px-6 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end shadow-lg shadow-black/5 dark:shadow-black/20">
            {/* Location */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="hero-location"
                className="text-xs font-semibold text-muted-foreground tracking-wide flex items-center gap-1.5"
              >
                <MapPin size={13} className="text-primary" />
                Pick-up Location
              </label>
              <select
                id="hero-location"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="bg-secondary border border-border rounded-lg px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary appearance-none"
              >
                <option value="">All Locations</option>
                {districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            {/* Pick-up Date */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="hero-start-date"
                className="text-xs font-semibold text-muted-foreground tracking-wide flex items-center gap-1.5"
              >
                <CalendarDays size={13} className="text-primary" />
                Pick-up Date
              </label>
              <input
                id="hero-start-date"
                type="date"
                value={startDate}
                min={today}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  // Auto-clear end date if it's before new start
                  if (endDate && e.target.value > endDate) {
                    setEndDate("");
                  }
                }}
                className="bg-secondary border border-border rounded-lg px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            {/* Return Date */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="hero-end-date"
                className="text-xs font-semibold text-muted-foreground tracking-wide flex items-center gap-1.5"
              >
                <CalendarDays size={13} className="text-primary" />
                Return Date
              </label>
              <input
                id="hero-end-date"
                type="date"
                value={endDate}
                min={startDate || today}
                onChange={(e) => setEndDate(e.target.value)}
                className="bg-secondary border border-border rounded-lg px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            {/* CTA */}
            <Button
              size="lg"
              onClick={handleBookNow}
              className="bg-primary hover:bg-accent-orange-hover text-white font-semibold h-11 rounded-lg gap-2 text-sm w-full"
            >
              Find Cars <CalendarDays size={15} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
