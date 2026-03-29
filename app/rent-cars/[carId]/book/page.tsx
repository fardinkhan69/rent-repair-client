import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CarBookingForm from "@/components/rent-cars/CarBookingForm";

export const metadata: Metadata = {
  title: "Book Car — GariRentNRepair",
  description: "Fill in your rental details and submit a booking request.",
};

interface Props {
  params: Promise<{ carId: string }>;
}

export default async function BookCarPage({ params }: Props) {
  const { carId } = await params;

  return (
    <main className="flex flex-col min-h-screen bg-background w-full overflow-hidden">
      <Navbar />
      <div className="pt-20">
        <CarBookingForm carId={carId} />
      </div>
      <Footer />
    </main>
  );
}
