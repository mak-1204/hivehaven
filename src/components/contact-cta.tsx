"use client";

import Link from "next/link";
import { MessageCircle, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DISPLAY_PHONE, getWhatsAppUrl } from "@/lib/contact";

export function ContactCTA() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-navy text-white p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand">
              <MapPin className="h-4 w-4" />
              <span>Ambur • Vellore • Pernambut • Vaniyambadi • Tirupathur</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              Start Your Home Construction Journey with SR Builders Today
            </h2>
            <p className="text-slate-300 text-base">
              Book a free plot inspection and get a customized BOQ estimate
              directly from our Founder &amp; CEO, <strong className="text-white">Ram</strong> ({DISPLAY_PHONE}) on WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3.5 w-full lg:w-auto flex-shrink-0">
            <Button
              asChild
              size="lg"
              className="bg-brand hover:bg-brand-hover text-white font-bold px-8 py-6 rounded-xl text-base"
            >
              <Link
                href={getWhatsAppUrl(
                  "Hello SR Builders Ambur, I'd like to book a free site visit and construction quote."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                <span>WhatsApp {DISPLAY_PHONE}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
