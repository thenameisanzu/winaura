import { pageMeta } from "@/lib/seo";
import { FAQS } from "@/data/content";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { FaqDirectory } from "@/components/faq/FaqDirectory";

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
        <div className="container-x">
          <FaqDirectory />
        </div>
      </Section>
    </>
  );
}
