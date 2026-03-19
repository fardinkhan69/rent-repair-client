import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedCars from "@/components/FeaturedCars";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-black w-full overflow-hidden">
      <Navbar />
      <Hero />
      <FeaturedCars />
      <Footer />
    </main>
  );
}
