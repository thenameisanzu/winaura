import { pageMeta } from "@/lib/seo";
import { PRIVACY } from "@/data/legal";
import { Legal } from "@/components/pages/Legal";

export const metadata = pageMeta("/privacy");

export default function PrivacyPage() {
  return <Legal title="Privacy *Policy*" intro={PRIVACY.intro} sections={PRIVACY.sections} />;
}
