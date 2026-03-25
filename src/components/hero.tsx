"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const carouselData = [
  {
    src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600&q=80",
    label: "Floor Tile Fitting"
  },
  {
    src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1600&q=80",
    label: "Floor Tile Fitting"
  },
  {
    src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1600&q=80",
    label: "Bathroom Tiling"
  },
  {
    src: "https://images.unsplash.com/photo-1600566752447-f4c9a8116b3b?w=1600&q=80",
    label: "Wall Tile Fitting"
  },
  {
    src: "https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=1600&q=80",
    label: "Wall Tile Fitting"
  },
  {
    src: "https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?w=1600&q=80",
    label: "Bathroom Tiling"
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80",
    label: "Outdoor & Parking Tiles"
  },
  {
    src: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=1600&q=80",
    label: "Outdoor & Parking Tiles"
  }
];

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Preload images
    carouselData.forEach((item) => {
      const img = new window.Image();
      img.src = item.src;
    });

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselData.length);
    }, 4000);
    
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { label: "50+ Projects Completed" },
    { label: "5+ Years Experience" },
    { label: "Chennai, Tirupathur Dis & Vellore Dis" },
    { label: "Free Site Visit" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex flex-col bg-maroon text-white overflow-hidden">
      {/* Background Carousel */}
      <div className="absolute inset-0 z-0 bg-maroon">
        {carouselData.map((item, index) => (
          <div
            key={item.src}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000 ease-in-out",
              index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            )}
          >
            <Image
              src={item.src}
              alt={item.label}
              fill
              priority={index === 0}
              className="object-cover"
              sizes="100vw"
              loading={index === 0 ? "eager" : "lazy"}
            />
            
            {/* Dark Overlay - z-index 20 ensures it's above images but below content */}
            <div className="absolute inset-0 bg-[#1E0505]/65 z-20" />

            {/* Caption label - z-index 30 ensures it's above overlay */}
            <div 
              className="absolute bottom-[40px] left-4 md:left-[48px] z-30 bg-black/45 px-4 py-1.5 rounded-[4px] backdrop-blur-sm pointer-events-none"
            >
              <span className="font-body text-[13px] text-white uppercase tracking-[1.5px] font-medium">
                {item.label}
              </span>
            </div>
          </div>
        ))}
      </div>
      
      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 honeycomb-pattern pointer-events-none opacity-5 z-[21]" />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-8 lg:px-16 pt-32 pb-20 text-center relative z-20">
        <div className="max-w-4xl mx-auto space-y-6 lg:space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <span className="inline-block text-[10px] lg:text-sm font-bold tracking-[0.2em] text-orange uppercase">
            All over chennai , Tirupathur district , Vellore District
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-headline font-bold leading-[1.1] tracking-tight text-white">
            Better Quality. <br className="hidden lg:block" />
            <span className="text-orange">Lower Costs.</span>
          </h1>
          
          <p className="text-base md:text-lg lg:text-2xl text-white/80 max-w-2xl mx-auto font-body leading-relaxed">
            Expert tile fitting & interior construction — delivered with premium precision at prices you can afford. We build spaces worth living in.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full sm:w-auto">
            <Button
              asChild
              size="lg"
              className="bg-orange hover:bg-orange/90 text-white rounded-full px-10 h-14 text-lg shadow-xl shadow-orange/20 w-full sm:w-auto"
            >
              <Link href="#contact">Get Free Quote</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-transparent border-white/30 text-white hover:bg-white/10 rounded-full px-10 h-14 text-lg w-full sm:w-auto"
            >
              <Link href="tel:+918122994071">
                <Phone className="mr-2 h-5 w-5" />
                Call Ram: +91 81229 94071
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="bg-maroon/80 backdrop-blur-sm border-t border-white/5 py-8 lg:py-12 relative z-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={cn(
                  "flex flex-col items-center justify-center px-2",
                  index !== stats.length - 1 && "lg:border-r lg:border-orange/30"
                )}
              >
                <p className="text-[10px] md:text-xs lg:text-base font-medium text-white/90 uppercase tracking-widest text-center leading-tight">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}