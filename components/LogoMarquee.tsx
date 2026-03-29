"use client";

import React from "react";

const logos = [
  { name: "Toyota", font: "font-sans font-black tracking-tighter" },
  { name: "Mercedes-Benz", font: "font-serif font-normal tracking-wide" },
  { name: "YAMAHA", font: "font-sans font-bold tracking-[0.2em]" },
  { name: "Audi", font: "font-sans font-medium tracking-normal" },
  { name: "BAJAJ", font: "font-sans font-black tracking-widest text-[#003876] dark:text-blue-400" },
  { name: "PORSCHE", font: "font-sans font-light tracking-[0.3em]" },
  { name: "Lexus", font: "font-serif font-semibold tracking-wider" },
  { name: "DUCATI", font: "font-sans font-black italic tracking-wider text-red-600 dark:text-red-500" },
];

export default function LogoMarquee() {
  // Duplicate the array to create a seamless infinite loop
  const marqueeItems = [...logos, ...logos, ...logos, ...logos];

  return (
    <section className="py-10 border-b border-border/40 bg-background overflow-hidden relative flex items-center">
      {/* Decorative gradient masks for fading edges */}
      <div className="absolute inset-y-0 left-0 w-1/6 md:w-1/4 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-1/6 md:w-1/4 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      {/* Marquee Container */}
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-12 md:gap-24 px-6 md:px-12 items-center">
        {marqueeItems.map((logo, idx) => (
          <div
            key={idx}
            className="flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity duration-300 cursor-default"
          >
            <span
              className={`text-xl md:text-3xl text-foreground whitespace-nowrap ${logo.font}`}
            >
              {logo.name}
            </span>
          </div>
        ))}
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            /* Since we duplicated the array 4 times, shifting by 50% seamlessly loops exactly 2 sets */
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </section>
  );
}
