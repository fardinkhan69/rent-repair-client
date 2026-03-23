import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedCars from "@/components/FeaturedCars";
import WhyChooseUs from "@/components/WhyChooseUs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-background w-full overflow-hidden">
      <Navbar />
      <Hero />
      <FeaturedCars />
      <WhyChooseUs />
      <Footer />
    </main>
  );
}
