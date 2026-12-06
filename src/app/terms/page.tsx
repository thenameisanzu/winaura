import { pageMeta } from "@/lib/seo";
import { TERMS } from "@/data/legal";
import { Legal } from "@/components/pages/Legal";

export const metadata = pageMeta("/terms");

export default function TermsPage() {
  return <Legal title="Terms of *Service*" intro={TERMS.intro} sections={TERMS.sections} />;
}
