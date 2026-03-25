
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ravi Kumar",
    location: "Ambur",
    text: "The team transformed our living room tiles in just 3 days. The laser alignment is perfect. Highly recommended for any interior work!",
  },
  {
    name: "Meena Selvam",
    location: "Tirupathur",
    text: "Excellent service! They even helped us choose the right tile designs that match our furniture. Very professional and polite crew.",
  },
  {
    name: "Suresh Babu",
    location: "Ambur",
    text: "I hired Hive Haven for our entire commercial complex tiling. Their speed and quality of work are unmatched in Tirupathur district.",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 lg:py-32 bg-maroon text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl lg:text-6xl font-headline font-bold text-offwhite">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white p-10 lg:p-12 relative shadow-2xl">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-orange text-orange" />
                ))}
              </div>
              <blockquote className="text-maroon text-lg italic leading-relaxed mb-8">
                "{t.text}"
              </blockquote>
              <div className="border-t border-maroon/10 pt-6">
                <p className="font-bold text-maroon">{t.name}</p>
                <p className="text-sm text-muted-foreground uppercase tracking-widest font-medium">
                  {t.location}, Tamil Nadu
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
