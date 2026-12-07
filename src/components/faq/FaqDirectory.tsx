"use client";

import { useState } from "react";
import { FAQS } from "@/data/content";
import { Accordion } from "@/components/ui/Accordion";
import { Glass } from "@/components/ui/Glass";
import { Button } from "@/components/ui/Button";

const CATEGORIES = [
  { id: "all", label: "All Questions", indices: FAQS.map((_, i) => i) },
  { id: "working", label: "Working Together", indices: [0, 1, 2, 3] },
  { id: "websites", label: "Websites & Support", indices: [4, 5, 6, 7, 13] },
  { id: "marketing", label: "Marketing, Design & Pricing", indices: [8, 9, 10, 11, 12] },
  { id: "ai", label: "AI & Training", indices: [14, 15] },
] as const;

/**
 * Organised FAQ directory with topic filters and a sticky sidebar
 * so all 16 questions remain easy to scan without visual clutter.
 */
export function FaqDirectory() {
  const [activeCat, setActiveCat] = useState<(typeof CATEGORIES)[number]["id"]>("all");
  const current = CATEGORIES.find((c) => c.id === activeCat) ?? CATEGORIES[0];
  const items = current.indices.map((idx) => FAQS[idx]).filter(Boolean);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left: Topic filter & contact card */}
      <aside className="lg:col-span-4">
        <div className="space-y-6 lg:sticky lg:top-28">
          <Glass className="rounded-[1.75rem] p-5 sm:p-6">
            <p className="label mb-4">Topics</p>
            <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-1.5">
              {CATEGORIES.map((cat) => {
                const isActive = cat.id === activeCat;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCat(cat.id)}
                    className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-fg text-bg shadow-sm"
                        : "text-fg/70 hover:bg-fg/[0.06] hover:text-fg"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`font-mono text-xs ${
                        isActive ? "text-bg/75" : "text-fg/40"
                      }`}
                    >
                      {cat.indices.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </Glass>

          <Glass strong className="hidden rounded-[1.75rem] p-6 lg:block">
            <h2 className="text-lg font-medium tracking-tight">Still have a question?</h2>
            <p className="mt-2 text-sm leading-relaxed text-fg/60">
              Every business has its own goals, challenges and opportunities. If you have a question that is not covered here, contact us to discuss your requirements.
            </p>
            <div className="mt-5">
              <Button href="/contact">Contact us</Button>
            </div>
          </Glass>
        </div>
      </aside>

      {/* Right: Clean numbered accordion */}
      <div className="lg:col-span-8">
        <Accordion key={activeCat} items={items} />

        {/* Mobile "Still have a question?" card */}
        <Glass strong className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[1.75rem] p-6 sm:flex-row sm:items-center lg:hidden">
          <div>
            <h2 className="h3">Still have a question?</h2>
            <p className="mt-2 text-sm leading-relaxed text-fg/60">
              Every business has its own goals, challenges and opportunities. If you have a question that is not covered here, contact us to discuss your requirements.
            </p>
          </div>
          <Button href="/contact">Contact us</Button>
        </Glass>
      </div>
    </div>
  );
}
