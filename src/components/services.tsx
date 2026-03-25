import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const services = [
  {
    title: "Floor Tile Fitting",
    description: "Flawless installation for living rooms, bedrooms, and halls with laser-level precision.",
    image: "https://picsum.photos/seed/floor-tiles/800/600"
  },
  {
    title: "Wall Tile Fitting",
    description: "Decorative and functional wall cladding that elevates the aesthetics of any room.",
    image: "https://picsum.photos/seed/wall-tiles/800/600"
  },
  {
    title: "Bathroom Tiling",
    description: "Waterproof, non-slip solutions for modern bathrooms and utility areas.",
    image: "https://picsum.photos/seed/bathroom-tiles/800/600"
  },
  {
    title: "Outdoor & Parking Tiles",
    description: "Heavy-duty tiling designed to withstand weather and vehicle pressure.",
    image: "/Outdoor & Parking Tiles.jpg"
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-offwhite">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="space-y-4 mb-12 lg:mb-16 text-center md:text-left">
          <span className="text-orange font-bold text-xs md:text-sm tracking-widest uppercase">
            What We Do
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-headline font-bold text-maroon">
            Tile Fitting, Done Right
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className={cn(
                "group relative bg-white border-t-4 border-orange shadow-sm transition-all duration-300 overflow-hidden",
                "hover:bg-maroon hover:shadow-2xl"
              )}
            >
              {/* Image Container */}
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-8 space-y-4">
                <h3 className="text-xl md:text-2xl font-headline font-bold text-maroon group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground group-hover:text-white/70 transition-colors leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-8 flex justify-end">
                  <div className="w-10 h-10 rounded-full border border-orange flex items-center justify-center text-orange group-hover:bg-orange group-hover:text-white transition-all">
                    <ArrowRight className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
