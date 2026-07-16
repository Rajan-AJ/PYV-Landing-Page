import Link from "next/link";
import { type LucideIcon } from "lucide-react";
import { type ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: LucideIcon;
  className?: string;
  target?: string;
};

const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-brand-pink text-white hover:bg-brand-pink-dark shadow-sm shadow-brand-pink/20",
  secondary:
    "bg-white text-brand-navy border-2 border-brand-navy/15 hover:border-brand-navy/30",
  ghost:
    "bg-transparent text-brand-navy border-2 border-brand-navy/20 hover:bg-brand-navy/5",
};

export default function Button({
  href,
  children,
  variant = "primary",
  icon: Icon,
  className = "",
  target,
}: ButtonProps) {
  return (
    <Link
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold font-heading transition-colors duration-200 ${variantStyles[variant]} ${className}`}
    >
      {Icon ? <Icon className="h-4 w-4 shrink-0" aria-hidden /> : null}
      {children}
    </Link>
  );
}
