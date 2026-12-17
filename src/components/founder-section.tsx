"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone, Award, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DISPLAY_PHONE, getWhatsAppUrl } from "@/lib/contact";

export function FounderSection() {
  return (
    <section id="founder" className="py-20 lg:py-24 bg-slatebg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-slate-200 shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Brand Panel */}
          <div className="lg:col-span-5 bg-navy text-white p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="relative h-24 w-32">
                <Image
                  src="/SR%20Builders%20logo%20dark%20background.png"
                  alt="SR Builders Ambur"
                  fill
                  className="object-contain object-left"
                />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand">
                  <Award className="h-4 w-4" />
                  Founder &amp; CEO
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
                  Ram
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  SR Builders — Ambur, Vellore &amp; Tirupathur
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 space-y-2">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Direct Founder &amp; CEO Hotline (Ram)
              </p>
              <Link
                href={getWhatsAppUrl(
                  "Hello Ram! I would like to speak with you (Founder & CEO, SR Builders) regarding a new construction project."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-2xl font-extrabold text-brand hover:text-white transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span>{DISPLAY_PHONE}</span>
              </Link>
            </div>
          </div>

          {/* Right Message & WhatsApp Redirect */}
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-6">
            <blockquote className="text-xl sm:text-2xl font-bold text-navy leading-snug">
              &ldquo;Building a home in Ambur should be a proud milestone—never
              a source of stress, delays, or hidden expenses. Every project at
              SR Builders carries my personal guarantee of quality.&rdquo;
            </blockquote>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Have a plot in Ambur, Vaniyambadi, Pernambut, Vellore, or
              Tirupathur? Connect directly with our Founder &amp; CEO,{" "}
              <strong className="text-navy">Ram</strong>, on WhatsApp for
              transparent cost estimates, Vastu plan guidance, and site
              inspection scheduling.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-medium text-navy">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand flex-shrink-0" />
                <span>Direct Founder Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand flex-shrink-0" />
                <span>Same-Day WhatsApp Response</span>
              </div>
            </div>

            <div className="pt-2">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto bg-brand hover:bg-brand-hover text-white font-bold px-6 sm:px-8 py-6 rounded-xl text-sm sm:text-base shadow-md shadow-brand/20"
              >
                <Link
                  href={getWhatsAppUrl(
                    "Hello Ram! I'd like to connect with you (Founder & CEO, SR Builders - 8122994071) about building my home."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Chat with Ram (Founder &amp; CEO)</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
