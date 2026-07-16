import { Plane } from "lucide-react";
import Link from "next/link";

export default function Logo({ showTagline = true }: { showTagline?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2 shrink-0">
      <Plane
        className="h-6 w-6 -rotate-45 text-brand-teal shrink-0"
        aria-hidden
        strokeWidth={2.25}
      />
      <div className="leading-tight">
        <span className="font-heading font-bold text-lg tracking-tight">
          <span className="text-brand-navy">Pick</span>
          <span className="text-brand-pink">your</span>
          <span className="text-brand-navy">vacay</span>
        </span>
        {showTagline ? (
          <div className="text-[9px] font-semibold tracking-[0.15em] text-brand-navy/60 uppercase">
            Your Choice. We Create.
          </div>
        ) : null}
      </div>
    </Link>
  );
}
