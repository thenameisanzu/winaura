"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { EASE } from "@/lib/utils";

type Props = HTMLMotionProps<"div"> & { delay?: number; y?: number };

/** Scroll-in: GPU-composited fade + rise (no expensive blur repaints). */
export function Reveal({ delay = 0, y = 20, children, ...rest }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -50px 0px" }}
      transition={{ duration: 0.65, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
