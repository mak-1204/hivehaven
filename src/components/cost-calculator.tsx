"use client";

import * as React from "react";
import Link from "next/link";
import { Calculator, MessageCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PACKAGE_TIERS } from "@/components/packages";
import { getWhatsAppUrl } from "@/lib/contact";
import { cn } from "@/lib/utils";

const FLOOR_OPTIONS = [
  { label: "Ground Floor (G)", multiplier: 1 },
  { label: "Duplex (G + 1)", multiplier: 2 },
  { label: "Triplex / Rental (G + 2)", multiplier: 3 },
  { label: "Multi-Unit (G + 3)", multiplier: 4 },
];

const LOCATIONS = [
  "Ambur",
  "Vellore",
  "Pernambut",
  "Vaniyambadi",
  "Tirupathur",
];

export function CostCalculator() {
  const [plotArea, setPlotArea] = React.useState<number>(1200);
  const [floors, setFloors] = React.useState<number>(2);
  const [selectedPkgId, setSelectedPkgId] = React.useState<string>("gold");
  const [location, setLocation] = React.useState<string>("Ambur");

  const selectedPkg =
    PACKAGE_TIERS.find((p) => p.id === selectedPkgId) || PACKAGE_TIERS[1];

  // Typical built-up area ~85% of plot area per floor for setbacks, or user enters built-up directly
  const totalBuiltUpSqFt = Math.max(400, plotArea) * floors;
  const estimatedCost = totalBuiltUpSqFt * selectedPkg.price;

  const formatCroreOrLakh = (amount: number) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2)} Cr`;
    }
    return `₹${(amount / 100000).toFixed(2)} Lakhs`;
  };

  const whatsappEstimateMsg = `Hello SR Builders! I used your Cost Calculator:\n• Location: ${location}\n• Built-up per floor: ${plotArea} sq.ft\n• Floors: G+${floors - 1}\n• Total Area: ${totalBuiltUpSqFt.toLocaleString("en-IN")} sq.ft\n• Package: ${selectedPkg.name} (₹${selectedPkg.price}/sq.ft)\n• Estimated Budget: ${formatCroreOrLakh(estimatedCost)}\n\nPlease share a detailed quote and site visit slot in ${location}.`;

  return (
    <section id="calculator" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
                Instant Budget Planner
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-navy">
                Home Construction Cost Estimator
              </h2>
              <p className="mt-2 text-slate-600 text-base">
                Get an instant ballpark estimate for your Ambur home in 10
                seconds.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slatebg p-6 sm:p-8 space-y-6">
              {/* Built-up Area per Floor */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="area-range"
                    className="text-sm font-bold text-navy"
                  >
                    Built-up Area per Floor (sq. ft.)
                  </label>
                  <span className="text-lg font-extrabold text-brand">
                    {plotArea.toLocaleString("en-IN")} sq. ft.
                  </span>
                </div>
                <input
                  id="area-range"
                  type="range"
                  min={500}
                  max={4000}
                  step={50}
                  value={plotArea}
                  onChange={(e) => setPlotArea(Number(e.target.value))}
                  className="w-full accent-brand cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1.5">
                  <span>500 sq.ft</span>
                  <span>2,000 sq.ft</span>
                  <span>4,000 sq.ft</span>
                </div>
              </div>

              {/* Number of Floors */}
              <div>
                <span className="block text-sm font-bold text-navy mb-2.5">
                  Number of Floors
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {FLOOR_OPTIONS.map((opt) => (
                    <button
                      key={opt.multiplier}
                      type="button"
                      onClick={() => setFloors(opt.multiplier)}
                      className={cn(
                        "px-3 py-2.5 rounded-xl text-xs font-bold border transition-all text-center",
                        floors === opt.multiplier
                          ? "bg-navy text-white border-navy shadow-sm"
                          : "bg-white text-slate-700 border-slate-200 hover:border-brand"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location Selection */}
              <div>
                <span className="block text-sm font-bold text-navy mb-2.5">
                  Plot Location
                </span>
                <div className="flex flex-wrap gap-2">
                  {LOCATIONS.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setLocation(loc)}
                      className={cn(
                        "px-3.5 py-2 rounded-lg text-xs font-bold border transition-all",
                        location === loc
                          ? "bg-navy text-white border-navy shadow-sm"
                          : "bg-white text-slate-700 border-slate-200 hover:border-brand"
                      )}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>

              {/* Package Selection */}
              <div>
                <span className="block text-sm font-bold text-navy mb-2.5">
                  Select Construction Package
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {PACKAGE_TIERS.map((pkg) => (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPkgId(pkg.id)}
                      className={cn(
                        "p-3 rounded-xl border text-left transition-all",
                        selectedPkgId === pkg.id
                          ? "bg-brand-light border-brand ring-1 ring-brand"
                          : "bg-white border-slate-200 hover:border-brand/50"
                      )}
                    >
                      <div className="text-xs font-extrabold text-navy">
                        {pkg.name}
                      </div>
                      <div className="text-[11px] font-semibold text-brand mt-0.5">
                        ₹{pkg.price}/sq.ft
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-navy text-white p-7 sm:p-9 shadow-2xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-brand/20 text-brand flex items-center justify-center">
                  <Calculator className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-brand">
                    Estimated Turnkey Cost
                  </p>
                  <p className="text-xs text-slate-300">
                    Inclusive of Design, Materials &amp; GST
                  </p>
                </div>
              </div>

              <div className="py-5 border-y border-white/10">
                <div className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                  {formatCroreOrLakh(estimatedCost)}
                </div>
                <p className="text-sm text-slate-300 mt-2">
                  Exact Estimate:{" "}
                  <span className="font-bold text-white">
                    ₹{estimatedCost.toLocaleString("en-IN")}
                  </span>
                </p>
              </div>

              <div className="space-y-2.5 text-sm text-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Total Built-Up Area</span>
                  <span className="font-bold">
                    {totalBuiltUpSqFt.toLocaleString("en-IN")} sq. ft.
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Selected Tier</span>
                  <span className="font-bold text-brand">
                    {selectedPkg.name} (₹{selectedPkg.price}/sq.ft)
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Location</span>
                  <span className="font-bold">{location}</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-brand hover:bg-brand-hover text-white font-bold py-6 rounded-xl text-base"
                >
                  <Link
                    href={getWhatsAppUrl(whatsappEstimateMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>Send Estimate on WhatsApp</span>
                  </Link>
                </Button>
                <div className="flex items-center justify-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand" />
                  <span>Free 2D Floor Plan Discussion with Founder</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
