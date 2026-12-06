import type { Metadata } from "next";
import { SEO } from "@/data/seo";
import { SITE } from "@/data/site";

// Build page metadata (title, description, canonical, OG) from the SEO table.
export function pageMeta(path: string, override?: { title?: string; description?: string }): Metadata {
  const base = SEO[path] ?? { title: SITE.name, description: "" };
  const title = override?.title ?? base.title;
  const description = override?.description ?? base.description;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE.name, type: "website", locale: "en_IN" },
    twitter: { card: "summary_large_image", title, description },
  };
}
