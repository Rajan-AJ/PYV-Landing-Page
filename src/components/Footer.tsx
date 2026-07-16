import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from "./icons/SocialIcons";
import { site } from "@/lib/data";

const quickLinks = [
  { label: "Packages", href: "#packages" },
  { label: "Visa Services", href: "#faq" },
  { label: "About", href: "#why" },
  { label: "Contact", href: "#lead-form" },
];

const socials = [
  { label: "Instagram", icon: InstagramIcon, href: "https://instagram.com" },
  { label: "Facebook", icon: FacebookIcon, href: "https://facebook.com" },
  { label: "LinkedIn", icon: LinkedinIcon, href: "https://linkedin.com" },
  { label: "YouTube", icon: YoutubeIcon, href: "https://youtube.com" },
];

export default function Footer() {
  return (
    <footer className="bg-white pb-24 pt-14 md:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo showTagline={false} />
            <p className="mt-3 text-sm font-medium italic text-brand-navy/70">
              {site.footerTagline}
            </p>
            <p className="mt-4 flex items-start gap-2 text-sm text-[#333333]/75">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-pink" aria-hidden />
              {site.address}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold font-heading text-brand-navy">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#333333]/75 hover:text-brand-pink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold font-heading text-brand-navy">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#333333]/75">
              <li>
                <a
                  href={site.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-brand-pink"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-pink" aria-hidden />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 hover:text-brand-pink"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-pink" aria-hidden />
                  {site.email}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-navy/5 text-brand-navy transition-colors hover:bg-brand-pink hover:text-white"
                >
                  <s.icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-brand-navy/10 pt-6 text-center text-xs text-[#333333]/50">
          © {new Date().getFullYear()} PickYourVacay. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
