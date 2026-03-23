"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Wrench, Clock, Headphones } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Shield,
    title: "Fully Insured",
    description:
      "Comprehensive insurance on every rental. Drive with peace of mind.",
  },
  {
    icon: Wrench,
    title: "Expert Repairs",
    description:
      "Certified mechanics for maintenance and full restorations.",
  },
  {
    icon: Clock,
    title: "Flexible Booking",
    description:
      "Book hourly, daily, or monthly. Modify or cancel anytime.",
  },
  {
    icon: Headphones,
    title: "24/7 Concierge",
    description:
      "Dedicated support around the clock for a seamless experience.",
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

      if (gridRef.current) {
        const items = gridRef.current.querySelectorAll("[data-feature]");
        gsap.fromTo(
          items,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: gridRef.current, start: "top 80%" },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-24 lg:py-32 bg-secondary/50"
    >
      <div className="container mx-auto px-5 md:px-8">
        {/* Header */}
        <div ref={headerRef} style={{ opacity: 0 }} className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-3">
            Why Choose Us
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight font-display mb-4">
            We Make It <span className="text-primary">Simple</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Premium vehicles, expert repairs, and white-glove service —
            everything you need in one place.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {features.map((feature, i) => (
            <div
              key={i}
              data-feature
              className="group p-7 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:-translate-y-0.5 shadow-sm shadow-black/3 dark:shadow-none"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <feature.icon size={22} strokeWidth={1.6} className="text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-base font-bold tracking-tight mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
