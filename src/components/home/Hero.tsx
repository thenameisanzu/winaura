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
 * Clean, centered editorial layout with zero decorative 3D clutter.
 */
export function Hero() {
  return (
    <section className="relative overflow-x-clip">
      <div className="container-x relative z-10 flex flex-col items-center pb-20 pt-36 text-center sm:pb-24 sm:pt-44 lg:min-h-[86svh] lg:justify-center lg:pb-20 lg:pt-36">
        <Reveal y={10}>
          <Glass className="inline-flex items-center gap-3 rounded-full py-2 pl-3.5 pr-4 text-[12px] text-fg/80">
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
          className="h1 mt-8 max-w-4xl"
        />

        <Reveal delay={0.45} className="flex flex-col items-center">
          <p className="mt-7 max-w-2xl text-xl font-medium tracking-[-0.02em] text-fg/90 sm:text-2xl">
            {HOME.subtitle}
          </p>
          <p className="lead mt-4 max-w-2xl">{HOME.intro}</p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Button href="/services">Explore Our Services</Button>
            <Button href="/contact" variant="glass">Discuss Your Project</Button>
          </div>

          {/* capability chips */}
          <div className="mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-2">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[12px] text-fg/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/45 hover:bg-white/[0.09] hover:text-fg"
              >
                <ServiceIcon name={s.icon} className="h-3.5 w-3.5 text-mint" /> {s.short}
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
