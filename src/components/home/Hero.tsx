import Image from "next/image";
import { HOME } from "@/data/content";
import { Words } from "@/components/ui/Words";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Glass } from "@/components/ui/Glass";

/**
 * Home hero.
 * Desktop/Tablet (md+): centered 100svh editorial layout over the unified glassmorphism backdrop.
 * Mobile (< md): Option 3 — Dual-corner atmospheric 3D blend framing the centered copy.
 */
export function Hero() {
  return (
    <section className="relative overflow-x-clip">
      {/* Desktop & Tablet (md+) full-bleed unified glassmorphism background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden md:block"
      >
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center opacity-85 mix-blend-screen [mask-image:radial-gradient(ellipse_95%_88%_at_50%_48%,#000_55%,transparent_100%)] [.light_&]:hidden"
        />
        <Image
          src="/images/winauraimg-light/hero-bg.jpg"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="hidden object-cover object-center opacity-90 mix-blend-multiply [mask-image:radial-gradient(ellipse_95%_88%_at_50%_48%,#000_55%,transparent_100%)] [.light_&]:block"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_48%,rgb(var(--bg)/0.68)_0%,transparent_100%)] [.light_&]:bg-[radial-gradient(ellipse_56%_48%_at_50%_48%,rgb(var(--bg)/0.75)_0%,transparent_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent" />
      </div>

      {/* Mobile (< md) Option 3: Dual-corner atmospheric blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden md:hidden"
      >
        {/* Top-right corner visual */}
        <div className="absolute -right-8 top-10 h-64 w-64">
          <Image
            src="/images/hero-aura.jpg"
            alt=""
            fill
            priority
            unoptimized
            sizes="260px"
            className="object-cover object-center opacity-80 mix-blend-screen [mask-image:radial-gradient(circle_at_55%_45%,#000_22%,transparent_74%)] [.light_&]:hidden"
          />
          <Image
            src="/images/winauraimg-light/hero-aura.jpg"
            alt=""
            fill
            priority
            unoptimized
            sizes="260px"
            className="hidden object-cover object-center opacity-85 mix-blend-multiply [mask-image:radial-gradient(circle_at_55%_45%,#000_22%,transparent_74%)] [.light_&]:block"
          />
        </div>

        {/* Bottom-left corner visual */}
        <div className="absolute -left-10 bottom-14 h-60 w-72">
          <Image
            src="/images/hero-web.jpg"
            alt=""
            fill
            priority
            unoptimized
            sizes="290px"
            className="object-cover object-center opacity-75 mix-blend-screen [mask-image:radial-gradient(circle_at_45%_55%,#000_22%,transparent_74%)] [.light_&]:hidden"
          />
          <Image
            src="/images/winauraimg-light/hero-web.jpg"
            alt=""
            fill
            priority
            unoptimized
            sizes="290px"
            className="hidden object-cover object-center opacity-80 mix-blend-multiply [mask-image:radial-gradient(circle_at_45%_55%,#000_22%,transparent_74%)] [.light_&]:block"
          />
        </div>

        {/* Soft center readability scrim */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_55%_at_50%_50%,rgb(var(--bg)/0.7)_0%,transparent_100%)]" />
      </div>

      <div className="container-x relative z-10 flex min-h-svh-safe flex-col items-center justify-evenly pb-[calc(6.75rem+var(--safe-bottom))] pt-24 text-center sm:pb-28 sm:pt-28 md:justify-center lg:pb-16 lg:pt-28">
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
          className="h1 mt-4 max-w-4xl sm:mt-6"
        />

        <Reveal delay={0.45} className="flex flex-col items-center">
          <p className="mt-2 max-w-2xl text-[1.08rem] font-medium tracking-[-0.02em] text-fg/90 sm:mt-4 sm:text-2xl">
            {HOME.subtitle}
          </p>
          <p className="mt-5 max-w-xl text-[0.95rem] leading-[1.7] text-fg/68 sm:mt-5 sm:max-w-2xl sm:text-[1.12rem] sm:leading-[1.65]">
            {HOME.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:mt-9 sm:gap-4">
            <Button href="/services">Explore Our Services</Button>
            <Button href="/contact" variant="glass">Discuss Your Project</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
