"use client";

import { motion } from "framer-motion";
import { Bot, Database, Sparkles, Zap } from "lucide-react";

/** A chat that answers itself, wired to a three-step automation. (Illustrative.) */
/** `stacked` puts the workflow under the chat (for narrow containers). */
export function AiVisual({ stacked = false }: { stacked?: boolean }) {
  const show = (delay: number) => ({
    initial: { opacity: 0, y: 12, scale: 0.96 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true },
    transition: { delay, duration: 0.5 },
  });

  return (
    <div className={`absolute inset-0 grid items-center gap-4 p-5 sm:p-7 ${stacked ? "content-center" : "md:grid-cols-2"}`}>
      {/* chat */}
      <div className="inner space-y-2.5 bg-bg/40 p-4">
        <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-fg/45">
          <Bot className="h-3.5 w-3.5 text-mint" /> Assistant
        </div>
        <motion.div {...show(0.3)} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-white/90 px-3 py-2 text-[11px] text-bg">
          Where can I see your packages?
        </motion.div>
        <motion.div {...show(1.1)} className="flex w-14 gap-1 rounded-2xl rounded-bl-md bg-white/10 px-3 py-2.5">
          {[0, 1, 2].map((i) => <i key={i} className="h-1.5 w-1.5 animate-bob rounded-full bg-fg/60" style={{ animationDelay: `${i * 0.18}s`, animationDuration: "1.1s" }} />)}
        </motion.div>
        <motion.div {...show(2.2)} className="w-fit max-w-[90%] rounded-2xl rounded-bl-md border border-mint/30 bg-mint/10 px-3 py-2 text-[11px] text-fg/90">
          Happy to help — here are our Standard, Premium and Enterprise options.
        </motion.div>
      </div>

      {/* workflow (hidden on very small widths to keep things legible) */}
      <div className={`items-center justify-between gap-1 ${stacked ? "flex" : "hidden md:flex"}`}>
        {[{ i: Zap, t: "Trigger" }, { i: Sparkles, t: "AI" }, { i: Database, t: "Action" }].map((n, k, arr) => (
          <div key={n.t} className="flex flex-1 items-center">
            <div className="inner grid place-items-center gap-1.5 bg-bg/40 px-3 py-3 text-center">
              <n.i className="h-5 w-5 text-mint" strokeWidth={1.5} />
              <span className="font-mono text-[9px] uppercase tracking-widest text-fg/55">{n.t}</span>
            </div>
            {k < arr.length - 1 && (
              <svg viewBox="0 0 40 4" className="h-1 flex-1" preserveAspectRatio="none"><line x1="0" y1="2" x2="40" y2="2" stroke="rgb(148,197,242)" strokeWidth="2" strokeDasharray="4 4" className="animate-dash" /></svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
