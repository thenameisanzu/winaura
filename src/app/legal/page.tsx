import { pageMeta } from "@/lib/seo";
import { PRIVACY, TERMS } from "@/data/legal";
import { Legal } from "@/components/pages/Legal";

export const metadata = pageMeta("/legal");

export default function LegalPage() {
  return (
    <Legal
      groups={[
        {
          id: "privacy",
          eyebrow: "Privacy Policy",
          title: "Privacy Policy",
          intro: PRIVACY.intro,
          sections: PRIVACY.sections,
        },
        {
          id: "terms",
          eyebrow: "Terms of Service",
          title: "Terms of Service",
          intro: TERMS.intro,
          sections: TERMS.sections,
        },
      ]}
    />
  );
}
