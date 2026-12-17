"use client";

import * as React from "react";
import Link from "next/link";
import { Check, MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { getWhatsAppUrl } from "@/lib/contact";

export interface PackageTier {
  id: string;
  name: string;
  price: number;
  badge?: string;
  subtitle: string;
  featured?: boolean;
  specs: {
    category: string;
    detail: string;
  }[];
}

export const PACKAGE_TIERS: PackageTier[] = [
  {
    id: "silver",
    name: "Silver",
    price: 1848,
    subtitle: "Essential turnkey package for smart budget & rental homes.",
    specs: [
      {
        category: "Design & Planning",
        detail: "2D Floor Plans, Structural Drawings & Basic 3D Elevation",
      },
      {
        category: "Structure & Steel",
        detail: "Fe-550 TMT Steel, 43/53 Grade Cement, Solid Concrete Blocks, 10 ft Ceiling",
      },
      {
        category: "Flooring & Tiles",
        detail: "Standard Vitrified Tiles (up to ₹55/sq.ft) & Anti-skid Bathroom Tiles",
      },
      {
        category: "Doors & Windows",
        detail: "Main Teak Frame with Flush Shutter & 2-Track UPVC Windows",
      },
      {
        category: "Electrical & Plumbing",
        detail: "FRLS Concealed Wiring, Modular Switches & CPVC/UPVC Plumbing",
      },
    ],
  },
  {
    id: "gold",
    name: "Gold",
    price: 1998,
    badge: "Best Selling",
    subtitle: "Balanced quality & trusted brands for modern Ambur families.",
    specs: [
      {
        category: "Design & Planning",
        detail: "Vastu 2D Plans, Structural, MEP Drawings & Custom 3D Elevation",
      },
      {
        category: "Structure & Steel",
        detail: "JSW / Tata Equivalent TMT, UltraTech/ACC Cement, 18-inch Plinth",
      },
      {
        category: "Flooring & Tiles",
        detail: "Branded Vitrified Tiles (up to ₹80/sq.ft) & Granite Kitchen Counter",
      },
      {
        category: "Doors & Windows",
        detail: "Polished Teak Main Door, Laminated Flush Doors & 3-Track UPVC + Mesh",
      },
      {
        category: "Electrical & Plumbing",
        detail: "Finolex/Anchor FRLS, Legrand/Schneider Switches & Jaquar/Hindware",
      },
    ],
  },
  {
    id: "diamond",
    name: "Diamond",
    price: 2148,
    badge: "Most Popular",
    featured: true,
    subtitle: "Elevated finishes, premium fixtures & superior architectural detailing.",
    specs: [
      {
        category: "Design & Planning",
        detail: "Comprehensive Architecture, Multiple 3D Revisions & Interior Layout",
      },
      {
        category: "Structure & Steel",
        detail: "Tata Tiscon / JSW Neo TMT, UltraTech Cement & Waterproofing Coat",
      },
      {
        category: "Flooring & Tiles",
        detail: "Large-Format Vitrified / Granite Flooring (up to ₹120/sq.ft)",
      },
      {
        category: "Doors & Windows",
        detail: "Burma/Ghana Teak Main Door, Veneer Internal Doors & Premium UPVC",
      },
      {
        category: "Electrical & Plumbing",
        detail: "AC/Geyser Heavy Circuits, Concealed Cisterns & Jaquar/Kohler Fittings",
      },
    ],
  },
  {
    id: "platinum",
    name: "Platinum",
    price: 2298,
    badge: "Luxury Villas",
    subtitle: "Bespoke luxury specifications for signature villas & custom homes.",
    specs: [
      {
        category: "Design & Planning",
        detail: "Bespoke Architecture, VR/3D Walkthroughs & Landscape Coordination",
      },
      {
        category: "Structure & Steel",
        detail: "Seismic-Grade TMT, M25 Concrete Mix & Full Terrace Heat-Proofing",
      },
      {
        category: "Flooring & Tiles",
        detail: "Italian-Look Slabs / Natural Marble (up to ₹180/sq.ft) & Designer Dado",
      },
      {
        category: "Doors & Windows",
        detail: "Heavy Burma Teak Entrance, Sound-Insulated Glazing & Smart Lock Ready",
      },
      {
        category: "Electrical & Plumbing",
        detail: "Home Automation Hooks, Solar Provision & Kohler / Grohe Luxury Line",
      },
    ],
  },
];

export function Packages() {
  return (
    <section id="packages" className="py-20 lg:py-24 bg-slatebg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            Transparent Pricing
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-navy">
            Turnkey Home Construction Packages
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            All packages include architectural design, structural engineering,
            GST, and dedicated site supervision—or opt for our{" "}
            <strong className="text-navy">Cost-Plus Model</strong> with 100%
            open billing.
          </p>
        </div>

        {/* Package Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {PACKAGE_TIERS.map((pkg) => (
            <div
              key={pkg.id}
              className={cn(
                "rounded-2xl bg-white border flex flex-col justify-between transition-all duration-300",
                pkg.featured
                  ? "border-brand shadow-xl ring-1 ring-brand/30 relative"
                  : "border-slate-200 shadow-sm hover:shadow-md"
              )}
            >
              <div className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-extrabold text-navy">
                    {pkg.name}
                  </h3>
                  {pkg.badge && (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full",
                        pkg.featured
                          ? "bg-brand text-white"
                          : "bg-brand-light text-brand"
                      )}
                    >
                      {pkg.featured && <Sparkles className="h-3 w-3" />}
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-navy">
                    ₹{pkg.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    / sq. ft. (Incl. GST)
                  </span>
                </div>

                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed min-h-[42px]">
                  {pkg.subtitle}
                </p>

                {/* Accordion Specifications */}
                <Accordion type="single" collapsible className="mt-5">
                  {pkg.specs.map((spec, idx) => (
                    <AccordionItem
                      key={spec.category}
                      value={`${pkg.id}-${idx}`}
                      className="border-slate-100"
                    >
                      <AccordionTrigger className="py-3 text-xs font-bold text-navy hover:text-brand hover:no-underline text-left">
                        {spec.category}
                      </AccordionTrigger>
                      <AccordionContent className="text-xs text-slate-600 leading-relaxed pb-3">
                        {spec.detail}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              <div className="p-6 pt-0">
                <Button
                  asChild
                  className={cn(
                    "w-full font-bold rounded-xl py-5",
                    pkg.featured
                      ? "bg-brand hover:bg-brand-hover text-white"
                      : "bg-navy hover:bg-navy-light text-white"
                  )}
                >
                  <Link
                    href={getWhatsAppUrl(
                      `Hello SR Builders Ambur, I'd like the detailed BOQ for the ${pkg.name} Package (₹${pkg.price}/sq.ft).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Choose {pkg.name}</span>
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Contract Model Comparison Strip */}
        <div className="mt-10 rounded-2xl bg-navy text-white p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              Flexible Engagement Models
            </span>
            <h3 className="text-xl sm:text-2xl font-bold">
              Fixed Lump-Sum Turnkey OR Transparent Cost-Plus Contract
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Prefer paying actual supplier &amp; labor bills directly? Our{" "}
              <strong className="text-white">Cost-Plus Model</strong> gives you
              100% open-book weekly tracking with a fixed management fee—helping
              homeowners save up to 10% while keeping full control over upgrades.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0 w-full lg:w-auto">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-200 bg-white/10 px-4 py-2.5 rounded-lg">
              <Check className="h-4 w-4 text-brand" />
              <span>Weekly Financial Reports</span>
            </div>
            <Button
              asChild
              className="bg-brand hover:bg-brand-hover text-white font-bold px-6 py-5 rounded-xl"
            >
              <Link
                href={getWhatsAppUrl(
                  "Hello SR Builders Ambur, please explain your Cost-Plus vs Lump-Sum construction models."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask About Cost-Plus
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
