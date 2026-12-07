"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/utils";

type Props = {
  /** Wrap words in *asterisks* to render them with the luminous gradient. */
  text: string;
  className?: string;
  delay?: number;
  immediate?: boolean; // animate on load rather than on scroll
  as?: "h1" | "h2" | "h3" | "p" | "div";
};

/** Headline reveal: words rise out of a mask with a slight blur, staggered. */
export function Words({ text, className, delay = 0, immediate = false, as = "h2" }: Props) {
  const Tag = motion[as] as typeof motion.h2;

  const tokens: { word: string; accent: boolean }[] = [];
  let accent = false;
  text.split(/(\*)/).forEach((chunk) => {
    if (chunk === "*") { accent = !accent; return; }
    chunk.split(/\s+/).filter(Boolean).forEach((word) => tokens.push({ word, accent }));
  });

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.055, delayChildren: delay } } };
  const word = {
    hidden: { y: "105%", opacity: 0, filter: "blur(8px)" },
    show: { y: "0%", opacity: 1, filter: "blur(0px)", transition: { duration: 0.95, ease: EASE } },
  };

  return (
    <Tag
      className={className}
      variants={container}
      initial="hidden"
      {...(immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -60px 0px" } })}
      aria-label={text.replace(/\*/g, "")}
    >
      {tokens.map((t, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.24em] -mb-[0.24em] align-top" aria-hidden>
          <motion.span variants={word} className={"inline-block " + (t.accent ? "text-grad" : "")}>
            {t.word}
            {i < tokens.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
