"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { getWhatsAppUrl } from "@/lib/contact";

const projects = [
  {
    title: "Modern G+1 Duplex Residence",
    location: "MC Road, Ambur",
    area: "2,400 sq. ft.",
    packageTier: "Diamond Package",
    status: "Completed",
    image: "/projects/completed-2.jpg",
  },
  {
    title: "Contemporary Independent Villa",
    location: "Katpadi, Vellore",
    area: "3,150 sq. ft.",
    packageTier: "Platinum Package",
    status: "Completed",
    image: "/hero-villa.jpg",
  },
  {
    title: "Vastu Independent Family Home",
    location: "Bypass Road, Pernambut",
    area: "1,650 sq. ft.",
    packageTier: "Gold Package",
    status: "Completed",
    image: "/projects/completed-4.jpg",
  },
  {
    title: "G+2 Rental & Commercial Block",
    location: "CN Annadurai Road, Vaniyambadi",
    area: "4,200 sq. ft.",
    packageTier: "Silver Package",
    status: "In Progress",
    image: "/projects/progress-1.jpg",
  },
  {
    title: "Brick & RCC Residence (Stage 2)",
    location: "Main Road, Tirupathur",
    area: "2,100 sq. ft.",
    packageTier: "Diamond Package",
    status: "In Progress",
    image: "/projects/progress-2.jpg",
  },
  {
    title: "Modern Elevation Family Home",
    location: "Bypass Road, Ambur",
    area: "1,900 sq. ft.",
    packageTier: "Cost-Plus Model",
    status: "Completed",
    image: "/projects/completed-1.jpg",
  },
];

export function Projects() {
  const [filter, setFilter] = React.useState<"All" | "Completed" | "In Progress">(
    "All"
  );

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.status === filter);

  return (
    <section id="projects" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Our Portfolio
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-navy">
              Projects Across Ambur, Vellore &amp; Tirupathur
            </h2>
            <p className="mt-2 text-slate-600 text-base max-w-xl">
              Explore completed homes and active construction sites across Ambur,
              Vellore, Pernambut, Vaniyambadi, and Tirupathur. Want to visit a
              live site? Message us on WhatsApp.
            </p>
          </div>

          <div className="inline-flex rounded-xl bg-slate-100 p-1 self-start">
            {(["All", "Completed", "In Progress"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={cn(
                  "px-4 py-2 rounded-lg text-xs font-bold transition-all",
                  filter === tab
                    ? "bg-navy text-white shadow-sm"
                    : "text-slate-600 hover:text-navy"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.title}
              className="group rounded-2xl border border-slate-200 overflow-hidden bg-white hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span
                  className={cn(
                    "absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm",
                    project.status === "Completed"
                      ? "bg-emerald-600 text-white"
                      : "bg-brand text-white"
                  )}
                >
                  {project.status}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-brand">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{project.location}</span>
                </div>
                <h3 className="mt-1.5 text-lg font-bold text-navy">
                  {project.title}
                </h3>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                  <span>
                    Area: <strong className="text-navy">{project.area}</strong>
                  </span>
                  <span className="font-semibold text-navy bg-slate-100 px-2.5 py-1 rounded-md">
                    {project.packageTier}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href={getWhatsAppUrl(
              "Hello SR Builders Ambur, I would like to schedule a site visit to see your ongoing or completed projects in Ambur."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-brand transition-colors"
          >
            <span>Schedule a Live Site Visit in Ambur</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
