import { CheckCircle2, Circle, Leaf } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { exclusions, inclusions, inclusionsVegJain } from "@/lib/data";

export default function InclusionsExclusions() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            dark="What's Included &"
            pink="Excluded"
            subtitle="A transparent breakdown, so there are no surprises before you commit."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-brand-navy/10 bg-[#FAFAFC] p-6 sm:p-8">
              <h3 className="text-lg font-bold font-heading text-brand-navy">
                Package Inclusions
              </h3>
              <ul className="mt-5 space-y-3">
                {inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#333333]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
                <li className="flex items-start gap-2.5 text-sm text-[#333333]">
                  <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" aria-hidden />
                  {inclusionsVegJain}
                  <span className="ml-1 rounded-full bg-brand-pink/10 px-2 py-0.5 text-[10px] font-semibold text-brand-pink">
                    Veg / Jain tours
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-brand-navy/10 bg-[#FAFAFC] p-6 sm:p-8">
              <h3 className="text-lg font-bold font-heading text-brand-navy">
                Package Exclusions
              </h3>
              <ul className="mt-5 space-y-3">
                {exclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#333333]">
                    <Circle className="mt-1 h-3 w-3 shrink-0 text-[#333333]/40" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
