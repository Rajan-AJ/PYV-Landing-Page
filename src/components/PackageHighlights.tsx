import Image from "next/image";
import { Car, FileCheck2, Hotel, Plane, type LucideIcon } from "lucide-react";
import Button from "./ui/Button";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { packages } from "@/lib/data";

const icons: Record<string, LucideIcon> = { Plane, Hotel, FileCheck2, Car };

export default function PackageHighlights() {
  return (
    <section id="packages" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            dark="Trending"
            pink="Packages"
            subtitle="Two of our most-booked Singapore and Malaysia itineraries, priced and planned end-to-end."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {packages.map((pkg, i) => (
            <Reveal key={pkg.slug} delay={i * 0.1}>
              <article className="group h-full overflow-hidden rounded-2xl border border-brand-navy/10 bg-white shadow-sm transition-shadow hover:shadow-lg">
                <div className="relative h-56 w-full overflow-hidden sm:h-64">
                  <Image
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold font-heading text-brand-navy shadow-sm">
                    {pkg.duration}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold font-heading text-brand-navy">
                    {pkg.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#333333]/75">{pkg.breakdown}</p>

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                    {pkg.inclusions.map((inc) => {
                      const Icon = icons[inc.icon];
                      return (
                        <span
                          key={inc.label}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-navy/80"
                        >
                          <Icon className="h-4 w-4 text-brand-teal" aria-hidden />
                          {inc.label}
                        </span>
                      );
                    })}
                  </div>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-2xl font-bold font-heading text-brand-pink">
                      {pkg.price}
                    </span>
                    <span className="text-xs text-[#333333]/60">per person</span>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <Button href="#itinerary" variant="ghost" className="flex-1">
                      View Details
                    </Button>
                    <Button href="#lead-form" variant="primary" className="flex-1">
                      Enquire
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
