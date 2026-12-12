import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOME } from "@/data/content";
import { SERVICES } from "@/data/services";
import { Section, SectionHead } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { Glass } from "@/components/ui/Glass";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ServiceVisual } from "@/components/visuals";

// Column spans on large screens: 7+5 / 4+4+4 / 12
const SPAN = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-12"];

/** Home "What we do": a bento of six glass tiles, each with a live illustration. */
export function ServicesBento() {
  return (
    <Section className="pt-8 sm:pt-10 lg:pt-12">
      <div className="container-x">
        <SectionHead>
          <Reveal><p className="label">What we do</p></Reveal>
          <Words text="Digital solutions shaped *around* your business." className="h2 mt-6" />
          <Reveal delay={0.15}><p className="lead mt-6 max-w-2xl">{HOME.shaped}</p></Reveal>
        </SectionHead>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {SERVICES.map((s, i) => {
            const wide = i === SERVICES.length - 1;
            return (
              <Reveal key={s.slug} delay={(i % 3) * 0.08} className={SPAN[i]}>
                <Glass sheen className="h-full rounded-[2rem]">
                  <Link href={`/services/${s.slug}`} className={`group flex h-full flex-col ${wide ? "lg:flex-row-reverse" : ""}`}>
                    {/* illustration */}
                    <div className={`relative h-[240px] shrink-0 overflow-hidden rounded-t-[2rem] sm:h-[260px] ${wide ? "lg:h-auto lg:min-h-[300px] lg:flex-1 lg:rounded-l-none lg:rounded-r-[2rem]" : ""}`}>
                      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgb(255_255_255/.07),transparent_70%)]" />
                      <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]">
                        <ServiceVisual slug={s.slug} />
                      </div>
                    </div>
                    {/* copy */}
                    <div className={`flex flex-1 flex-col justify-between gap-8 p-6 sm:p-8 ${wide ? "lg:max-w-[420px]" : ""}`}>
                      <div>
                        <div className="flex items-start gap-3.5">
                          <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-fg/12 bg-gradient-to-br from-sky/15 via-fg/[0.04] to-[rgb(var(--orange))]/15 text-mint">
                            <ServiceIcon name={s.icon} className="h-5 w-5" />
                          </span>
                          <h3 className="h3">{s.short}</h3>
                        </div>
                        <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-fg/55">{s.summary}</p>
                      </div>
                      <span className="flex items-center gap-2 text-sm font-medium text-fg/80">
                        Explore
                        <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/5 transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-bg">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </span>
                    </div>
                  </Link>
                </Glass>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
