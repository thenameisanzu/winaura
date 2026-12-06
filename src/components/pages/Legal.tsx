import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Glass } from "@/components/ui/Glass";
import type { LegalSection } from "@/data/legal";

/** Shared layout for Privacy Policy and Terms of Service. */
export function Legal({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} text={intro} />
      <Section className="!pt-0">
        <div className="container-x max-w-4xl space-y-3">
          {sections.map((s, i) => (
            <Glass key={s.heading} className="rounded-[1.75rem] p-7 sm:p-9">
              <h2 className="flex items-baseline gap-4 text-xl font-medium tracking-[-0.02em] sm:text-2xl">
                <span className="font-mono text-xs text-mint">0{i + 1}</span>{s.heading}
              </h2>
              <p className="mt-4 leading-relaxed text-fg/65">{s.text}</p>
            </Glass>
          ))}
        </div>
      </Section>
    </>
  );
}
