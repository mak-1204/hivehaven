"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/contact";

export function Hero() {
  const [name, setName] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [service, setService] = React.useState("Independent House Construction");

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello SR Builders Ambur! I would like a free consultation:\n• Name: ${
      name.trim() || "Not provided"
    }\n• Mobile: ${mobile.trim() || "Not provided"}\n• Service: ${service}`;
    window.open(getWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  const stats = [
    { value: "10+", label: "YEARS EXPERIENCE" },
    { value: "150+", label: "HOMES DELIVERED" },
    { value: "100%", label: "TRANSPARENT PRICING" },
    { value: "10 YRS", label: "STRUCTURAL WARRANTY" },
  ];

  return (
    <section
      id="home"
      className="relative pt-32 sm:pt-36 pb-20 lg:pt-40 lg:pb-24 min-h-[88vh] lg:min-h-[800px] flex items-center overflow-hidden bg-navy-dark text-white"
    >
      {/* Full-bleed Dusk Villa Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-villa.jpg"
          alt="Modern House Construction in Ambur by SR Builders"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Hero Copy & Stats */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/15 text-[11px] font-bold uppercase tracking-wider text-slate-100">
              <ShieldCheck className="h-3.5 w-3.5 text-brand" />
              <span>Ambur • Vellore • Pernambut • Vaniyambadi • Tirupathur</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-sm">
              Best House Construction
              <br />
              Company <span className="text-brand">in Ambur &amp; Vellore</span>
            </h1>

            <p className="text-xl sm:text-2xl font-bold text-brand">
              Build Right with SR Builders
            </p>

            <p className="text-base sm:text-lg text-slate-100/95 max-w-xl leading-relaxed">
              Delivering quality homes with transparent cost-plus &amp; turnkey
              house construction contracts, expert Vastu architecture, and
              exceptional value across Ambur, Vellore, Pernambut, Vaniyambadi
              &amp; Tirupathur.
            </p>

            {/* 3 Action Buttons */}
            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 pt-1">
              <Button
                asChild
                className="bg-brand hover:bg-brand-hover text-white font-bold px-6 py-5 rounded-md text-sm shadow-lg w-full sm:w-auto"
              >
                <Link href="#packages" className="inline-flex items-center justify-center gap-2">
                  <span>View Packages</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <div className="grid grid-cols-2 sm:flex gap-3">
                <Button
                  asChild
                  variant="outline"
                  className="bg-white/10 hover:bg-white/20 text-white border-white/25 font-semibold px-4 sm:px-6 py-5 rounded-md text-sm backdrop-blur-sm"
                >
                  <Link href="#projects" className="text-center">Our Projects</Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="bg-white/10 hover:bg-white/20 text-white border-white/25 font-semibold px-4 sm:px-6 py-5 rounded-md text-sm backdrop-blur-sm"
                >
                  <Link
                    href={getWhatsAppUrl(
                      "Hello SR Builders Ambur, I'd like to speak with the Founder & CEO (8122994071)."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2"
                  >
                    <Phone className="h-4 w-4 text-brand flex-shrink-0" />
                    <span>WhatsApp CEO</span>
                  </Link>
                </Button>
              </div>
            </div>

            {/* 4-Column Frosted Stats Bar */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 rounded-xl overflow-hidden border border-white/15 bg-navy-dark/55 backdrop-blur-md max-w-2xl">
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`px-3 sm:px-4 py-3.5 sm:py-4 text-center ${
                    idx < 2 ? "border-b sm:border-b-0 border-white/10" : ""
                  } ${
                    idx % 2 === 0 ? "border-r border-white/10" : "sm:border-r sm:last:border-r-0 border-white/10"
                  }`}
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-brand">
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-300 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Frosted Glass Quote Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md rounded-2xl bg-navy-dark/70 backdrop-blur-xl border border-white/20 p-6 sm:p-7 shadow-2xl">
              <h2 className="text-xl font-extrabold text-white">
                Get a free Quote in just 1 hour
              </h2>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Quickly know your construction cost, and plan your house
                construction in Ambur with confidence.
              </p>

              <form onSubmit={handleQuoteSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-[10px] font-bold uppercase tracking-wider text-slate-200 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full rounded-md bg-white text-navy placeholder:text-slate-400 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-mobile"
                      className="block text-[10px] font-bold uppercase tracking-wider text-slate-200 mb-1.5"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="quote-mobile"
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="10-digit mobile"
                      className="w-full rounded-md bg-white text-navy placeholder:text-slate-400 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-service"
                    className="block text-[10px] font-bold uppercase tracking-wider text-slate-200 mb-1.5"
                  >
                    Select Service *
                  </label>
                  <select
                    id="quote-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-md bg-white text-navy px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                  >
                    <option value="Independent House Construction">
                      Independent House Construction
                    </option>
                    <option value="Duplex / Luxury Villa">
                      Duplex / Luxury Villa
                    </option>
                    <option value="Rental / Commercial Building">
                      Rental / Commercial Building
                    </option>
                    <option value="Cost-Plus Construction Contract">
                      Cost-Plus Construction Contract
                    </option>
                    <option value="Architecture & 3D Elevation">
                      Architecture &amp; 3D Elevation
                    </option>
                    <option value="Interior & Renovation">
                      Interior &amp; Renovation
                    </option>
                  </select>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-brand hover:bg-brand-hover text-white font-bold py-5 rounded-md text-sm shadow-md"
                >
                  Get Free Consultation
                </Button>

                <div className="pt-1 space-y-1 text-[11px] text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-brand" />
                    <span>Direct WhatsApp reply from Ram (Founder &amp; CEO)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-brand" />
                    <span>No spam • Free Ambur site inspection</span>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
