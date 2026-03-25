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
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 lg:px-12",
        isScrolled
          ? "bg-maroon shadow-lg py-3"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="#home" className="flex items-center gap-3 group">
          <Image 
            src="/logo 22.png" 
            alt="Hive Haven Logo" 
            height={52} 
            width={52}
            style={{ height: '52px', width: 'auto' }}
            className="object-contain"
            priority
          />
          <div className="flex flex-col">
            <span className="font-headline text-2xl font-bold text-white leading-none uppercase tracking-tight">
              Hive Haven
            </span>
            <span className="text-[10px] font-bold text-orange uppercase tracking-[0.2em] mt-0.5">
              Interiors & Construction
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/90 hover:text-orange transition-colors tracking-wide"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Button
            asChild
            className="bg-orange hover:bg-orange/90 text-white rounded-full px-6 transition-all shadow-md hover:shadow-orange/20"
          >
            <Link href="#contact">Get Free Quote</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-maroon flex flex-col items-center justify-center transition-transform duration-500 md:hidden",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <button
          className="absolute top-6 right-6 text-white"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X className="h-8 w-8" />
        </button>
        <div className="flex flex-col items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-headline text-3xl text-white hover:text-orange transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Button
            asChild
            size="lg"
            className="bg-orange hover:bg-orange/90 text-white rounded-full mt-4"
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
