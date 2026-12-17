import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { DISPLAY_PHONE, getWhatsAppUrl } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="bg-navy-dark text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-14 w-16 rounded-lg overflow-hidden bg-navy border border-white/10">
                <Image
                  src="/SR%20Builders%20logo%20dark%20background.png"
                  alt="SR Builders Ambur"
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div>
                <p className="text-lg font-extrabold text-white leading-none">
                  SR BUILDERS
                </p>
                <p className="text-[11px] font-semibold text-brand uppercase tracking-[0.2em] mt-1">
                  Ambur
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              End-to-end turnkey home construction, architectural design, and
              transparent Cost-Plus building partner in Ambur, Tamil Nadu.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="#services" className="hover:text-brand transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#packages" className="hover:text-brand transition-colors">
                  Construction Packages
                </Link>
              </li>
              <li>
                <Link href="#calculator" className="hover:text-brand transition-colors">
                  Cost Calculator
                </Link>
              </li>
              <li>
                <Link href="#how-it-works" className="hover:text-brand transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="#projects" className="hover:text-brand transition-colors">
                  Ambur Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Locations Served
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-brand flex-shrink-0" />
                <span>Ambur (Head Office)</span>
              </li>
              <li>Vaniyambadi</li>
              <li>Pernambut</li>
              <li>Gudiyatham</li>
              <li>Tirupathur &amp; Vellore District</li>
            </ul>
          </div>

          {/* Founder & CEO Contact */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Founder &amp; CEO — Ram
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <p className="text-slate-400">
                Direct WhatsApp &amp; Project Enquiries:
              </p>
              <Link
                href={getWhatsAppUrl(
                  "Hello! I'd like to speak with the Founder & CEO of SR Builders Ambur."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-bold text-white hover:text-brand transition-colors"
              >
                <Phone className="h-4 w-4 text-brand" />
                <span>{DISPLAY_PHONE}</span>
              </Link>
              <div>
                <Link
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-bold transition-colors mt-1"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} SR Builders Ambur. All rights reserved.
          </p>
          <p>Design + Build Turnkey Construction • Ambur, Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
