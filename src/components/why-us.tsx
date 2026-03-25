import { CheckCircle2, ShieldCheck, Clock, Award, Users, Search } from "lucide-react";

const reasons = [
  {
    icon: <Award className="h-6 w-6" />,
    title: "Unmatched Quality",
    description: "Every tile is placed with artistic care and technical precision using the best materials.",
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: "Best Prices",
    description: "We provide premium interior solutions at the most competitive low costs in the district.",
  },
  {
    icon: <Search className="h-6 w-6" />,
    title: "Free Site Visit",
    description: "Initial consultation and measurements at no cost to you — no commitment needed.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: "Clean Execution",
    description: "Minimal disturbance and thorough cleaning after work is completed.",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Local Experts",
    description: "Deeply rooted in Chennai, Tirupathur & Vellore with over 5 years of local trust.",
  },
  {
    icon: <CheckCircle2 className="h-6 w-6" />,
    title: "50+ Happy Families",
    description: "A growing legacy of satisfied homeowners who value quality and affordability.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="py-20 lg:py-32 bg-offwhite">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex flex-col items-center text-center space-y-4 mb-12 lg:mb-16">
          <span className="text-orange font-bold text-xs md:text-sm tracking-widest uppercase">
            Why hive haven
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-headline font-bold text-maroon max-w-2xl">
            Built on Trust, Finished with Pride
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-12 gap-y-12 lg:gap-y-16">
          {reasons.map((reason) => (
            <div key={reason.title} className="flex gap-4 md:gap-6">
              <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-white rounded-lg shadow-sm border border-orange/10 flex items-center justify-center text-orange">
                {reason.icon}
              </div>
              <div className="space-y-1 md:space-y-2">
                <h3 className="text-lg md:text-xl font-bold text-maroon">{reason.title}</h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
