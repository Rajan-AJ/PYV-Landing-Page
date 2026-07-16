import {
  Compass,
  CreditCard,
  FileCheck2,
  Leaf,
  MessageCircle,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { whyCards } from "@/lib/data";

const icons: Record<string, LucideIcon> = {
  Compass,
  Leaf,
  ShieldCheck,
  CreditCard,
  MessageCircle,
  FileCheck2,
};

export default function WhyPickYourVacay() {
  return (
    <section id="why" className="bg-[#FAFAFC] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            dark="Why"
            pink="PickYourVacay"
            subtitle="Trust, transparency and service excellence — built into every step of your trip, not just the sale."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyCards.map((card, i) => {
            const Icon = icons[card.icon];
            return (
              <Reveal key={card.title} delay={(i % 3) * 0.1}>
                <div className="h-full rounded-2xl border border-brand-navy/10 bg-white p-6 transition-shadow hover:shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-pink/10">
                    <Icon className="h-5 w-5 text-brand-pink" aria-hidden />
                  </div>
                  <h3 className="mt-4 text-lg font-bold font-heading text-brand-navy">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#333333]/80">
                    {card.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
