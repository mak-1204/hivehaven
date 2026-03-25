
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-bg");

  const stats = [
    { label: "50+ Projects Completed" },
    { label: "5+ Years Experience" },
    { label: "Ambur, Chennai & Katpadi" },
    { label: "Free Site Visit" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex flex-col bg-maroon text-white overflow-hidden">
      {/* Background Image */}
      {heroImage && (
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            priority
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
          />
          {/* Dark Gradient Overlay for Readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-maroon/90 via-maroon/70 to-maroon/90" />
        </div>
      )}
      
      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 honeycomb-pattern pointer-events-none opacity-10 z-[1]" />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-8 lg:px-16 pt-32 pb-20 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-6 lg:space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <span className="inline-block text-[10px] lg:text-sm font-bold tracking-[0.2em] text-orange uppercase">
            Ambur, Chennai & Katpadi, Tamil Nadu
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
      <div className="bg-maroon/80 backdrop-blur-sm border-t border-white/5 py-8 lg:py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center justify-center px-2 ${
                  index !== stats.length - 1 ? "lg:border-r lg:border-orange/30" : ""
                }`}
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
