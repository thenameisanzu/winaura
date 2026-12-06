"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { PROCESS } from "@/data/content";
import { Glass } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { cn, EASE } from "@/lib/utils";

/**
 * Our process.
 *  Desktop: pinned section – scrolling (or clicking a step) advances the active stage card.
 *  Mobile : five clean stacked glass cards (no coding/terminal clutter).
 */
export function ProcessScroll({ heading = "A clear, *collaborative* process." }: { heading?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) =>
    setActive(Math.max(0, Math.min(PROCESS.length - 1, Math.floor(p * PROCESS.length * 0.999))))
  );

  return (
    <>
      {/* ---------- desktop: pinned ---------- */}
      <div ref={ref} className="relative hidden h-[280vh] lg:block">
        <div className="sticky top-0 flex h-svh items-center">
          <div className="container-x grid grid-cols-12 items-center gap-14">
            <div className="col-span-5">
              <p className="label">Our approach</p>
              <Words text={heading} className="h2 mt-6" />
              <ol className="mt-10 space-y-1.5">
                {PROCESS.map((p, i) => (
                  <li key={p.title}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      className={cn(
                        "w-full rounded-2xl px-5 py-4 text-left transition-all duration-500",
                        i === active ? "glass" : "opacity-45 hover:opacity-75"
                      )}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span className={cn("font-mono text-xs transition-colors", i === active ? "text-mint" : "text-fg/50")}>
                            0{i + 1}
                          </span>
                          <span className="text-xl font-medium tracking-tight">{p.title}</span>
                        </div>
                        {i < active && <CheckCircle2 className="h-4 w-4 text-mint/70" strokeWidth={1.8} />}
                      </div>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            <div className="col-span-7">
              <StageCard active={active} />
            </div>
          </div>
        </div>
      </div>

      {/* ---------- mobile / tablet: stacked ---------- */}
      <div className="container-x lg:hidden">
        <Reveal><p className="label">Our approach</p></Reveal>
        <Words text={heading} className="h2 mt-6" />
        <ol className="mt-10 space-y-3">
          {PROCESS.map((p, i) => (
            <Reveal key={p.title} y={20}>
              <Glass as="li" className="rounded-[1.75rem] p-6">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-mint">Step 0{i + 1}</span>
                <h3 className="h3 mt-3">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-fg/65">{p.text}</p>
              </Glass>
            </Reveal>
          ))}
        </ol>
      </div>
    </>
  );
}

/** Clean executive stage card showing the active phase and overall progress. */
function StageCard({ active }: { active: number }) {
  const stage = PROCESS[active];
  return (
    <Glass strong className="overflow-hidden rounded-[2rem]">
      <div className="flex items-center justify-between border-b border-white/10 px-8 py-5 font-mono text-[11px] uppercase tracking-[0.16em] text-fg/50">
        <span>Stage 0{active + 1} of 0{PROCESS.length}</span>
        <span>{stage.title}</span>
      </div>

      <div className="relative min-h-[280px] p-8 sm:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.title}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] font-mono text-sm font-medium text-mint">
              0{active + 1}
            </span>
            <h3 className="mt-7 text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.08] tracking-[-0.035em]">
              {stage.title}
            </h3>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg/70 sm:text-xl">
              {stage.text}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* progress */}
      <div className="border-t border-white/10 px-8 py-6">
        <div className="mb-3 grid grid-cols-5 gap-2">
          {PROCESS.map((p, i) => (
            <div key={p.title} className="space-y-2">
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-mint via-sky to-[rgb(var(--orange))]"
                  initial={false}
                  animate={{ width: i <= active ? "100%" : "0%" }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
              </div>
              <p className={cn("font-mono text-[10px] uppercase tracking-[0.14em] transition-colors", i <= active ? "text-fg/80" : "text-fg/35")}>
                {p.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Glass>
  );
}
