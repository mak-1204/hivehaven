import { CheckCircle2, ShieldCheck, Clock, Award, Users, Search } from "lucide-react";

const reasons = [
  {
    icon: <Award className="h-6 w-6" />,
    title: "Quality Workmanship",
    description: "Every tile is placed with artistic care and technical precision.",
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: "On-Time Delivery",
    description: "We value your time and stick to our project timelines strictly.",
  },
  {
    icon: <Search className="h-6 w-6" />,
    title: "Free Site Visit",
    description: "Initial consultation and measurements at no cost to you.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: "Clean Execution",
    description: "Minimal disturbance and thorough cleaning after work.",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Local Experts",
    description: "Deeply rooted in Ambur, Chennai & Katpadi for over a decade.",
  },
  {
    icon: <CheckCircle2 className="h-6 w-6" />,
    title: "500+ Happy Families",
    description: "A legacy of trust and satisfied homeowners in the region.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="py-24 lg:py-32 bg-offwhite">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-orange font-bold text-sm tracking-widest uppercase">
            Why hive haven
          </span>
          <h2 className="text-4xl lg:text-6xl font-headline font-bold text-maroon max-w-2xl">
            Built on Trust, Finished with Pride
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {reasons.map((reason) => (
            <div key={reason.title} className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-white rounded-lg shadow-sm border border-orange/10 flex items-center justify-center text-orange">
                {reason.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-maroon">{reason.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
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
