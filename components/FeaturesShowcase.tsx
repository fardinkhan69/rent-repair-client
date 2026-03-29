"use client";

import Image from "next/image";
import PinRotateSections, {
  PinRotateIntro,
  PinRotateSection,
  PinRotateOutro,
} from "@/components/ui/PinRotateSections";

const CarSvg = () => (
  <svg
    className="inline h-[4vw] w-[4vw] min-h-8 min-w-8"
    viewBox="0 0 24 24"
    fill="none"
  >
    <path
      d="M5 17H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1l2-3h12l2 3h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2M5 17v2M19 17v2M5 17h14"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="7.5" cy="17" r="1.5" stroke="currentColor" strokeWidth="1" />
    <circle cx="16.5" cy="17" r="1.5" stroke="currentColor" strokeWidth="1" />
  </svg>
);

const WrenchSvg = () => (
  <svg
    className="inline h-[4vw] w-[4vw] min-h-8 min-w-8"
    viewBox="0 0 24 24"
    fill="none"
  >
    <path
      d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const features = [
  {
    num: "(01)",
    title: "PREMIUM FLEET",
    description:
      "From exotic supercars to luxury SUVs — every vehicle in our fleet is meticulously curated and immaculately maintained. We offer only the finest cars sourced from the world's top manufacturers.",
    image: "/assets/feature_network.png",
    alt: "Premium Fleet",
  },
  {
    num: "(02)",
    title: "EXPERT REPAIRS",
    description:
      "Our certified master technicians handle everything from routine servicing to full restorations. Using OEM parts and state-of-the-art equipment, we ensure your vehicle leaves in better shape than it arrived.",
    image: "/assets/feature_repair.png",
    alt: "Expert Repairs",
  },
  {
    num: "(03)",
    title: "FLEXIBLE BOOKING",
    description:
      "Book by the hour, day, week, or month — on your terms. Modify or cancel at any time with zero hassle. Our seamless online platform puts you in full control of every reservation.",
    image: "/assets/feature_booking.png",
    alt: "Flexible Booking",
  },
  {
    num: "(04)",
    title: "24/7 CONCIERGE",
    description:
      "Our white-glove concierge team is available around the clock, every day of the year. Whether you need roadside assistance, a last-minute vehicle swap, or a bespoke travel arrangement — we&apos;ve got you covered.",
    image: "/assets/feature_support.png",
    alt: "24/7 Concierge Support",
  },
];

export default function FeaturesShowcase() {
  return (
    <section className="bg-[oklch(0.09_0.008_260)] text-white overflow-hidden">
      <PinRotateSections>
        {/* ── Intro ── */}
        <PinRotateIntro>
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-6 opacity-80">
            Our Offerings
          </p>
          <h2 className="text-[6vw] md:text-[4.5vw] font-bold font-display leading-[1.1] tracking-tight text-white">
            Everything You Need.{" "}
            <span className="font-light text-primary flex items-center justify-center gap-3 mt-2">
              All In One Place. <CarSvg />
            </span>
          </h2>
          <p className="mt-6 max-w-[680px] text-base md:text-lg leading-relaxed text-white/60">
            From sourcing the perfect vehicle to keeping it in pristine
            condition — we&apos;ve built a platform that redefines the luxury
            rental experience.
          </p>
        </PinRotateIntro>

        {/* ── Feature Sections ── */}
        <div className="flex flex-col gap-8 md:gap-16 py-10 px-4 md:px-10">
          {features.map((feature, index) => {
            const bgClasses = [
              "bg-gradient-to-br from-[#17181f] to-[#0a0a0d]",
              "bg-gradient-to-br from-[#1d1613] to-[#0b0807]",
              "bg-gradient-to-br from-[#13161c] to-[#07090b]",
              "bg-gradient-to-br from-[#1a171f] to-[#0a080c]",
            ];
            const bgClass = bgClasses[index % bgClasses.length];

            return (
              <PinRotateSection 
                key={index} 
                index={index}
                className={`${bgClass} rounded-[2.5rem] md:rounded-[3.5rem] min-h-[85vh] shadow-[0_-20px_50px_rgba(0,0,0,0.5)] border border-white/5 mx-auto w-full origin-top`}
              >
                {/* Number */}
                <span className="pin-num text-[14vw] md:text-[9vw] font-bold text-white/5 leading-none select-none flex-shrink-0">
                  {feature.num}
                </span>

                {/* Content */}
                <div className="pin-content flex flex-col items-start w-full md:w-[58%] gap-6">
                  <h3 className="text-[7vw] md:text-[3.5vw] font-bold tracking-tight font-display text-white leading-[1.05]">
                    {feature.title}
                  </h3>

                  <div className="relative w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10">
                    <Image
                      src={feature.image}
                      alt={feature.alt}
                      width={1200}
                      height={675}
                      className="w-full object-cover aspect-video"
                    />
                    {/* Gradient overlay on image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>

                  <p className="text-sm md:text-base leading-relaxed text-white/60 max-w-[85%]">
                    {feature.description}
                  </p>

                  {/* Accent line */}
                  <div className="flex items-center gap-3">
                    <span className="block h-px w-10 bg-primary" />
                    <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary">
                      Feature {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </PinRotateSection>
            );
          })}
        </div>

        {/* ── Outro ── */}
        <PinRotateOutro>
          <h2 className="text-[5vw] md:text-[3.8vw] font-bold font-display leading-[1.1] tracking-tight text-white">
            Ready to Drive{" "}
            <span className="text-primary font-light flex items-center justify-center gap-3 mt-2">
              Extraordinary? <WrenchSvg />
            </span>
          </h2>
          <p className="mt-6 max-w-[600px] text-base md:text-lg leading-relaxed text-white/60">
            Join thousands of satisfied clients who trust us for premium
            vehicles and unmatched service — every single time.
          </p>
          <button className="mt-10 px-8 py-4 bg-primary hover:bg-[oklch(0.58_0.22_42)] text-white font-bold tracking-wide rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_oklch(0.637_0.215_42/0.4)]">
            Book Your Vehicle Now
          </button>
        </PinRotateOutro>
      </PinRotateSections>
    </section>
  );
}
