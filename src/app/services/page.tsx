import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { SERVICES } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Glass } from "@/components/ui/Glass";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ServiceVisual } from "@/components/visuals";

export const metadata = pageMeta("/services");

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Digital capabilities for *modern* business."
        text="Whether you need a new website, stronger marketing, a clearer brand identity or more efficient workflows, we help you identify the right services and shape a practical way forward. You can engage our services individually or combine them to meet your requirements."
      />
      <Section className="!pt-4">
        <div className="container-x space-y-4 sm:space-y-6">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} y={30}>
              <Glass sheen className="overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]">
                <Link href={`/services/${s.slug}`} className={`group grid md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                  {/* copy (below image on mobile, side-by-side on iPad/desktop) */}
                  <div className="order-2 flex flex-col justify-between gap-10 p-7 sm:p-9 md:order-none lg:p-12">
                    <div>
                      <div className="flex items-start gap-4">
                        <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-fg/12 bg-gradient-to-br from-sky/15 via-fg/[0.04] to-[rgb(var(--orange))]/15 text-mint">
                          <ServiceIcon name={s.icon} className="h-5 w-5" />
                        </span>
                        <h2 className="h2 !text-[clamp(1.8rem,3.4vw,2.9rem)]">{s.title}</h2>
                      </div>
                      <p className="mt-4 max-w-md text-fg/55">{s.headline}</p>
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {s.items.slice(0, 4).map((it) => <li key={it.title} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-fg/65">{it.title}</li>)}
                        {s.items.length > 4 && <li className="px-2 py-1.5 text-xs text-mint">+{s.items.length - 4} more</li>}
                      </ul>
                    </div>
                    <span className="flex items-center gap-2 text-sm font-medium">
                      View service
                      <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-bg"><ArrowUpRight className="h-4 w-4" /></span>
                    </span>
                  </div>
                  {/* illustration (first on mobile, side-by-side on iPad/desktop) */}
                  <div className="order-1 relative min-h-[260px] border-b border-fg/10 bg-[radial-gradient(ellipse_at_50%_0%,rgb(255_255_255/.06),transparent_70%)] sm:min-h-[300px] md:order-none md:min-h-[320px] md:border-b-0 md:border-l lg:min-h-[340px]">
                    <ServiceVisual slug={s.slug} stacked />
                  </div>
                </Link>
              </Glass>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
