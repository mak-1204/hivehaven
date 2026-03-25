
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Projects() {
  return (
    <section id="work" className="py-24 lg:py-32 bg-maroon text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="space-y-4 mb-16 text-center lg:text-left">
          <span className="text-orange font-bold text-sm tracking-widest uppercase">
            Our Work
          </span>
          <h2 className="text-4xl lg:text-6xl font-headline font-bold text-offwhite">
            Spaces We've Transformed
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PlaceHolderImages.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden aspect-[4/3] bg-maroon-lighter cursor-pointer"
            >
              <Image
                src={project.imageUrl}
                alt={project.description}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                data-ai-hint={project.imageHint}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-maroon via-transparent to-transparent opacity-60 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-orange/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-xs font-bold text-orange tracking-widest uppercase mb-1">
                  {project.description.split("—")[1]?.trim() || "Project"}
                </p>
                <h3 className="text-2xl font-headline font-bold text-white">
                  {project.description.split("—")[0].trim()}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
