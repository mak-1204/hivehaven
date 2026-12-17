"use client";

import Image from "next/image";

const row1 = [
  { name: "UltraTech Cement", src: "/brands/Ultratech.webp" },
  { name: "JSW Steel", src: "/brands/JswAteel.webp" },
  { name: "Asian Paints", src: "/brands/AsianPaints.webp" },
  { name: "Jaquar", src: "/brands/Jaquar.webp" },
  { name: "Hindware", src: "/brands/Hindware.webp" },
  { name: "Havells", src: "/brands/Havells.webp" },
  { name: "Kajaria", src: "/brands/Kajaria.webp" },
  { name: "Finolex", src: "/brands/Finolex.webp" },
];

const row2 = [
  { name: "Supreme", src: "/brands/Supreme.webp" },
  { name: "TATA Tiscon", src: "/brands/TataTiscon.webp" },
  { name: "Birla Super", src: "/brands/Birla.webp" },
  { name: "ACC Cement", src: "/brands/ACC.webp" },
  { name: "Polycab", src: "/brands/Polycab.webp" },
  { name: "Anchor by Panasonic", src: "/brands/Anchor.webp" },
  { name: "Dr. Fixit", src: "/brands/DrFixit.webp" },
];

export function TrustedBrands() {
  return (
    <section className="py-12 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400">
          We Use Only Trusted Brands
        </p>

        <div className="mt-8 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:flex-wrap items-center justify-items-center justify-center gap-x-6 sm:gap-x-10 gap-y-5">
            {row1.map((brand) => (
              <div
                key={brand.name}
                className="relative h-9 sm:h-10 w-24 sm:w-28 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              >
                <Image
                  src={brand.src}
                  alt={brand.name}
                  fill
                  className="object-contain"
                  sizes="112px"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:flex-wrap items-center justify-items-center justify-center gap-x-6 sm:gap-x-10 gap-y-5">
            {row2.map((brand) => (
              <div
                key={brand.name}
                className="relative h-10 w-24 sm:w-28 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              >
                <Image
                  src={brand.src}
                  alt={brand.name}
                  fill
                  className="object-contain"
                  sizes="112px"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
