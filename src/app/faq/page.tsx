import { pageMeta } from "@/lib/seo";
import { FAQS } from "@/data/content";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Glass } from "@/components/ui/Glass";
import { Accordion } from "@/components/ui/Accordion";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = pageMeta("/faq");

export default function FaqPage() {
  // FAQ structured data (rich results)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow="FAQ" title="Working with *Winaura* Technologies." />
      <Section className="!pt-4">
        <div className="container-x max-w-5xl">
          <Accordion items={FAQS} />
          <Reveal>
            <Glass strong className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[2rem] p-8 sm:flex-row sm:items-center sm:p-10">
              <div>
                <h2 className="h3">Still have a question?</h2>
                <p className="mt-2 max-w-lg text-fg/55">Every business has its own goals, challenges and opportunities. If you have a question that is not covered here, contact us to discuss your requirements.</p>
              </div>
              <Button href="/contact">Contact us</Button>
            </Glass>
          </Reveal>
        </div>
      </Section>
      <CTABand />
    </>
  );
}
