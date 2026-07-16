import { Award, Clock, ShieldCheck, Star, Users, type LucideIcon } from "lucide-react";
import Reveal from "./ui/Reveal";
import { trustStats } from "@/lib/data";

const icons: Record<string, LucideIcon> = { Users, Star, Clock, Award, ShieldCheck };

export default function TrustBar() {
  return (
    <section className="border-y border-brand-navy/10 bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {trustStats.map((stat) => {
              const Icon = icons[stat.icon];
              return (
                <div key={stat.label} className="flex flex-col items-center gap-2 text-center">
                  <Icon className="h-6 w-6 text-brand-pink" aria-hidden />
                  <p className="text-sm font-semibold font-heading text-brand-navy">
                    {stat.label}
                  </p>
                  {stat.sublabel ? (
                    <p className="text-xs text-[#333333]/70">{stat.sublabel}</p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
