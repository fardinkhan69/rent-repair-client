"use client";

import React, { useRef, useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─── Sub-components ──────────────────────────────────────────────────────── */

export const PinRotateIntro = ({ children }: { children: ReactNode }) => (
  <div className="pin-rotate-intro flex flex-col items-center justify-center min-h-screen text-center px-6">
    {children}
  </div>
);

export const PinRotateOutro = ({ children }: { children: ReactNode }) => (
  <div className="pin-rotate-outro flex flex-col items-center justify-center min-h-screen text-center px-6">
    {children}
  </div>
);

export interface PinRotateSectionProps {
  index: number;
  children: ReactNode;
}

export const PinRotateSection = ({ children, className = "" }: { index?: number; children: ReactNode; className?: string }) => (
  <div className={`pin-rotate-section flex flex-col md:flex-row items-center justify-between gap-10 px-6 md:px-20 py-16 ${className}`}>
    {children}
  </div>
);

/* ─── Main container ──────────────────────────────────────────────────────── */

interface PinRotateSectionsProps {
  children: ReactNode;
  className?: string;
}

const PinRotateSections = ({ children, className = "" }: PinRotateSectionsProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(".pin-rotate-section");

      sections.forEach((section, index) => {
        section.style.zIndex = String(index);

        // Animate children: number and content separately (entrance)
        const num = section.querySelector(".pin-num");
        const content = section.querySelector(".pin-content");

        if (num) {
          gsap.fromTo(
            num,
            { opacity: 0, x: -50 },
            {
              opacity: 1,
              x: 0,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
              },
            }
          );
        }

        if (content) {
          gsap.fromTo(
            content,
            { opacity: 0, x: 50 },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              delay: 0.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
              },
            }
          );
        }

        // Pin and Rotate Out animation (only for sections before the last one)
        if (index < sections.length - 1) {
          // Calculate a slight random rotation for organic feel
          const rotationAngle = -(Math.random() * 4 + 4); 
          
          gsap.to(section, {
            scale: 0.8,
            rotation: rotationAngle,
            opacity: 0,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top", 
              scrub: true,
              pin: true,
              pinSpacing: false,
            },
          });
        }
      });

      // Intro / outro fade
      const intro = containerRef.current?.querySelector(".pin-rotate-intro");
      const outro = containerRef.current?.querySelector(".pin-rotate-outro");

      [intro, outro].forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {children}
    </div>
  );
};

export default PinRotateSections;
