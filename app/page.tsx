import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoMarquee from "@/components/LogoMarquee";
import Categories from "@/components/Categories";
import FeaturedCars from "@/components/FeaturedCars";
import WhyChooseUs from "@/components/WhyChooseUs";
import FeaturesShowcase from "@/components/FeaturesShowcase";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-background w-full overflow-hidden">
      <Navbar />
      <Hero />
      <LogoMarquee />
      <Categories />
      <FeaturedCars />
      <WhyChooseUs />
      <FeaturesShowcase />
      <Footer />
    </main>
  );
}

