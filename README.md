# Winaura Technologies – Website (Next.js 15)

Premium multipage agency site: Next.js 15 (App Router), Tailwind CSS, Framer Motion, Lenis smooth scroll, and a WebGL glass hero (three.js / react-three-fiber).
Design language: midnight canvas + liquid-glass surfaces. The hero 3D scene loads lazily and falls back to a static SVG on reduced-motion / no-WebGL devices.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where to edit
- `src/data/site.ts` – contact details, navigation, **book URL** (`bookUrl`, button appears once set)
- `src/data/content.ts` – home/about/packages/expertise/FAQ copy
- `src/data/services.ts` – the 6 services (cards + detail pages)
- `src/data/insights.ts` – articles (add an object = new page + sitemap entry)
- `src/data/work.ts` – Selected Work (empty = "in preparation" state; label concept projects, publish client work only with permission)
- `src/data/seo.ts` – page titles & meta descriptions
- `src/components/layout/Logo.tsx` – **replace with the approved Winaura logo**
- `src/app/globals.css` – colour tokens (`--mint`, `--cyan`, `--violet`) and the `.glass` surface
- `src/components/three/HeroScene.tsx` – the 3D glass W (material, lights, light-wall texture)
- `src/components/visuals/` – animated illustrations for each service

## Enquiry form email (required before going live)
Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `ENQUIRY_TO`, `ENQUIRY_FROM` (free account at resend.com).
Without the key, dev mode only logs enquiries to the console; production returns an error so no lead is silently lost.
Add the same variables in Vercel → Project Settings → Environment Variables.

## Before launch (from the content brief)
- Legal review of Privacy Policy and Terms (`src/data/legal.ts`).
- Add cookie/consent controls if analytics or ad tags are added (none are included).
- Confirm package prices and set `NEXT_PUBLIC_SITE_URL`.
