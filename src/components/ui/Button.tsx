"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "glass";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  external?: boolean;
  onClick?: () => void;
};

/**
 * primary – solid white pill with a trailing arrow chip and a mint under-glow
 * glass   – translucent liquid-glass pill
 */
export function Button({ href, children, variant = "primary", className, type = "button", disabled, external, onClick }: Props) {
  const base =
    "group relative inline-flex h-[52px] select-none items-center gap-3 rounded-full pl-6 pr-2 text-[0.95rem] font-medium transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] active:scale-[.97] disabled:pointer-events-none disabled:opacity-60";
  const styles =
    variant === "primary"
      ? "bg-white text-bg shadow-[0_0_0_1px_rgb(255_255_255/.4),0_10px_40px_-8px_rgb(var(--mint)/.35)] hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgb(255_255_255/.6),0_14px_48px_-6px_rgb(var(--mint)/.55)]"
      : "glass text-fg hover:-translate-y-0.5 hover:bg-white/10";
  const chip =
    variant === "primary"
      ? "bg-bg text-white"
      : "bg-white/10 text-fg group-hover:bg-white group-hover:text-bg";

  const inner = (
    <>
      <span>{children}</span>
      <span className={cn("grid h-9 w-9 place-items-center rounded-full transition-all duration-500", chip)}>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
      </span>
    </>
  );
  const cls = cn(base, styles, className);

  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
    ) : (
      <Link href={href} className={cls}>{inner}</Link>
    );
  }
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={cls}>{inner}</button>
  );
}
