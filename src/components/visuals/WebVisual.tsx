"use client";

import { motion } from "framer-motion";

/** Browser window: code types in on the left, the site assembles on the right. */
export function WebVisual() {
  const code = [
    [["text-sky", "<Hero"]],
    [["text-violet", "  title"], ["text-fg/50", "="], ["text-mint", '"Your brand."']],
    [["text-violet", "  cta"], ["text-fg/50", "="], ["text-mint", '"Get started"']],
    [["text-violet", "  responsive"]],
    [["text-violet", "  fast"]],
    [["text-sky", "/>"]],
  ] as const;

  return (
    <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6">
      <div className="inner w-full max-w-[520px] overflow-hidden bg-bg/50 shadow-2xl">
        {/* chrome */}
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          <i className="h-2 w-2 rounded-full bg-white/25" /><i className="h-2 w-2 rounded-full bg-white/25" /><i className="h-2 w-2 rounded-full bg-white/25" />
          <span className="mx-auto rounded-full bg-white/[0.07] px-3 py-0.5 font-mono text-[9px] text-fg/50">yourbrand.com</span>
        </div>
        <div className="grid grid-cols-[1.05fr_1fr]">
          {/* code */}
          <pre className="border-r border-white/10 p-3 font-mono text-[9.5px] leading-[1.7] sm:text-[11px]">
            {code.map((line, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.25 + i * 0.22, duration: 0.5 }}>
                {line.map(([c, t], j) => <span key={j} className={c}>{t}</span>)}
                {i === code.length - 1 && <span className="ml-0.5 inline-block h-3 w-[5px] translate-y-0.5 animate-caret bg-mint" />}
              </motion.div>
            ))}
          </pre>
          {/* live preview */}
          <div className="space-y-2 p-3">
            <motion.div initial={{ width: 0 }} whileInView={{ width: "70%" }} viewport={{ once: true }} transition={{ delay: 0.7, duration: 0.9 }} className="h-2.5 rounded bg-white/70" />
            <motion.div initial={{ width: 0 }} whileInView={{ width: "46%" }} viewport={{ once: true }} transition={{ delay: 0.9, duration: 0.9 }} className="h-2.5 rounded bg-white/70" />
            <div className="h-1.5 w-[85%] rounded bg-white/15" /><div className="h-1.5 w-[60%] rounded bg-white/15" />
            <motion.div initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.5 }} className="mt-1 h-5 w-16 rounded-full bg-mint/90" />
            <div className="relative mt-2 h-14 overflow-hidden rounded-lg bg-gradient-to-br from-sky/30 via-violet/25 to-mint/30">
              <span className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
