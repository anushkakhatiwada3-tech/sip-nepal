# Sip Nepal

A concept marketing site for **Sip Nepal**, a modern brand carrying Nepal's
traditional drinks (Chyang, Marpha, Himalayan liquors and wine) from
mountain villages to a global audience — built with Next.js 14 (App Router)
and Tailwind CSS.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Deploy (Vercel — same as your other projects)

```bash
npm i -g vercel   # only once
vercel
```

Or push this folder to a GitHub repo and import it at vercel.com — it'll
auto-detect Next.js, no config needed.

## Structure

```
app/
  layout.js       — fonts, metadata, global shell
  page.js          — assembles all sections
  globals.css      — base styles, grain/contour utilities
components/
  Nav.js
  Hero.js
  ProblemOpportunity.js
  ContourDivider.js   — signature topographic divider
  JourneyTrail.js     — origin trail: village → bottle
  Products.js
  TechInnovation.js
  VisionTimeline.js
  CTAFooter.js
```

## Editing content

All copy lives directly in the component files (e.g. product list in
`components/Products.js`, timeline in `components/VisionTimeline.js`) —
no CMS or database wired up yet. Good next steps if you want to grow this:

- Hook the contact button up to a real form (e.g. Formspree, or a Supabase
  table like you used for Mystic Tales)
- Add real product photography instead of the accent-color placeholders
- Swap the mailto link for a proper `/contact` route with a `<form>` posting
  to an API route
