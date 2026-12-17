"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DISPLAY_PHONE, getWhatsAppUrl } from "@/lib/contact";

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Packages", href: "#packages" },
    { name: "Cost-Plus", href: "#calculator" },
    { name: "Projects", href: "#projects" },
    { name: "Founder", href: "#founder" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Announcement Bar (Buildhood-style) */}
      <div className="bg-brand text-white text-[11px] sm:text-xs font-semibold py-1.5 sm:py-2 px-3 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <span className="truncate">
            Up to 10 yrs warranty
            <span className="hidden md:inline">
              {" "}
              • Ambur • Vellore • Pernambut • Vaniyambadi • Tirupathur
            </span>
          </span>
          <Link
            href={getWhatsAppUrl(
              "Hello SR Builders Ambur, I'd like to speak with the Founder & CEO."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:underline font-bold flex-shrink-0"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{DISPLAY_PHONE}</span>
          </Link>
        </div>
      </div>

      {/* Main White Navigation */}
      <div
        className={cn(
          "bg-white transition-all duration-300 border-b border-slate-200/80",
          isScrolled ? "shadow-md py-2" : "py-2.5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="#home" className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="relative h-12 w-14 sm:h-16 sm:w-20 flex-shrink-0">
              <Image
                src="/SR%20Builders%20logo%20transparent.png"
                alt="SR Builders Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-base sm:text-xl font-extrabold text-navy leading-none tracking-tight">
                SR BUILDERS
              </span>
              <span className="text-[9px] sm:text-[11px] font-bold text-brand uppercase tracking-[0.08em] sm:tracking-[0.14em] mt-1 truncate">
                Tirupathur | Vellore | Ambur
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-700 hover:text-brand transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center">
            <Button
              asChild
              className="bg-brand hover:bg-brand-hover text-white font-bold rounded-md px-5 py-2.5 text-sm shadow-sm"
            >
              <Link
                href={getWhatsAppUrl(
                  "Hello SR Builders Ambur, I'd like to get a free construction quote."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Quote
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-navy hover:bg-slate-100 transition-colors"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 shadow-lg px-4 py-4 space-y-2.5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 text-sm font-semibold text-navy hover:text-brand"
              >
                {link.name}
              </Link>
            ))}
            <Button
              asChild
              className="w-full bg-brand hover:bg-brand-hover text-white font-bold mt-2"
            >
              <Link
                href={getWhatsAppUrl(
                  "Hello SR Builders Ambur, I'd like to get a free construction quote."
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get Quote on WhatsApp
              </Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
