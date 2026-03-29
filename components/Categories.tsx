import Image from "next/image";
import { CarFront, Car, Truck, Gem, LayoutGrid } from "lucide-react";

const categories = [
  {
    name: "Compact",
    icon: CarFront,
  },
  {
    name: "Sedan",
    icon: Car,
  },
  {
    name: "SUV",
    icon: LayoutGrid, // Placeholder for SUV/Crossover feel
  },
  {
    name: "Pickup Truck",
    icon: Truck,
  },
  {
    name: "Luxury",
    icon: Gem, // Placeholder for Luxury
  },
];

export default function Categories() {
  return (
    <section className="w-full py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
          Categories
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
          Explore our range of compact cars, luxury sedans, rugged SUVs, & reliable trucks
          to find your ideal vehicle today.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          {categories.map((category) => (
            <div
              key={category.name}
              className="group relative flex flex-col items-center justify-center bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border border-border/50 hover:border-primary/50 rounded-[2rem] p-6 w-[160px] md:w-[200px] cursor-pointer"
            >
              {/* Image Placeholder Area - Replace the Icon with Next.js Image when assets are added */}
              <div className="w-24 h-24 mb-6 flex items-center justify-center text-muted-foreground group-hover:text-primary transition-colors duration-300">
                <category.icon className="w-16 h-16" strokeWidth={1.5} />
                {/* Example of how the real image would be placed: */}
                {/* <Image src="/assets/cars/compact.png" alt={category.name} fill className="object-contain" /> */}
              </div>
              <span className="font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                {category.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
