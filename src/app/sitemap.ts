import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { SERVICES } from "@/data/services";
import { INSIGHTS } from "@/data/insights";

// XML sitemap generated from the same data that drives the pages.
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", "/about", "/services", "/packages", "/expertise", "/approach", "/work", "/insights", "/faq", "/contact", "/privacy", "/terms"];
  const paths = [
    ...staticPaths,
    ...SERVICES.map((s) => `/services/${s.slug}`),
    ...INSIGHTS.map((i) => `/insights/${i.slug}`),
  ];
  return paths.map((p) => ({ url: `${SITE.url}${p}`, lastModified: new Date(), priority: p === "/" ? 1 : 0.7 }));
}
