"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Leaf, Users, type LucideIcon } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { personas } from "@/lib/data";

const icons: Record<string, LucideIcon> = { Users, Heart, Leaf };

export default function PerfectFor() {
  const [active, setActive] = useState<(typeof personas)[number]["key"]>(
    personas[0].key
  );

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            dark="Perfect"
            pink="For"
            subtitle="Whichever kind of trip brought you here, we plan for it specifically."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div
            role="tablist"
            aria-label="Traveller type"
            className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {personas.map((p) => {
              const Icon = icons[p.icon];
              const isActive = active === p.key;
              return (
                <button
                  key={p.key}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(p.key)}
                  className={`flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold font-heading transition-colors ${
                    isActive
                      ? "bg-brand-pink text-white shadow-sm shadow-brand-pink/25"
                      : "bg-[#FAFAFC] text-brand-navy hover:bg-brand-navy/5"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden />
                  {p.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="relative mt-8 min-h-[140px]">
          <AnimatePresence mode="wait">
            {personas
              .filter((p) => p.key === active)
              .map((p) => (
                <motion.div
                  key={p.key}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="rounded-2xl border border-brand-navy/10 bg-[#FAFAFC] p-8 text-center sm:p-10"
                >
                  <p className="mx-auto max-w-2xl text-lg leading-relaxed text-brand-navy">
                    {p.description}
                  </p>
                </motion.div>
              ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
