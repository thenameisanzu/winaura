import type { Metadata, Viewport } from "next";
// Self-hosted fonts (bundled via npm – no external font requests)
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { SITE } from "@/data/site";
import { SEO } from "@/data/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileDock } from "@/components/layout/MobileDock";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Backdrop } from "@/components/ui/Backdrop";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SEO["/"].title, template: "%s" },
  description: SEO["/"].description,
  applicationName: SITE.name,
  openGraph: { siteName: SITE.name, type: "website", locale: "en_IN" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05080d",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // lets the bottom dock respect iPhone safe areas
};

// Organisation structured data (SEO)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.legalName,
  url: SITE.url,
  email: SITE.email,
  telephone: SITE.phone,
  address: { "@type": "PostalAddress", streetAddress: "Christuraj Grande, Kottaramattam, Pala", addressLocality: "Kottayam", addressRegion: "Kerala", addressCountry: "IN" },
  slogan: SITE.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch(e){}`,
          }}
        />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-bg">
          Skip to content
        </a>
        <Backdrop />
        <SmoothScroll />
        <ScrollProgress />
        <Header />
        <main id="main" className="relative z-10">{children}</main>
        <Footer />
        <MobileDock />
      </body>
    </html>
  );
}
