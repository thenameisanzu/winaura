import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { AI_LEARNING, SERVICES, getService } from "@/data/services";
import { SITE } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { Button } from "@/components/ui/Button";
import { Glass } from "@/components/ui/Glass";
import { ServiceVisual } from "@/components/visuals";
import { ServiceIconGradientDefs, ServiceItemIcon } from "@/components/ui/ServiceItemIcon";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return pageMeta(`/services/${slug}`);
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const i = SERVICES.findIndex((s) => s.slug === slug);
  const next = SERVICES[(i + 1) % SERVICES.length];
  const isAI = slug === "ai-solutions";

  return (
    <>
      <PageHero
        eyebrow={service.short}
        title={service.headline}
        text={service.description}
        aside={
          <Glass strong className="relative h-[300px] overflow-hidden rounded-[2rem] sm:h-[360px]">
            <ServiceVisual slug={slug} stacked />
          </Glass>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Discuss Your Project</Button>
          <Button href="/services" variant="glass">All services</Button>
        </div>
      </PageHero>

      {/* What's included */}
      <Section className="!pt-6">
        <ServiceIconGradientDefs />
        <div className="container-x">
          <Reveal><p className="label">{isAI ? "What we offer" : "What's included"}</p></Reveal>
          <div className={`mt-8 grid gap-4 ${isAI ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
            {service.items.map((it, n) => (
              <Reveal key={it.title} delay={(n % 3) * 0.07} y={22}>
                <Glass sheen className="group h-full rounded-[1.5rem]">
                  <div className="flex h-full min-h-[150px] flex-col justify-between gap-6 p-6 sm:p-7">
                    <ServiceItemIcon title={it.title} />
                    <div>
                      <h3 className="text-xl font-medium leading-snug tracking-[-0.025em] sm:text-[1.35rem]">{it.title}</h3>
                      {it.text && <p className="mt-2.5 text-[0.95rem] leading-relaxed text-fg/55">{it.text}</p>}
                    </div>
                  </div>
                </Glass>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* AI-only: learning + book */}
      {isAI && (
        <Section className="!pt-0">
          <div className="container-x grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal><p className="label">Learning</p></Reveal>
              <Words text="AI *knowledge* and learning" className="h2 mt-6" />
              <Reveal delay={0.15}><p className="lead mt-6 max-w-xl">{AI_LEARNING.text}</p></Reveal>
            </div>
            <Reveal delay={0.2} className="lg:col-span-6">
              <Glass strong className="rounded-[2rem] p-6 sm:p-8">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-7">
                  <div className="relative mx-auto aspect-[2/3] w-40 shrink-0 overflow-hidden rounded-2xl border border-fg/15 bg-[#090b10] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)] sm:mx-0 sm:w-44">
                    <Image
                      src="/images/ai-book-cover.jpg"
                      alt={AI_LEARNING.book.title}
                      fill
                      quality={88}
                      sizes="180px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <BookOpen className="h-7 w-7 text-mint" strokeWidth={1.4} />
                    <p className="mt-4 text-xl font-medium leading-tight tracking-[-0.03em] sm:text-2xl">{AI_LEARNING.book.title}</p>
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg/50">by {AI_LEARNING.book.author} · {AI_LEARNING.book.publisher}</p>
                    <p className="mt-4 text-sm leading-relaxed text-fg/65 sm:text-[0.95rem]">{AI_LEARNING.book.text}</p>
                    {SITE.bookUrl && <div className="mt-6"><Button href={SITE.bookUrl} external>Get the book</Button></div>}
                  </div>
                </div>
              </Glass>
            </Reveal>
          </div>
        </Section>
      )}

      {/* Packages teaser */}
      {slug === "website-development" && (
        <Section className="!pt-0">
          <div className="container-x">
            <Glass className="flex flex-col items-start justify-between gap-8 rounded-[2rem] p-8 sm:p-12 lg:flex-row lg:items-center">
              <Words text="Standard, Premium and Enterprise *packages.*" className="h2 max-w-2xl !text-[clamp(1.8rem,3.6vw,3rem)]" />
              <Button href="/packages">View packages</Button>
            </Glass>
          </div>
        </Section>
      )}

      {/* Next service */}
      <div className="container-x pb-6">
        <Reveal>
          <Glass sheen className="rounded-[2rem]">
            <Link href={`/services/${next.slug}`} className="group flex items-center justify-between gap-6 p-7 sm:p-10">
              <div>
                <p className="label">Next service</p>
                <p className="mt-4 text-[clamp(1.6rem,4vw,3.2rem)] font-medium leading-none tracking-[-0.04em]">{next.short}</p>
              </div>
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-bg sm:h-16 sm:w-16"><ArrowUpRight className="h-6 w-6" /></span>
            </Link>
          </Glass>
        </Reveal>
      </div>
    </>
  );
}
