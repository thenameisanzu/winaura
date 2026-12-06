"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

/** Search results list where "your" listing climbs to the top. (Illustrative.) */
export function SeoVisual() {
  const [mineFirst, setMineFirst] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setMineFirst((v) => !v), 2800);
    return () => clearInterval(id);
  }, []);

  const rows = [
    { id: "a", domain: "competitor-one.com", mine: false },
    { id: "me", domain: "yourbrand.com", mine: true },
    { id: "c", domain: "competitor-two.com", mine: false },
  ];
  const ordered = mineFirst ? [rows[1], rows[0], rows[2]] : rows;

  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-3 p-5 sm:p-6">
      <div className="inner flex items-center gap-2 bg-bg/40 px-3 py-2.5 text-[11px] text-fg/70">
        <Search className="h-3.5 w-3.5 text-fg/45" /> best digital agency
        <span className="ml-0.5 inline-block h-3 w-px animate-caret bg-mint" />
      </div>
      <div className="space-y-2">
        {ordered.map((r) => (
          <motion.div
            key={r.id}
            layout
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className={`rounded-xl border p-3 ${r.mine ? "border-mint/40 bg-mint/[0.06] shadow-[0_0_20px_-10px_rgb(var(--mint)/.35)]" : "border-white/10 bg-white/[0.04]"}`}
          >
            <p className={`font-mono text-[9.5px] ${r.mine ? "text-mint" : "text-fg/45"}`}>{r.domain}</p>
            <div className={`mt-1.5 h-2 w-[70%] rounded ${r.mine ? "bg-white/80" : "bg-white/30"}`} />
            <div className="mt-1.5 h-1.5 w-[90%] rounded bg-white/12" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
