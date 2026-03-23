"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Disable scroll while the preloader is showing
    document.body.style.overflow = "hidden";
    
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = ""; // reset to default
    }, 2400); // Display for 2.4 seconds

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-background"
        >
          {/* Animated SVG Car */}
          <div className="relative w-56 md:w-72 h-auto flex flex-col items-center justify-center mb-8">
            <svg
              viewBox="0 0 240 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full text-primary drop-shadow-[0_0_15px_rgba(232,93,38,0.4)] overflow-visible"
            >
              {/* Car Chassis and Body Silhouette */}
              <motion.path
                d="M 20 50 L 35 50 A 15 15 0 0 1 65 50 L 165 50 A 15 15 0 0 1 195 50 L 220 50 C 230 50 230 40 220 35 C 190 20 150 10 120 10 C 90 10 60 15 40 30 C 20 45 15 45 20 50 Z"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              
              {/* Back Wheel */}
              <motion.circle
                cx="50"
                cy="50"
                r="11"
                stroke="currentColor"
                strokeWidth="3.5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              />
              <motion.circle
                cx="50"
                cy="50"
                r="3"
                fill="currentColor"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4, delay: 1 }}
                style={{ transformOrigin: "50px 50px" }}
              />

              {/* Front Wheel */}
              <motion.circle
                cx="180"
                cy="50"
                r="11"
                stroke="currentColor"
                strokeWidth="3.5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              />
              <motion.circle
                cx="180"
                cy="50"
                r="3"
                fill="currentColor"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4, delay: 1.1 }}
                style={{ transformOrigin: "180px 50px" }}
              />
              
              {/* Window lines for more realism */}
              <motion.path
                d="M 70 25 L 85 17 C 100 13 115 13 130 17 L 150 25 L 80 25 Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.8, ease: "easeInOut" }}
              />

              {/* Speedy motion lines trailing the car */}
              <motion.path
                d="M 10 50 L -20 50 M 5 40 L -15 40 M 15 60 L -10 60"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0, x: 20 }}
                animate={{ pathLength: 1, opacity: [0, 1, 0], x: -20 }}
                transition={{ duration: 1, delay: 1, ease: "linear", repeat: Infinity }}
              />
            </svg>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2, ease: "easeOut" }}
            className="text-foreground text-2xl font-display font-bold flex items-center gap-1.5 tracking-wider"
          >
            GariRent<span className="text-primary">N</span>Repair
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
