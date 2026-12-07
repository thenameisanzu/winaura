"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { HEADER_NAV } from "@/data/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

/**
 * Floating glass navigation.
 * Unified liquid-glass pill containing the WinAura Logo, primary links, theme toggle, and Contact Us CTA.
 */
export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  useMotionValueEvent(scrollY, "change", (y) => setCompact(y > 40));

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-6 sm:pt-4">
      <motion.div
        layout
        className={cn(
          "glass pointer-events-auto flex w-full items-center justify-between gap-1.5 rounded-full py-1.5 pl-2 pr-1.5 transition-[max-width,background] duration-700 ease-[cubic-bezier(.22,1,.36,1)] sm:gap-3 sm:py-2 sm:pl-2.5 sm:pr-2.5",
          compact ? "max-w-[1040px]" : "max-w-[1220px]"
        )}
      >
        <Logo />

        <nav aria-label="Primary" onMouseLeave={() => setHovered(null)} className="hidden items-center lg:flex">
          {HEADER_NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            const isHovered = hovered === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHovered(item.href)}
                className="relative rounded-full px-4 py-2 text-[0.9rem] text-fg/75 transition-colors duration-300 hover:text-fg"
              >
                {isHovered && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-0 rounded-full bg-white/[0.07]"
                    transition={{ type: "spring", stiffness: 440, damping: 34 }}
                  />
                )}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white/10 shadow-[inset_0_1px_0_rgb(255_255_255/.2)]"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className={cn("relative z-10", active && "text-fg")}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <Link
            href="/contact"
            className="group inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full bg-white pl-3 pr-2.5 text-[11px] font-medium text-bg shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgb(var(--mint)/.28)] sm:h-10 sm:gap-2 sm:pl-5 sm:pr-4 sm:text-sm"
          >
            <span>Contact Us</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--orange))]" />
          </Link>
        </div>
      </motion.div>
    </header>
  );
}
