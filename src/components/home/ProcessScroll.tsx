"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { PROCESS } from "@/data/content";
import { Glass } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { cn, EASE } from "@/lib/utils";

/**
 * Our process as a project console.
 *  Desktop: pinned section – scrolling advances the stage and prints the next lines in the terminal.
 *  Mobile : five stacked glass cards (no pinning, no scroll-jacking).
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
      <div ref={ref} className="relative hidden h-[320vh] lg:block">
        <div className="sticky top-0 flex h-svh items-center">
          <div className="container-x grid grid-cols-12 items-center gap-14">
            <div className="col-span-5">
              <p className="label">Our approach</p>
              <Words text={heading} className="h2 mt-6" />
              <ol className="mt-10 space-y-1">
                {PROCESS.map((p, i) => (
                  <li key={p.title} className={cn("rounded-2xl px-5 py-4 transition-all duration-500", i === active ? "glass" : "opacity-45")}>
                    <div className="flex items-center gap-4">
                      <span className={cn("font-mono text-xs transition-colors", i === active ? "text-mint" : "text-fg/50")}>0{i + 1}</span>
                      <span className="text-xl font-medium tracking-tight">{p.title}</span>
                    </div>
                    <AnimatePresence initial={false}>
                      {i === active && (
                        <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }} className="overflow-hidden pl-9 text-fg/60">
                          <span className="block pt-2">{p.text}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ol>
            </div>

            <div className="col-span-7">
              <Console active={active} />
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
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-mint">Step 0{i + 1}</span>
                </div>
                <h3 className="h3 mt-3">{p.title}</h3>
                <p className="mt-2 text-fg/60">{p.text}</p>
                <div className="inner mt-5 bg-bg/40 p-3.5 font-mono text-[11px] leading-relaxed">
                  <p className="text-fg/70"><span className="text-mint">$</span> {p.cmd}</p>
                  <p className="text-mint/90">✓ {p.out}</p>
                </div>
              </Glass>
            </Reveal>
          ))}
        </ol>
      </div>
    </>
  );
}

/** Terminal-style panel that prints the commands for every stage up to `active`. */
function Console({ active }: { active: number }) {
  return (
    <Glass strong className="overflow-hidden rounded-[2rem]">
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
        <i className="h-2.5 w-2.5 rounded-full bg-white/25" /><i className="h-2.5 w-2.5 rounded-full bg-white/25" /><i className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="ml-3 font-mono text-[11px] text-fg/45">winaura — project</span>
      </div>
      <div className="min-h-[340px] space-y-5 p-7 font-mono text-[13px] leading-relaxed">
        {PROCESS.slice(0, active + 1).map((p, i) => (
          <motion.div key={p.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: i === active ? 1 : 0.4, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
            <p><span className="text-mint">$</span> <span className="text-fg/90">{p.cmd}</span></p>
            <p className="mt-1 text-mint/90">✓ {p.out}</p>
          </motion.div>
        ))}
        <span className="inline-block h-4 w-2 animate-caret bg-mint" />
      </div>
      {/* progress */}
      <div className="border-t border-white/10 px-7 py-5">
        <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-fg/50">
          <span>{PROCESS[active].title}</span><span>{active + 1} / {PROCESS.length}</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-mint via-sky to-violet" animate={{ width: `${((active + 1) / PROCESS.length) * 100}%` }} transition={{ duration: 0.7, ease: EASE }} />
        </div>
      </div>
    </Glass>
  );
}
