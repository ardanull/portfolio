"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "ghost" | "hero";

type ButtonProps = {
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const baseStyles =
  "sheen inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium uppercase tracking-[0.12em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-foreground text-background shadow-[0_12px_30px_rgba(125,227,214,0.25)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(125,227,214,0.3)]",
  ghost:
    "border border-border text-foreground/80 hover:border-foreground/30 hover:text-foreground",
  hero:
    "border border-accent/40 bg-surface text-foreground shadow-[0_16px_40px_rgba(125,227,214,0.25)] hover:-translate-y-0.5 hover:border-accent/70 hover:shadow-[0_22px_50px_rgba(125,227,214,0.3)]",
};

export default function Button({
  href,
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  if (href) {
    return (
      <Link href={href} className={cn(baseStyles, variants[variant], className)}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cn(baseStyles, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}
