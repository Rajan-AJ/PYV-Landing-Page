import { Hotel as HotelIcon, MapPin, Sparkles, Star } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { hotels } from "@/lib/data";

export default function Hotels() {
  return (
    <section className="bg-[#FAFAFC] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            dark="Where You'll"
            pink="Stay"
            subtitle="Comfortable, well-located hotels — chosen for convenience, not opulence. Final hotel names are confirmed at booking based on availability."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hotels.map((hotel, i) => (
            <Reveal key={hotel.name} delay={i * 0.1}>
              <div className="h-full overflow-hidden rounded-2xl border border-brand-navy/10 bg-white">
                <div className="flex h-36 items-center justify-center bg-gradient-to-br from-brand-navy to-brand-navy/80">
                  <HotelIcon className="h-10 w-10 text-white/70" aria-hidden />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: hotel.stars }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-brand-pink text-brand-pink"
                        aria-hidden
                      />
                    ))}
                  </div>
                  <h3 className="mt-2 text-base font-bold font-heading text-brand-navy">
                    {hotel.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#333333]/70">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
                    {hotel.location}
                  </p>
                  <p className="mt-3 flex items-center gap-1.5 text-sm text-[#333333]/85">
                    <Sparkles className="h-4 w-4 shrink-0 text-brand-teal" aria-hidden />
                    {hotel.amenity}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
