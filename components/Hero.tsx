"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, ShieldCheck, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/luxury_sports_car_hero_1773917745808.png"
          alt="Luxury sports car"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Gradient overlays for readability */}
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/40 to-black/90" />
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/30 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12 pt-32 pb-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6"
          >
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-zinc-200">New premium models available</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]"
          >
            Experience the thrill of <span className="text-transparent bg-clip-text bg-linear-to-r from-zinc-200 to-zinc-500">true luxury</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-300 mb-10 max-w-xl leading-relaxed"
          >
            Rent the world&apos;s most exclusive vehicles. Exceptional service, pristine condition, and an unforgettable driving experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-zinc-200 transition-colors">
              Explore Fleet <ChevronRight size={20} />
            </button>
            <button className="flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-white/20 transition-colors">
              View Services
            </button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 flex flex-wrap gap-8 items-center"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-zinc-400" size={24} />
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-white">Fully Insured</span>
                <span className="text-xs text-zinc-400">Comprehensive coverage</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="text-zinc-400" size={24} />
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-white">Global Access</span>
                <span className="text-xs text-zinc-400">50+ Locations worldwide</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative gradient blur at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-black to-transparent z-10" />
    </section>
  );
}
