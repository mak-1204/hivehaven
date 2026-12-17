"use client";

import Link from "next/link";
import {
  Building2,
  Compass,
  Home,
  Layers,
  PaintBucket,
  Wrench,
  ArrowUpRight,
} from "lucide-react";
import { getWhatsAppUrl } from "@/lib/contact";

const services = [
  {
    icon: Home,
    title: "Independent Houses",
    description:
      "Custom G, G+1, and G+2 family homes engineered for Ambur's climate, plot dimensions, and Vastu principles.",
    tag: "Most Popular",
  },
  {
    icon: Layers,
    title: "Duplex & Luxury Villas",
    description:
      "Spacious multi-level residences with double-height living areas, modern elevations, and premium branded finishes.",
    tag: "Custom Design",
  },
  {
    icon: Building2,
    title: "Rental & Commercial Spaces",
    description:
      "High-ROI multi-unit rental apartments and commercial complexes designed for maximum space utilization.",
    tag: "High ROI",
  },
  {
    icon: Compass,
    title: "Architecture & 3D Elevations",
    description:
      "Complete 2D floor plans, structural drawings, MEP layouts, and photorealistic 3D exterior elevations before breaking ground.",
    tag: "Included in Turnkey",
  },
  {
    icon: Wrench,
    title: "Turnkey & Cost-Plus Models",
    description:
      "Choose fixed-price turnkey packages or our transparent Cost-Plus model where you pay actual material & labor rates.",
    tag: "Flexible",
  },
  {
    icon: PaintBucket,
    title: "Interiors, Tiling & Renovation",
    description:
      "Modular kitchens, wardrobes, precision floor & wall tiling, false ceilings, and complete home remodeling.",
    tag: "End-to-End",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            Our Capabilities
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-navy">
            Complete Design + Build Services
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            One accountable partner across Ambur, Vellore, Pernambut,
            Vaniyambadi &amp; Tirupathur—from soil testing and approvals to
            structural execution and final handover.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 hover:border-brand/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="h-12 w-12 rounded-xl bg-brand-light text-brand flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-navy">
                      {service.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    href={getWhatsAppUrl(
                      `Hello SR Builders Ambur, I am interested in your ${service.title} service.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-navy group-hover:text-brand transition-colors"
                  >
                    <span>Discuss Requirement</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
