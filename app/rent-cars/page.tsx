import { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RentCarsContent from "@/components/rent-cars/RentCarsContent";

export const metadata: Metadata = {
  title: "Rent a Car — GariRentNRepair",
  description:
    "Browse our full fleet of rental cars. Filter by brand, transmission, fuel type, price, and more to find the perfect vehicle for your trip.",
};

function RentCarsPageFallback() {
  return (
    <section className="py-8 lg:py-12 bg-background min-h-[60vh]">
      <div className="container mx-auto px-5 md:px-8">
        <div className="space-y-4 mb-8 animate-pulse">
          <div className="h-3 w-24 rounded-full bg-secondary/70" />
          <div className="h-10 w-56 rounded-xl bg-secondary/70" />
          <div className="h-4 w-full max-w-lg rounded-full bg-secondary/60" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-24 rounded-2xl border border-border/50 bg-card animate-pulse"
            />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-[360px] rounded-2xl border border-border/50 bg-card animate-pulse"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function RentCarsPage() {
  return (
    <main className="flex flex-col min-h-screen bg-background w-full overflow-hidden">
      <Navbar />
      <div className="pt-20">
        <Suspense fallback={<RentCarsPageFallback />}>
          <RentCarsContent />
        </Suspense>
      </div>
      <Footer />
    </main>
  );
}
