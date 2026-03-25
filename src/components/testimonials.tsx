import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    name: "Ravi Kumar",
    location: "Chennai",
    text: "The team transformed our living room tiles in just 3 days. The laser alignment is perfect. Highly recommended for any interior work!",
  },
  {
    name: "Meena Selvam",
    location: "Tirupathur",
    text: "Excellent service! They even helped us choose the right tile designs that match our furniture. Very professional and polite crew.",
  },
  {
    name: "Suresh Babu",
    location: "Chennai",
    text: "I hired hive haven for our entire commercial complex tiling. Their speed and quality of work are unmatched in Tirupathur district.",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 lg:py-32 bg-maroon text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="text-center space-y-4 mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-headline font-bold text-offwhite">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, idx) => (
            <div 
              key={idx} 
              className={cn(
                "bg-white p-8 md:p-10 lg:p-12 relative shadow-2xl rounded-sm",
                idx === 2 && "md:col-span-2 lg:col-span-1 md:max-w-md md:mx-auto lg:max-w-none"
              )}
            >
              <div className="flex gap-1 mb-4 md:mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 md:h-5 md:w-5 fill-orange text-orange" />
                ))}
              </div>
              <blockquote className="text-maroon text-base md:text-lg italic leading-relaxed mb-6 md:mb-8">
                "{t.text}"
              </blockquote>
              <div className="border-t border-maroon/10 pt-4 md:pt-6">
                <p className="font-bold text-maroon">{t.name}</p>
                <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-widest font-medium">
                  {t.location}, TAMIL NADU
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
