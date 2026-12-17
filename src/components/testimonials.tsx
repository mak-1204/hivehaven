"use client";

import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Mohammed Imran",
    location: "MC Road, Ambur",
    project: "G+1 Duplex (2,400 sq. ft.)",
    quote:
      "SR Builders handled everything from Vastu floor planning to final handover without a single hidden charge. Seeing weekly progress on WhatsApp gave my family complete peace of mind.",
  },
  {
    name: "Karthik & Priya",
    location: "Bypass Road, Ambur",
    project: "Contemporary Villa (3,100 sq. ft.)",
    quote:
      "We chose the Diamond package and the finishing quality—especially the woodwork, waterproofing, and tiling—exceeded our expectations. Delivered right on the promised date.",
  },
  {
    name: "S. Rajendran",
    location: "Oomerabad Road, Ambur",
    project: "Independent Home (1,650 sq. ft.)",
    quote:
      "Direct communication with the Founder made all the difference. Any clarification was solved the same day, and the site engineer checked every concrete pour personally.",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            Client Stories
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-navy">
            Trusted by Families Across Ambur, Vellore &amp; Tirupathur
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-slate-200 bg-slatebg p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-brand">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-brand" />
                  ))}
                </div>
                <p className="mt-4 text-sm text-slate-700 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80">
                <p className="text-sm font-bold text-navy">{item.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {item.location} • {item.project}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
