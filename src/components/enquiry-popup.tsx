"use client";

import * as React from "react";
import Image from "next/image";
import { MessageCircle, X, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/contact";

const STORAGE_KEY = "sr_builders_enquiry_shown";

export function EnquiryPopup() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [name, setName] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [location, setLocation] = React.useState("Ambur");
  const [service, setService] = React.useState("Independent House Construction");
  const [notes, setNotes] = React.useState("");

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(STORAGE_KEY) === "1") return;

    let hasScrolled = window.scrollY > 80;
    let timeElapsed = false;

    const tryOpen = () => {
      if (hasScrolled && timeElapsed && sessionStorage.getItem(STORAGE_KEY) !== "1") {
        sessionStorage.setItem(STORAGE_KEY, "1");
        setIsOpen(true);
      }
    };

    const onScroll = () => {
      if (window.scrollY > 80) {
        hasScrolled = true;
        tryOpen();
      }
    };

    const timer = window.setTimeout(() => {
      timeElapsed = true;
      tryOpen();
    }, 60000); // 1 minute (60,000 ms)

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      "Hello Ram (Founder & CEO, SR Builders)! I would like to enquire about a construction project:",
      `• Name: ${name.trim()}`,
      `• Mobile: ${mobile.trim()}`,
      `• Location: ${location}`,
      `• Requirement: ${service}`,
      notes.trim() ? `• Plot / Area Details: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/70 backdrop-blur-sm p-4 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-popup-title"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] overflow-y-auto">
        {/* Top Navy Header */}
        <div className="bg-navy text-white px-6 py-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-12 rounded-md bg-white p-1 flex-shrink-0">
              <Image
                src="/SR%20Builders%20logo%20transparent.png"
                alt="SR Builders"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-brand">
                Free Site Visit &amp; Quote
              </p>
              <h3
                id="enquiry-popup-title"
                className="text-lg font-extrabold leading-tight"
              >
                Planning to Build Your Home?
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close enquiry popup"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-xs sm:text-sm text-slate-600">
            Share your details below and get an instant construction estimate on
            WhatsApp directly from <strong className="text-navy">Ram</strong>{" "}
            (Founder &amp; CEO).
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="popup-name"
                className="block text-[11px] font-bold uppercase tracking-wider text-navy mb-1"
              >
                Your Name *
              </label>
              <input
                id="popup-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Karthik"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand"
              />
            </div>

            <div>
              <label
                htmlFor="popup-mobile"
                className="block text-[11px] font-bold uppercase tracking-wider text-navy mb-1"
              >
                Mobile Number *
              </label>
              <input
                id="popup-mobile"
                type="tel"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="10-digit number"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="popup-location"
                className="block text-[11px] font-bold uppercase tracking-wider text-navy mb-1"
              >
                Plot Location *
              </label>
              <select
                id="popup-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-brand"
              >
                <option value="Ambur">Ambur</option>
                <option value="Vellore">Vellore</option>
                <option value="Pernambut">Pernambut</option>
                <option value="Vaniyambadi">Vaniyambadi</option>
                <option value="Tirupathur">Tirupathur</option>
                <option value="Other Nearby Area">Other Nearby Area</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="popup-service"
                className="block text-[11px] font-bold uppercase tracking-wider text-navy mb-1"
              >
                Project Type *
              </label>
              <select
                id="popup-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-navy bg-white focus:outline-none focus:ring-2 focus:ring-brand"
              >
                <option value="Independent House Construction">
                  Independent House
                </option>
                <option value="Duplex / Luxury Villa">
                  Duplex / Luxury Villa
                </option>
                <option value="Rental / Commercial Building">
                  Rental / Commercial
                </option>
                <option value="Cost-Plus Construction Contract">
                  Cost-Plus Contract
                </option>
                <option value="Architecture & 3D Elevation">
                  Architecture &amp; 3D
                </option>
                <option value="Interior & Renovation">
                  Interior &amp; Renovation
                </option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="popup-notes"
              className="block text-[11px] font-bold uppercase tracking-wider text-navy mb-1"
            >
              Plot Size / Built-up Area (Optional)
            </label>
            <input
              id="popup-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. 30x40 plot, G+1 floor"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-brand hover:bg-brand-hover text-white font-bold py-5 rounded-xl text-sm shadow-md flex items-center justify-center gap-2"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send Enquiry on WhatsApp</span>
          </Button>

          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-brand" />
              100% Free Consultation
            </span>
            <button
              type="button"
              onClick={handleClose}
              className="font-semibold text-slate-500 hover:text-navy underline"
            >
              Maybe later
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
