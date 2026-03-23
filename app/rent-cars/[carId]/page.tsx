import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CarDetailContent from "@/components/rent-cars/CarDetailContent";

export const metadata: Metadata = {
  title: "Car Details — GariRentNRepair",
  description: "View full details, specs, and pricing for this rental car.",
};

interface Props {
  params: Promise<{ carId: string }>;
}

export default async function CarDetailPage({ params }: Props) {
  const { carId } = await params;

  return (
    <main className="flex flex-col min-h-screen bg-background w-full overflow-hidden">
      <Navbar />
      <div className="pt-20">
        <CarDetailContent carId={carId} />
      </div>
      <Footer />
    </main>
  );
}
