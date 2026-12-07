"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const SERVICE_IMAGES: Record<
  string,
  { src: string; lightSrc: string; alt: string; delay: number }
> = {
  "website-development": {
    src: "/images/hero-web.jpg",
    lightSrc: "/images/winauraimg-light/hero-web.jpg",
    alt: "Website design and development showcase",
    delay: 0,
  },
  "digital-marketing": {
    src: "/images/service-marketing.jpg",
    lightSrc: "/images/winauraimg-light/service-marketing.jpg",
    alt: "Digital marketing and campaign growth analytics",
    delay: 0.6,
  },
  "seo-social-media": {
    src: "/images/service-seo-social.jpg",
    lightSrc: "/images/winauraimg-light/service-seo-social.jpg",
    alt: "SEO search ranking and social media engagement",
    delay: 1.2,
  },
  "branding-graphic-design": {
    src: "/images/service-branding.jpg",
    lightSrc: "/images/winauraimg-light/service-branding.jpg",
    alt: "Corporate branding, vector design and visual identity",
    delay: 1.8,
  },
  "digital-publishing": {
    src: "/images/service-publishing.jpg",
    lightSrc: "/images/winauraimg-light/service-publishing.jpg",
    alt: "Digital publishing, e-books and interactive magazines",
    delay: 0.9,
  },
  "ai-solutions": {
    src: "/images/hero-ai.jpg",
    lightSrc: "/images/winauraimg-light/hero-ai.jpg",
    alt: "AI solutions and intelligent workflow automation",
    delay: 1.5,
  },
};

/**
 * Renders an animated, theme-matched 3D visual for each service card
 * (swapping between Dark Mode and Light Mode image sets).
 */
export function ServiceVisual({
  slug,
  stacked,
}: {
  slug: string;
  stacked?: boolean;
}) {
  const item = SERVICE_IMAGES[slug];
  if (!item) return null;

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#090b10] [.light_&]:bg-[#f7f9fc] ${
        stacked ? "min-h-[220px]" : ""
      }`}
    >
      {/* Subtle ambient glow behind visual */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.65, 0.35], scale: [0.96, 1.06, 0.96] }}
        transition={{
          duration: 6,
          delay: item.delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(142,197,252,0.18),rgba(243,166,120,0.08)_50%,transparent_75%)]"
      />

      {/* Gently floating 3D artwork (Dark & Light sets) */}
      <motion.div
        animate={{
          y: [0, -5, 0],
        }}
        transition={{
          duration: 7.5,
          delay: item.delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative h-full w-full"
      >
        <Image
          src={item.src}
          alt={item.alt}
          fill
          quality={85}
          sizes="(max-width: 1024px) 92vw, 45vw"
          className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03] [.light_&]:hidden"
        />
        <Image
          src={item.lightSrc}
          alt={item.alt}
          fill
          quality={85}
          sizes="(max-width: 1024px) 92vw, 45vw"
          className="hidden object-cover object-center transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03] [.light_&]:block"
        />
      </motion.div>

      {/* Subtle light sweep on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
      />

      {/* Seamless edge fade into the glass card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#090b10]/80 to-transparent [.light_&]:from-[#f7f9fc]/75"
      />
    </div>
  );
}
