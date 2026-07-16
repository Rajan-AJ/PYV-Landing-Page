"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const travelMonths = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const travellerOptions = ["1", "2", "3", "4", "5", "6+"];

type Status = "idle" | "submitting" | "success";

export default function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    await new Promise((resolve) => setTimeout(resolve, 700));
    setStatus("success");
  }

  return (
    <section id="lead-form" className="bg-[#FAFAFC] py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            dark="Get Your"
            pink="Quote"
            subtitle="Tell us a little about your trip and a travel consultant will get back to you."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 rounded-2xl border border-brand-navy/10 bg-white p-6 sm:p-8">
            {status === "success" ? (
              <div className="flex flex-col items-center py-8 text-center">
                <CheckCircle2 className="h-12 w-12 text-brand-teal" aria-hidden />
                <h3 className="mt-4 text-xl font-bold font-heading text-brand-navy">
                  Thank you — we&rsquo;ve received your enquiry
                </h3>
                <p className="mt-2 max-w-sm text-sm text-[#333333]/80">
                  A travel consultant will reach out on WhatsApp or phone
                  shortly during business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="text-sm font-semibold font-heading text-brand-navy"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-brand-navy/15 px-4 py-2.5 text-sm text-[#333333] outline-none focus:border-brand-pink focus:ring-1 focus:ring-brand-pink"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="text-sm font-semibold font-heading text-brand-navy"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    placeholder="+91 98765 43210"
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-brand-navy/15 px-4 py-2.5 text-sm text-[#333333] outline-none focus:border-brand-pink focus:ring-1 focus:ring-brand-pink"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="travelMonth"
                      className="text-sm font-semibold font-heading text-brand-navy"
                    >
                      Preferred Travel Month
                    </label>
                    <select
                      id="travelMonth"
                      name="travelMonth"
                      required
                      defaultValue=""
                      className="mt-1.5 w-full min-h-[44px] rounded-xl border border-brand-navy/15 bg-white px-4 py-2.5 text-sm text-[#333333] outline-none focus:border-brand-pink focus:ring-1 focus:ring-brand-pink"
                    >
                      <option value="" disabled>
                        Select a month
                      </option>
                      {travelMonths.map((month) => (
                        <option key={month} value={month}>
                          {month}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="travellers"
                      className="text-sm font-semibold font-heading text-brand-navy"
                    >
                      Number of Travellers
                    </label>
                    <select
                      id="travellers"
                      name="travellers"
                      required
                      defaultValue=""
                      className="mt-1.5 w-full min-h-[44px] rounded-xl border border-brand-navy/15 bg-white px-4 py-2.5 text-sm text-[#333333] outline-none focus:border-brand-pink focus:ring-1 focus:ring-brand-pink"
                    >
                      <option value="" disabled>
                        Select
                      </option>
                      {travellerOptions.map((count) => (
                        <option key={count} value={count}>
                          {count}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="text-sm font-semibold font-heading text-brand-navy"
                  >
                    Message{" "}
                    <span className="font-normal text-[#333333]/50">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="Anything specific you'd like us to plan around"
                    className="mt-1.5 w-full rounded-xl border border-brand-navy/15 px-4 py-2.5 text-sm text-[#333333] outline-none focus:border-brand-pink focus:ring-1 focus:ring-brand-pink"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full bg-brand-pink px-6 py-3.5 text-sm font-semibold font-heading text-white transition-colors hover:bg-brand-pink-dark disabled:opacity-70"
                >
                  {status === "submitting" ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  ) : null}
                  Get Your Quote
                </button>

                <p className="text-center text-xs text-[#333333]/60">
                  We respond within a few hours during business hours (9
                  AM–8 PM, Mon–Sat).
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
