"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Glass } from "./Glass";
import { EASE } from "@/lib/utils";

/** One-open-at-a-time FAQ accordion; each item is a glass slab. */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <Glass key={item.q} className="rounded-3xl">
            <h3>
              <button
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left sm:px-8 sm:py-6"
              >
                <span className="text-[1.05rem] font-medium tracking-tight sm:text-xl">{item.q}</span>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 transition-all duration-500 ${isOpen ? "rotate-45 bg-white text-bg" : "bg-white/5"}`}>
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
                  transition={{ duration: 0.5, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl px-6 pb-7 leading-relaxed text-fg/65 sm:px-8 sm:text-[1.05rem]">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Glass>
        );
      })}
    </div>
  );
}
