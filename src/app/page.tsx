import { pageMeta } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { ServicesBento } from "@/components/home/ServicesBento";
import { Why } from "@/components/home/Why";
import { ProcessScroll } from "@/components/home/ProcessScroll";
import { Audience } from "@/components/home/Audience";
import { InsightsPreview } from "@/components/home/InsightsPreview";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = pageMeta("/");

// Home = composition of independent sections
export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesBento />
      <Why />
      <div className="py-10 lg:py-0"><ProcessScroll /></div>
      <Audience />
      <InsightsPreview />
      <CTABand />
    </>
  );
}
