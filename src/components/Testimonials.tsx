import { Quote } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="bg-[#FAFAFC] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            dark="What Families Are"
            pink="Saying"
            subtitle="In their own words, not ours."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-brand-navy/10 bg-white p-6 sm:p-7">
                <Quote className="h-6 w-6 text-brand-pink/40" aria-hidden />
                <p className="mt-4 text-sm leading-relaxed text-[#333333]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-brand-navy/10 pt-4">
                  <p className="text-sm font-bold font-heading text-brand-navy">
                    {t.name}, {t.location}
                  </p>
                  <p className="text-xs text-[#333333]/60">{t.tripType}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
