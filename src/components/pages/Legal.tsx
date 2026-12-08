import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Glass } from "@/components/ui/Glass";
import type { LegalSection } from "@/data/legal";

export interface LegalGroup {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}

/** Combined single-page layout for Privacy Policy and Terms of Service. */
export function Legal({ groups }: { groups: LegalGroup[] }) {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy & *Terms of Service*"
        text="How Winaura Technologies LLP handles personal information responsibly and the terms that apply to using this website."
      />

      <Section className="!pt-0">
        <div className="container-x max-w-4xl">
          {/* Quick-jump section pills */}
          <div className="mb-12 flex flex-wrap gap-3">
            {groups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-fg/85 transition-colors hover:border-mint/40 hover:text-fg"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                {group.eyebrow}
              </a>
            ))}
          </div>

          <div className="space-y-20">
            {groups.map((group, groupIdx) => (
              <section
                key={group.id}
                id={group.id}
                className="scroll-mt-28"
              >
                <div className="mb-8 border-b border-fg/10 pb-6">
                  <p className="label">0{groupIdx + 1} · {group.eyebrow}</p>
                  <h2 className="h2 mt-3">{group.title}</h2>
                  <p className="mt-4 max-w-2xl leading-relaxed text-fg/70">{group.intro}</p>
                </div>

                <div className="space-y-3">
                  {group.sections.map((s, i) => (
                    <Glass key={s.heading} className="rounded-[1.75rem] p-7 sm:p-9">
                      <h3 className="flex items-baseline gap-4 text-xl font-medium tracking-[-0.02em] sm:text-2xl">
                        <span className="font-mono text-xs text-mint">0{i + 1}</span>
                        {s.heading}
                      </h3>
                      <p className="mt-4 leading-relaxed text-fg/65">{s.text}</p>
                    </Glass>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
