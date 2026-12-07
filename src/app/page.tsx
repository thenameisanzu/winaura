import { pageMeta } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { ServicesBento } from "@/components/home/ServicesBento";
import { Why } from "@/components/home/Why";
import { Audience } from "@/components/home/Audience";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = pageMeta("/");

// Home = composition of independent sections
export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesBento />
      <Why />
      <Audience />
      <CTABand />
    </>
  );
}
