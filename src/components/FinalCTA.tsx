import { MessageCircle } from "lucide-react";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";
import { site } from "@/lib/data";

export default function FinalCTA() {
  return (
    <section className="bg-brand-navy py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-3xl font-bold font-heading text-white sm:text-4xl">
            Your Only Job Is to{" "}
            <span className="text-brand-pink">Show Up</span>
          </h2>
          <p className="mt-4 text-lg text-white/80">
            From visa to final transfer, we&rsquo;ve got the rest.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="#lead-form" variant="primary" className="px-7 py-3.5 text-base">
              Get Your Quote
            </Button>
            <Button
              href={site.whatsappUrl}
              target="_blank"
              icon={MessageCircle}
              variant="secondary"
              className="border-white/30 bg-white/10 px-7 py-3.5 text-base text-white hover:bg-white/20"
            >
              Chat on WhatsApp
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
