"use client";

import { motion } from "framer-motion";

/**
 * template.tsx re-mounts on every navigation, giving each page a soft
 * fade-up entrance (a lightweight page transition).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
