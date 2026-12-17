"use client";

import {
  BadgeIndianRupee,
  Clock,
  Eye,
  HardHat,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const reasons = [
  {
    icon: BadgeIndianRupee,
    title: "Zero Hidden Costs",
    description:
      "Detailed Bill of Quantities (BOQ) locked before work starts. Every brand, grade, and square-foot rate is documented upfront.",
  },
  {
    icon: Eye,
    title: "100% Site Transparency",
    description:
      "Stage-wise photo & video updates on WhatsApp, open-book material bills on Cost-Plus, and full quality traceability.",
  },
  {
    icon: HardHat,
    title: "Dedicated Site Engineer",
    description:
      "Every Ambur project is supervised by a qualified civil engineer—not left to unmonitored sub-contractors.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery Guarantee",
    description:
      "Structured milestone scheduling ensures your home is delivered on the promised handover date.",
  },
  {
    icon: Sparkles,
    title: "400+ Quality Checkpoints",
    description:
      "From foundation curing and steel binding to waterproofing and laser-leveled tiling, we verify every detail.",
  },
  {
    icon: ShieldCheck,
    title: "10-Year Structural Warranty",
    description:
      "Built with seismic-resistant Fe-550 TMT steel and 53-grade cement, backed by a 10-year structural warranty.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="py-20 lg:py-24 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            The SR Builders Advantage
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
            Why Families Across Our Region Trust Us
          </h2>
          <p className="mt-3 text-slate-300 text-base sm:text-lg">
            Serving Ambur, Vellore, Pernambut, Vaniyambadi &amp; Tirupathur with
            engineered precision and honest accountability.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-navy-light/50 border border-white/10 p-7 hover:border-brand/60 transition-colors"
              >
                <div className="h-11 w-11 rounded-xl bg-brand/15 text-brand flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
