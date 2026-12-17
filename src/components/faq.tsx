"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What areas around Ambur does SR Builders serve?",
    a: "We execute turnkey residential and commercial construction across Ambur, Vaniyambadi, Pernambut, Gudiyatham, Oomerabad, and nearby Vellore & Tirupathur districts.",
  },
  {
    q: "Are architectural plans and 3D elevations included in the packages?",
    a: "Yes. All our turnkey packages (Silver, Gold, Diamond, and Platinum) include 2D Vastu-compliant floor plans, structural engineering drawings, and 3D exterior elevations.",
  },
  {
    q: "What is the difference between Turnkey Lump-Sum and Cost-Plus?",
    a: "In a Lump-Sum Turnkey contract, the per-sq.ft rate is locked upfront. In our Cost-Plus model, you pay the exact actual cost of materials and labor with open bills plus a transparent management fee.",
  },
  {
    q: "How do I track construction progress if I am working away from Ambur?",
    a: "Our site civil engineer shares stage-wise photos, videos, and quality checklists directly on WhatsApp so you can monitor every milestone remotely.",
  },
  {
    q: "What warranty does SR Builders provide?",
    a: "We provide a 10-year structural warranty covering RCC framework and foundation integrity, along with a post-handover maintenance support period.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 lg:py-24 bg-slatebg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            Got Questions?
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-navy">
            Frequently Asked Questions
          </h2>
        </div>

        <Accordion type="single" collapsible className="mt-10 space-y-3">
          {faqs.map((item, idx) => (
            <AccordionItem
              key={item.q}
              value={`faq-${idx}`}
              className="rounded-xl border border-slate-200 bg-white px-6"
            >
              <AccordionTrigger className="text-left text-sm sm:text-base font-bold text-navy hover:text-brand hover:no-underline py-4">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-slate-600 leading-relaxed pb-4">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
