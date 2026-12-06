import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { WORK } from "@/data/work";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Glass } from "@/components/ui/Glass";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = pageMeta("/work");

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title="Digital projects & *demonstrations.*"
        text="Selected client work, concept projects and demonstrations across websites, branding, digital marketing and technology. Concept and demonstration projects are clearly labelled, and client work is published only with permission."
      />

      <Section className="!pt-4">
        <div className="container-x">
          {WORK.length > 0 ? (
            // Populated from src/data/work.ts
            <div className="grid gap-4 md:grid-cols-2">
              {WORK.map((w, i) => (
                <Reveal key={w.title} delay={(i % 2) * 0.1}>
                  <Glass sheen className="overflow-hidden rounded-[2rem]">
                    <a href={w.href} target={w.href ? "_blank" : undefined} rel="noopener noreferrer" className="group block">
                      {w.image && (
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <Image src={w.image} alt={w.title} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                        </div>
                      )}
                      <div className="p-7">
                        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-fg/50">
                          <span>{w.category}</span><span className="rounded-full border border-white/15 px-3 py-1">{w.kind}</span>
                        </div>
                        <h2 className="mt-5 flex items-center justify-between gap-4 text-2xl font-medium tracking-[-0.03em]">{w.title} <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></h2>
                        <p className="mt-3 text-fg/55">{w.description}</p>
                      </div>
                    </a>
                  </Glass>
                </Reveal>
              ))}
            </div>
          ) : (
            // Honest "in preparation" state – blank browser frames
            <div className="grid gap-4 md:grid-cols-3">
              {["Website", "Branding", "Digital marketing"].map((c, i) => (
                <Reveal key={c} delay={i * 0.1}>
                  <Glass className="rounded-[2rem] p-5">
                    <div className="inner overflow-hidden bg-bg/40">
                      <div className="flex gap-1.5 border-b border-white/10 px-3 py-2.5"><i className="h-2 w-2 rounded-full bg-white/20" /><i className="h-2 w-2 rounded-full bg-white/20" /><i className="h-2 w-2 rounded-full bg-white/20" /></div>
                      <div className="relative h-44 overflow-hidden">
                        <span className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />
                      </div>
                    </div>
                    <div className="px-2 pb-2 pt-6">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mint">{c}</p>
                      <p className="mt-2 text-xl font-medium tracking-[-0.02em]">Case study in preparation</p>
                      <p className="mt-1.5 text-sm text-fg/50">We&apos;re preparing selected projects for publication.</p>
                    </div>
                  </Glass>
                </Reveal>
              ))}
            </div>
          )}

          <Reveal>
            <div className="mt-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <p className="max-w-xl text-lg text-fg/60">Want to see relevant examples for your industry? Get in touch and we&apos;ll share what&apos;s suitable.</p>
              <Button href="/contact">Discuss Your Project</Button>
            </div>
          </Reveal>
        </div>
      </Section>
      <CTABand />
    </>
  );
}
