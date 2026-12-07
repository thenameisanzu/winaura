"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Glass } from "./Glass";
import { EASE } from "@/lib/utils";

/** One-open-at-a-time FAQ accordion; each item is a clean glass slab with subtle numbering. */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <Glass
            key={item.q}
            className={`rounded-2xl transition-colors duration-300 sm:rounded-3xl ${
              isOpen ? "ring-1 ring-mint/30" : ""
            }`}
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:gap-5 sm:px-7 sm:py-5"
              >
                <span className="flex items-baseline gap-3.5 sm:gap-4">
                  <span className="font-mono text-xs text-mint/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1rem] font-medium leading-snug tracking-tight sm:text-lg">
                    {item.q}
                  </span>
                </span>
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-fg/15 transition-all duration-500 sm:h-9 sm:w-9 ${
                    isOpen ? "rotate-45 bg-fg text-bg" : "bg-fg/[0.04] text-fg/75"
                  }`}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-${i}`}
                  role="region"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl pb-6 pl-12 pr-6 text-[0.95rem] leading-relaxed text-fg/65 sm:pb-7 sm:pl-14 sm:pr-8 sm:text-[1.02rem]">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </Glass>
        );
      })}
    </div>
  );
}
