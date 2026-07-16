import { MessageCircle } from "lucide-react";
import Logo from "./Logo";
import Button from "./ui/Button";
import { site } from "@/lib/data";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-brand-navy/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-3 md:flex">
          <Button href={site.whatsappUrl} variant="ghost" icon={MessageCircle} target="_blank">
            Chat on WhatsApp
          </Button>
          <Button href="#lead-form" variant="primary">
            Get Your Quote
          </Button>
        </nav>
        <div className="md:hidden">
          <Button href="#lead-form" variant="primary" className="px-4 py-2 text-xs">
            Get Your Quote
          </Button>
        </div>
      </div>
    </header>
  );
}
