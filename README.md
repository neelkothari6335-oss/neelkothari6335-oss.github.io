# RD Global Ventures — rdglobalventures.com
Next.js 15 + TypeScript + Tailwind + Framer Motion. Static export, deployed to GitHub Pages by GitHub Actions.

## Deploy (one-time)
1. Upload everything in this folder to your GitHub repo (branch `main`).
2. Repo > Settings > Pages > Build and deployment > Source: **GitHub Actions**.
3. Push triggers the build; the site goes live at https://rdglobalventures.com (the `CNAME` file is included).

## Google Search Console
Add property > URL prefix > HTML tag. Copy the `content` value into `GSC_TOKEN` in `lib/site.ts`, push, then Verify. Submit `https://rdglobalventures.com/sitemap.xml`.

## Editing
Home page: `app/page.tsx`. Other pages' text: `lib/pages.json`. Business details: `lib/site.ts`.
