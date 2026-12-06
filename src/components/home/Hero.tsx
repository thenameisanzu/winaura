import { HOME } from "@/data/content";
import { SERVICES } from "@/data/services";
import { Words } from "@/components/ui/Words";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Glass } from "@/components/ui/Glass";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { HeroVisual } from "@/components/three/HeroVisual";

/**
 * Home hero.
 *  Desktop: copy on the left, glass-W scene bleeding off the right edge.
 *  Mobile : scene on top, copy underneath (nothing overlaps the text).
 */
export function Hero() {
  return (
    <section className="relative overflow-x-clip">
      {/* 3D / visual layer */}
      <div className="relative h-[42svh] min-h-[290px] pt-16 lg:absolute lg:inset-y-0 lg:left-[42%] lg:right-0 lg:h-auto lg:min-h-0 lg:pt-0 lg:[-webkit-mask-image:linear-gradient(to_right,transparent,#000_26%)] lg:[mask-image:linear-gradient(to_right,transparent,#000_26%)]">
        <HeroVisual className="h-full w-full" />
      </div>

      {/* copy */}
      <div className="container-x relative z-10 pb-28 pt-2 lg:flex lg:min-h-svh-safe lg:items-center lg:pb-10 lg:pt-24">
        <div className="max-w-[38rem]">
          <Reveal y={10}>
            <Glass className="inline-flex items-center gap-3 rounded-full py-2 pl-3 pr-4 text-[12px] text-fg/80">
              <span className="relative grid h-2 w-2 place-items-center">
                <span className="absolute h-2 w-2 animate-pulse-dot rounded-full bg-mint" />
                <span className="h-2 w-2 rounded-full bg-mint" />
              </span>
              Digital solutions · India &amp; worldwide
            </Glass>
          </Reveal>

          <Words as="h1" immediate delay={0.15} text="Your Partner in *Digital Progress.*" className="h1 mt-7" />

          <Reveal delay={0.6}>
            <p className="mt-7 text-xl font-medium tracking-[-0.02em] text-fg/90 sm:text-2xl">{HOME.subtitle}</p>
            <p className="lead mt-4 max-w-xl">{HOME.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3 sm:gap-4">
              <Button href="/services">Explore Our Services</Button>
              <Button href="/contact" variant="glass">Discuss Your Project</Button>
            </div>

            {/* capability chips */}
            <div className="mt-10 flex flex-wrap items-center gap-2">
              {SERVICES.map((s) => (
                <span key={s.slug} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[12px] text-fg/65">
                  <ServiceIcon name={s.icon} className="h-3.5 w-3.5 text-mint" /> {s.short}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
