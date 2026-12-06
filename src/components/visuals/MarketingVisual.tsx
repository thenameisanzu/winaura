"use client";

import { motion } from "framer-motion";

/** Campaign performance: a line that draws itself, plus channel meters. (Illustrative – no figures.) */
export function MarketingVisual() {
  const line = "M0 128 C 40 120, 56 96, 90 100 S 140 70, 170 62 S 230 40, 262 22 S 290 14, 300 10";
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-4 p-5 sm:p-7">
      <div className="inner relative overflow-hidden bg-bg/40 p-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-fg/45">
          <span>Campaign performance</span>
          <span className="flex items-center gap-1.5 text-mint"><i className="h-1.5 w-1.5 rounded-full bg-mint" /> live</span>
        </div>
        <svg viewBox="0 0 300 140" className="h-[110px] w-full overflow-visible" fill="none">
          <defs>
            <linearGradient id="mk-a" x1="0" y1="0" x2="0" y2="1"><stop stopColor="rgb(148,197,242)" stopOpacity=".28" /><stop offset="1" stopColor="rgb(148,197,242)" stopOpacity="0" /></linearGradient>
          </defs>
          {[30, 70, 110].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="white" strokeOpacity=".07" />)}
          <motion.path d={`${line} L300 140 L0 140Z`} fill="url(#mk-a)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1, duration: 1 }} />
          <motion.path d={line} stroke="rgb(148,197,242)" strokeWidth="2.5" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: "easeInOut" }} />
          <motion.circle cx="300" cy="10" r="4" fill="#fff" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.7 }} />
        </svg>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {[["Reach", 0.9, "from-sky"], ["Engage", 0.62, "from-violet"], ["Leads", 0.78, "from-mint"]].map(([l, w, c], i) => (
          <div key={l as string} className="inner p-2.5">
            <p className="font-mono text-[9px] uppercase tracking-widest text-fg/50">{l}</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div className={`h-full origin-left rounded-full bg-gradient-to-r ${c} to-white/80`} style={{ width: `${(w as number) * 100}%` }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.2, duration: 1.1 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
