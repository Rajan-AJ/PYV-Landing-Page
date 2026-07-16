import { MessageCircle } from "lucide-react";
import { site } from "@/lib/data";

export default function MobileCTABar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-stretch gap-2 border-t border-brand-navy/10 bg-white p-2 shadow-[0_-2px_10px_rgba(0,0,0,0.08)] md:hidden">
      <a
        href="#lead-form"
        className="flex flex-1 min-h-[44px] items-center justify-center rounded-full bg-brand-pink px-4 text-sm font-semibold font-heading text-white"
      >
        Get Your Quote
      </a>
      <a
        href={site.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white"
      >
        <MessageCircle className="h-5 w-5" aria-hidden />
      </a>
    </div>
  );
}
