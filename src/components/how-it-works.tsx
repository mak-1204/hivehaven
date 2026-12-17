"use client";

const steps = [
  {
    number: "01",
    title: "Free Consultation",
    description:
      "Share your plot dimensions, floor requirements, and budget via WhatsApp or call. Receive an approximate estimate within 24 hours.",
  },
  {
    number: "02",
    title: "Site Visit in Ambur",
    description:
      "Visit our ongoing or completed construction sites in Ambur to inspect workmanship, material brands, and finishing standards.",
  },
  {
    number: "03",
    title: "Contract & Booking",
    description:
      "Finalize your Lump-Sum Turnkey or Cost-Plus agreement with clear BOQ specifications, milestone payment schedule, and timelines.",
  },
  {
    number: "04",
    title: "Design & Vastu Planning",
    description:
      "Collaborate with our architects on Vastu-compliant 2D floor plans, structural engineering drawings, and 3D exterior elevations.",
  },
  {
    number: "05",
    title: "Stage-Wise Execution",
    description:
      "A dedicated civil engineer oversees daily site work, 400+ quality checks, and sends regular photo & video progress updates.",
  },
  {
    number: "06",
    title: "Handover & Warranty",
    description:
      "After final multi-point snag inspection, move into your completed home backed by our 10-year structural warranty.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-24 bg-slatebg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            6-Step Process
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-navy">
            How SR Builders Works
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            A predictable, stress-free journey from your empty plot in Ambur to
            key handover.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl bg-white border border-slate-200 p-7 relative hover:shadow-md transition-shadow"
            >
              <span className="text-4xl font-extrabold text-brand/20 font-headline">
                {step.number}
              </span>
              <h3 className="mt-3 text-xl font-bold text-navy">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
