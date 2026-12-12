"use client";

import { motion } from "framer-motion";
import { Glass } from "./Glass";
import { Reveal } from "./Reveal";
import { Words } from "./Words";
import { Button } from "./Button";

/** Closing call-to-action: one big glass slab with a breathing horizon glow. */
export function CTABand({
  title = "Let's talk about your *next* project.",
  text = "Planning a website, strengthening your digital marketing, developing a brand or exploring AI and automation? Let us know what you want to achieve.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative px-4 pb-14 pt-6 sm:px-8 sm:pb-20 sm:pt-8 lg:pb-24">
      <Reveal>
        <Glass strong className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:rounded-[2.75rem] sm:px-12 sm:py-24 lg:py-28">
          {/* animated horizon glow */}
          <motion.div
            aria-hidden
            animate={{ opacity: [0.65, 1, 0.65], scale: [0.98, 1.04, 0.98] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3"
            style={{
              background:
                "radial-gradient(ellipse 65% 100% at 50% 110%, rgb(var(--mint) / .18), rgb(var(--cyan) / .12) 45%, rgb(var(--orange) / .08) 68%, transparent 80%)",
            }}
          />
          <p className="label relative">Start a conversation</p>
          <Words text={title} className="h2 relative mx-auto mt-7 max-w-3xl" />
          <p className="lead relative mx-auto mt-6 max-w-xl">{text}</p>
          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Button href="/contact">Discuss Your Project</Button>
            <Button href="/packages" variant="glass">Request a Quote</Button>
          </div>
        </Glass>
      </Reveal>
    </section>
  );
}
