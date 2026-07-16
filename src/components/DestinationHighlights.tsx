import Image from "next/image";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { destinations } from "@/lib/data";

export default function DestinationHighlights() {
  return (
    <section className="bg-[#FAFAFC] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            dark="Places You'll"
            pink="Explore"
            subtitle="A glimpse of what's on the itinerary across Singapore and Malaysia."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          {destinations.map((dest, i) => (
            <Reveal key={dest.name} delay={(i % 3) * 0.08}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/10 to-transparent"
                  aria-hidden
                />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-sm font-bold font-heading text-white">
                    {dest.name}
                  </p>
                  <p className="text-xs text-white/80">{dest.caption}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
