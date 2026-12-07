"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { HOME } from "@/data/content";
import { SERVICES } from "@/data/services";
import { Words } from "@/components/ui/Words";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Glass } from "@/components/ui/Glass";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

const HERO_SHOWCASE = [
  {
    title: "Web Development",
    tag: "Platforms & UI",
    src: "/images/hero-showcase-web.jpg",
    href: "/services/website-development",
    accent: "bg-sky",
    elevated: false,
    delay: 0,
  },
  {
    title: "Brand Identity",
    tag: "Visual Systems",
    src: "/images/hero-showcase-brand.jpg",
    href: "/services/branding-graphic-design",
    accent: "bg-[rgb(var(--orange))]",
    elevated: true,
    delay: 0.4,
  },
  {
    title: "Social Media Management",
    tag: "Reach & Growth",
    src: "/images/hero-showcase-social.jpg",
    href: "/services/seo-social-media",
    accent: "bg-mint",
    elevated: false,
    delay: 0.8,
  },
] as const;

/**
 * Home hero.
 * Centered editorial typography paired with an elevated 3-card Liquid-Glass
 * visual triptych showcasing Web Development, Brand Identity, and Social Media.
 */
export function Hero() {
  return (
    <section className="relative overflow-x-clip">
      {/* Ambient dual-tone aurora behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="animate-drift absolute left-1/2 top-12 h-80 w-[34rem] -translate-x-1/2 rounded-full bg-sky/15 blur-[120px]" />
        <div className="animate-drift-slow absolute left-1/2 top-44 h-72 w-[28rem] -translate-x-1/3 rounded-full bg-[rgb(var(--orange))]/12 blur-[120px]" />
      </div>

      <div className="container-x relative z-10 flex min-h-svh-safe flex-col items-center justify-center pb-[calc(6rem+var(--safe-bottom))] pt-28 text-center sm:pb-20 sm:pt-32 lg:pb-16 lg:pt-32">
        <Reveal y={10}>
          <Glass className="inline-flex items-center gap-2.5 rounded-full py-1.5 pl-3 pr-3.5 text-[11px] text-fg/80 sm:gap-3 sm:py-2 sm:pl-3.5 sm:pr-4 sm:text-[12px]">
            <span className="relative grid h-2 w-2 place-items-center">
              <span className="absolute h-2 w-2 animate-pulse-dot rounded-full bg-mint" />
              <span className="h-2 w-2 rounded-full bg-mint" />
            </span>
            Digital solutions · India &amp; worldwide
          </Glass>
        </Reveal>

        <Words
          as="h1"
          immediate
          delay={0.12}
          text="Your Partner in *Digital Progress.*"
          className="h1 mt-5 max-w-4xl sm:mt-6"
        />

        <Reveal delay={0.35} className="flex flex-col items-center">
          <p className="mt-4 max-w-2xl text-lg font-medium tracking-[-0.02em] text-fg/90 sm:mt-5 sm:text-xl">
            {HOME.subtitle}
          </p>
          <p className="mt-2.5 max-w-2xl text-[0.94rem] leading-[1.6] text-fg/65 sm:mt-3 sm:text-[1.03rem] sm:leading-[1.65]">
            {HOME.intro}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-7 sm:gap-4">
            <Button href="/services">Explore Our Services</Button>
            <Button href="/contact" variant="glass">Discuss Your Project</Button>
          </div>
        </Reveal>

        {/* 3-Card Liquid-Glass Triptych Showcase */}
        <Reveal delay={0.48} className="mt-10 w-full max-w-5xl sm:mt-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-end sm:gap-5">
            {HERO_SHOWCASE.map((item) => (
              <motion.div
                key={item.title}
                animate={{ y: [0, item.elevated ? -8 : -5, 0] }}
                transition={{
                  duration: 6.5,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={item.elevated ? "sm:-translate-y-3" : ""}
              >
                <Link
                  href={item.href}
                  className="glass glass-sheen group relative block overflow-hidden rounded-[1.75rem] p-2 text-left transition-all duration-500 hover:-translate-y-1.5"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.25rem] bg-[#090b10]">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      priority
                      unoptimized
                      sizes="(max-width: 640px) 92vw, 30vw"
                      className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090b10]/85 via-[#090b10]/15 to-transparent"
                    />
                    <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-2">
                      <div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#ffffff]/75">
                          <span className={`h-1.5 w-1.5 rounded-full ${item.accent}`} />
                          {item.tag}
                        </span>
                        <p className="mt-0.5 text-sm font-semibold tracking-tight text-[#ffffff]">
                          {item.title}
                        </p>
                      </div>
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#ffffff]/20 bg-[#ffffff]/10 text-[#ffffff] backdrop-blur-md transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </Reveal>

        {/* capability chips */}
        <Reveal delay={0.58} className="mt-7 flex max-w-3xl flex-wrap items-center justify-center gap-1.5 sm:mt-8 sm:gap-2">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-fg/12 bg-fg/[0.04] px-3 py-1 text-[11px] text-fg/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/45 hover:bg-fg/[0.08] hover:text-fg sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[12px]"
            >
              <ServiceIcon name={s.icon} className="h-3 w-3 text-mint sm:h-3.5 sm:w-3.5" /> {s.short}
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
