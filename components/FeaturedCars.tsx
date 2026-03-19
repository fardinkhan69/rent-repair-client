import Image from "next/image";
import { Star, ChevronRight, Gauge, Users, Zap } from "lucide-react";

export default function FeaturedCars() {
  const cars = [
    {
      id: 1,
      name: "Ferrari Roma",
      type: "Exotic Sports Car",
      price: "$1,200/day",
      image: "/assets/exotic_car_front_1773917764246.png",
      rating: 4.9,
      specs: {
        power: "612 hp",
        seats: 2,
        acceleration: "3.4s",
      },
    },
    {
      id: 2,
      name: "Range Rover SV",
      type: "Premium Luxury SUV",
      price: "$850/day",
      image: "/assets/premium_suv_city_1773917781949.png",
      rating: 4.8,
      specs: {
        power: "523 hp",
        seats: 5,
        acceleration: "4.4s",
      },
    },
    {
      id: 3,
      name: "Porsche 911 GT3",
      type: "Track-focused Coupe",
      price: "$1,500/day",
      image: "/assets/luxury_sports_car_hero_1773917745808.png",
      rating: 5.0,
      specs: {
        power: "502 hp",
        seats: 2,
        acceleration: "3.2s",
      },
    },
  ];

  return (
    <section id="fleet" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest text-zinc-400 uppercase mb-3">Our Premier Fleet</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Uncompromising luxury. <br />
              <span className="text-zinc-500">Unforgettable journeys.</span>
            </h3>
          </div>
          <button className="flex items-center gap-2 text-white hover:text-zinc-300 font-medium transition-colors border-b border-transparent hover:border-zinc-300 pb-1 w-fit">
            View full fleet <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car) => (
            <div
              key={car.id}
              className="group bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-zinc-700 transition-all duration-300 relative hover:-translate-y-1"
            >
              {/* Image Container */}
              <div className="relative h-[250px] w-full bg-zinc-800 overflow-hidden">
                <Image
                  src={car.image}
                  alt={car.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/10">
                  <Star size={14} className="text-yellow-500 fill-yellow-500" />
                  <span className="text-sm font-medium text-white">{car.rating}</span>
                </div>
              </div>

              {/* Content Container */}
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-1 group-hover:text-zinc-200 transition-colors">
                      {car.name}
                    </h4>
                    <p className="text-sm text-zinc-400">{car.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-white">{car.price}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-8 pt-6 border-t border-zinc-800">
                  <div className="flex justify-center items-center flex-col gap-2">
                    <Gauge size={20} className="text-zinc-500" />
                    <span className="text-xs font-medium text-zinc-300">{car.specs.power}</span>
                  </div>
                  <div className="flex justify-center items-center flex-col gap-2">
                    <Users size={20} className="text-zinc-500" />
                    <span className="text-xs font-medium text-zinc-300">{car.specs.seats} Seats</span>
                  </div>
                  <div className="flex justify-center items-center flex-col gap-2">
                    <Zap size={20} className="text-zinc-500" />
                    <span className="text-xs font-medium text-zinc-300">{car.specs.acceleration}</span>
                  </div>
                </div>

                <button className="w-full py-4 rounded-xl bg-white text-black font-semibold hover:bg-zinc-200 transition-colors">
                  Reserve Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
