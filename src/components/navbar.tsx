
"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Our Work", href: "#work" },
    { name: "Why Us", href: "#why-us" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8 lg:px-16 py-4",
        isScrolled
          ? "bg-maroon shadow-lg py-3"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="#home" className="flex items-center gap-3 group">
          <div className="relative h-10 w-auto lg:h-[52px]">
            <Image 
              src="/logo%2022.png" 
              alt="hive haven Logo" 
              height={52} 
              width={52}
              className="object-contain h-10 lg:h-[52px] w-auto"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-xl lg:text-3xl font-bold text-white leading-none tracking-tight lowercase">
              hive haven
            </span>
            <span className="text-[8px] lg:text-[10px] font-bold text-orange uppercase tracking-[0.2em] mt-0.5">
              interior and exterior tiling
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/90 hover:text-orange transition-colors tracking-wide"
            >
              {link.name}
            </Link>
          ))}
          <Button
            asChild
            className="bg-orange hover:bg-orange/90 text-white rounded-full px-6 transition-all shadow-md hover:shadow-orange/20"
          >
            <Link href="#contact">Get Free Quote</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open Menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-maroon flex flex-col items-center justify-center transition-transform duration-500 lg:hidden",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <button
          className="absolute top-6 right-6 text-white p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Close Menu"
        >
          <X className="h-8 w-8" />
        </button>
        <div className="flex flex-col items-center gap-8 px-4 w-full">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-headline text-3xl text-white hover:text-orange transition-colors py-2"
            >
              {link.name}
            </Link>
          ))}
          <Button
            asChild
            size="lg"
            className="bg-orange hover:bg-orange/90 text-white rounded-full mt-4 h-14 w-full max-w-xs text-lg"
          >
            <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
              Get Free Quote
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
