import Image from "next/image";
import { MessageCircle, Star, Users } from "lucide-react";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";
import { heroImage, site } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative flex min-h-[88svh] items-end overflow-hidden md:min-h-[92vh] md:items-center">
      <Image
        src={heroImage.src}
        alt={heroImage.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/60 to-brand-navy/20"
        aria-hidden
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-28 pt-32 sm:px-6 lg:pb-24 lg:px-8">
        <Reveal>
          <h1 className="max-w-3xl text-4xl font-bold font-heading leading-tight text-white sm:text-5xl lg:text-6xl">
            Singapore &amp; Malaysia,{" "}
            <span className="text-brand-pink">Crafted</span> Around Your
            Family
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-xl text-lg text-white/90">
            From visa to final transfer, we handle it all — your only job is
            to enjoy the trip.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#lead-form" variant="primary" className="px-7 py-3.5 text-base">
              Get Your Quote
            </Button>
            <Button
              href={site.whatsappUrl}
              target="_blank"
              variant="secondary"
              icon={MessageCircle}
              className="bg-white/10 text-white border-white/30 hover:bg-white/20 px-7 py-3.5 text-base"
            >
              Chat on WhatsApp
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-white/85">
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-brand-pink text-brand-pink" aria-hidden />
              Rated 4.7 on Google
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4 text-brand-pink" aria-hidden />
              15,000+ Happy Travelling Families
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
