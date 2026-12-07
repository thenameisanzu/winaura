import Image from "next/image";
import Link from "next/link";
import { HOME } from "@/data/content";
import { SERVICES } from "@/data/services";
import { Words } from "@/components/ui/Words";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Glass } from "@/components/ui/Glass";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

/**
 * Home hero.
 * Preserves the exact copy and 100svh viewport fit across mobile, iPad, and desktop,
 * layered over a single unified glassmorphic background image connecting Web, Brand & Social.
 */
export function Hero() {
  return (
    <section className="relative overflow-x-clip">
      {/* Single unified glassmorphism background image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Desktop & Tablet (md+): full-bleed widescreen */}
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="hidden object-cover object-center opacity-85 mix-blend-screen [mask-image:radial-gradient(ellipse_95%_88%_at_50%_48%,#000_55%,transparent_100%)] md:block [.light_&]:!hidden"
        />
        <Image
          src="/images/winauraimg-light/hero-bg.jpg"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="hidden object-cover object-center opacity-90 mix-blend-multiply [mask-image:radial-gradient(ellipse_95%_88%_at_50%_48%,#000_55%,transparent_100%)] md:[.light_&]:block"
        />

        {/* Mobile (< md): fit full 16:9 composition cleanly above/behind copy without cropping left/right */}
        <div className="relative mx-auto mt-16 aspect-[16/9] w-[112%] -translate-x-[5.5%] md:hidden">
          <Image
            src="/images/hero-bg.jpg"
            alt=""
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-contain object-center opacity-95 mix-blend-screen [mask-image:radial-gradient(ellipse_92%_86%_at_50%_48%,#000_55%,transparent_100%)] [.light_&]:hidden"
          />
          <Image
            src="/images/winauraimg-light/hero-bg.jpg"
            alt=""
            fill
            priority
            unoptimized
            sizes="100vw"
            className="hidden object-contain object-center opacity-95 mix-blend-multiply [mask-image:radial-gradient(ellipse_92%_86%_at_50%_48%,#000_55%,transparent_100%)] [.light_&]:block"
          />
        </div>

        {/* Soft center readability scrim + seamless bottom fade */}
        <div className="absolute inset-0 hidden bg-[radial-gradient(ellipse_60%_50%_at_50%_48%,rgb(var(--bg)/0.68)_0%,transparent_100%)] md:block [.light_&]:bg-[radial-gradient(ellipse_56%_48%_at_50%_48%,rgb(var(--bg)/0.75)_0%,transparent_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="container-x relative z-10 flex min-h-svh-safe flex-col items-center justify-center pb-[calc(6.25rem+var(--safe-bottom))] pt-44 text-center sm:pb-28 sm:pt-48 md:pt-28 lg:pb-16 lg:pt-28">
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
          className="h1 mt-5 max-w-4xl sm:mt-7"
        />

        <Reveal delay={0.45} className="flex flex-col items-center">
          <p className="mt-4 max-w-2xl text-lg font-medium tracking-[-0.02em] text-fg/90 sm:mt-6 sm:text-2xl">
            {HOME.subtitle}
          </p>
          <p className="mt-3 max-w-2xl text-[0.95rem] leading-[1.6] text-fg/65 sm:mt-4 sm:text-[1.12rem] sm:leading-[1.65]">
            {HOME.intro}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-8 sm:gap-4">
            <Button href="/services">Explore Our Services</Button>
            <Button href="/contact" variant="glass">Discuss Your Project</Button>
          </div>

          {/* capability chips */}
          <div className="mt-7 flex max-w-3xl flex-wrap items-center justify-center gap-1.5 sm:mt-10 sm:gap-2">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-fg/12 bg-fg/[0.04] px-3 py-1 text-[11px] text-fg/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/45 hover:bg-fg/[0.08] hover:text-fg sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[12px]"
              >
                <ServiceIcon name={s.icon} className="h-3 w-3 text-mint sm:h-3.5 sm:w-3.5" /> {s.short}
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
