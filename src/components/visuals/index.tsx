import { AiVisual } from "./AiVisual";
import { BrandVisual } from "./BrandVisual";
import { MarketingVisual } from "./MarketingVisual";
import { PublishingVisual } from "./PublishingVisual";
import { SeoVisual } from "./SeoVisual";
import { WebVisual } from "./WebVisual";

// Maps a service slug to its animated illustration.
const MAP: Record<string, (p: { stacked?: boolean }) => React.JSX.Element> = {
  "website-development": WebVisual,
  "digital-marketing": MarketingVisual,
  "seo-social-media": SeoVisual,
  "branding-graphic-design": BrandVisual,
  "digital-publishing": PublishingVisual,
  "ai-solutions": AiVisual,
};

export function ServiceVisual({ slug, stacked }: { slug: string; stacked?: boolean }) {
  const V = MAP[slug];
  return V ? <V stacked={stacked} /> : null;
}
