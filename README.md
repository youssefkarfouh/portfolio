# Youssef Karfouh · Portfolio

Next.js 16 (App Router) + Tailwind CSS 4. Both pages are fully static (prerendered) with very little client JavaScript: the floating nav, scroll reveals, back-to-top and copy-email button.

## Run

```bash
npm install
npm run dev              # http://localhost:3000
npm run build && npm start
```

Requires Node.js 20.9 or newer.

## Edit content

- English text: `src/data/en.ts`. French text: `src/data/fr.ts` (projects and jobs are matched by order, so keep both lists in the same order).
- Routes: `/` is English, `/fr` is French.
- Project logos: `public/logos/` (any colours; shown as one-colour marks). Set `logo` on the project.
- Project screenshots: `public/screens/<name>-960.webp` and `<name>-1600.webp`. Set `screen` on the project.
- CV download: `public/youssef-karfouh-cv.pdf`.
- Search for `TODO(youssef)` to find the guesses left to confirm.

## Deploy

Deployed on Netlify at https://youssefkarfouh.me. The domain is set once in `src/app/site.ts` and used by both layouts, `sitemap.xml` and `robots.txt`.
