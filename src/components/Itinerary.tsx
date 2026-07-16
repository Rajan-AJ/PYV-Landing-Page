"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { itinerary } from "@/lib/data";

export default function Itinerary() {
  const [openDay, setOpenDay] = useState(1);

  return (
    <section id="itinerary" className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            dark="Day-Wise"
            pink="Itinerary"
            subtitle="A full breakdown of the 6D/5N Luxury Malaysia & Singapore package. Final itinerary is confirmed with your travel consultant."
          />
        </Reveal>

        <div className="mt-10 space-y-3">
          {itinerary.map((day) => {
            const isOpen = openDay === day.day;
            return (
              <Reveal key={day.day} delay={(day.day - 1) * 0.04}>
                <div className="overflow-hidden rounded-2xl border border-brand-navy/10">
                  <button
                    onClick={() => setOpenDay(isOpen ? -1 : day.day)}
                    aria-expanded={isOpen}
                    className="flex w-full min-h-[44px] items-center justify-between gap-4 bg-[#FAFAFC] px-5 py-4 text-left"
                  >
                    <span className="flex items-center gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-pink text-sm font-bold font-heading text-white">
                        {day.day}
                      </span>
                      <span className="font-semibold font-heading text-brand-navy">
                        {day.title}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand-navy/50 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 pt-1 text-sm leading-relaxed text-[#333333]/85">
                          {day.description}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
