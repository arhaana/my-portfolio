# Arhaana Pudke — Midnight AI Portfolio

A lightweight, static-export Next.js portfolio using TypeScript, Tailwind CSS v4 and one editable JSON content source.

## Stack
- Next.js 16.4.6 (stable release selected on 28 Nov 2026)
- React 19
- Tailwind CSS 4.3.5
- TypeScript
- App Router + static export
- Native IntersectionObserver for scroll reveal (no animation library)

## Requirements
- Node.js 20.9+
- npm 10+ recommended

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Build static website
```bash
npm run build
```
The static website is exported to `out/`. Upload the contents of `out/` to any static hosting provider.

## Edit all website content
Edit only `data/content.json` to update:
- Site title, description, canonical URL, email and social links
- Navigation and hero text
- About, skills, projects, experience, research and education
- Contact copy, footer and UI labels

Add/remove array items to add/remove projects, skills, experience entries, publications or education entries. Keep each project `id` unique. JSON must remain valid.

## Replace CV
Replace `public/assets/arhaana-cv.pdf` with your latest CV, keeping the same filename, or update the download link in `components/Header.tsx`.

## Images
Place compressed `.webp` assets in `public/images/`. Use descriptive filenames and alt text. This starter uses CSS-generated project art to avoid shipping large decorative images. Next image optimization is explicitly disabled (`images.unoptimized: true`) as requested. For static export, compress images before adding them.

## SEO / AI readability
- Metadata is generated from `data/content.json`.
- JSON-LD graph includes Person, WebSite, CreativeWork and ScholarlyArticle.
- Semantic headings, descriptive text, crawlable links and sitemap/robots files are included.
- Replace `https://www.arhaanapudke.com` in `data/content.json` with your real deployed domain before launch.
- Add a real social preview image (1200×630) and set `openGraph.images` in `app/layout.tsx` before launch.
- Structured data helps search engines understand the site; it does not guarantee an AI Overview or rich result.

## Performance notes
- Static export avoids server rendering at request time.
- Hero art is CSS/SVG, not a heavy background video.
- Scroll reveals use the browser's IntersectionObserver API and respect reduced-motion preferences.
- No large animation libraries or icon packages are included.
- Keep the hero text in the initial HTML and do not lazy-load it.
- Add `loading="lazy"` to any future below-the-fold `<img>` elements.

## Important before publishing
1. Confirm your domain and replace the placeholder URL.
2. Check every project link and CV file.
3. Add your preferred headshot only if you want one.
4. Run Lighthouse after deployment; scores depend on hosting, fonts, browser and network conditions.
