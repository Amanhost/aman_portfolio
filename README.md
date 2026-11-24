# Aman Prakash — Portfolio

Personal portfolio built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS v4**.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Scripts

| Command             | Description                              |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Start the development server (Turbopack) |
| `npm run build`     | Create an optimized production build     |
| `npm start`         | Serve the production build               |
| `npm run lint`      | Lint the project with ESLint             |
| `npm run typecheck` | Type-check with the TypeScript compiler  |

## Environment variables

| Variable                          | Purpose                                                   |
| --------------------------------- | --------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`            | Canonical site URL (metadata, sitemap, robots, JSON-LD)   |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID`  | EmailJS service used by the contact form                  |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS template used by the contact form                 |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`  | EmailJS public key                                        |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT`  | Optional Formspree endpoint for the blog newsletter form  |

`NEXT_PUBLIC_*` values are embedded in the browser bundle, so only put public keys here.

## Project structure

```
app/                 Routes, layout, loading/error/404 UI, SEO files (sitemap, robots, manifest, OG images)
  resume/            /resume route
components/
  layout/            Site header, footer, homepage composition, client-only overlays
  sections/          Homepage sections (hero, tech stack, projects, experience, contact, ...)
  ui/                Shared UI primitives and animation effects
  Resume/            Resume page
  AIAssistant/       Chat assistant widget
  ChatBoat/          WhatsApp button
  seo/               JSON-LD renderer
data/                Typed content (projects, skills, experience, testimonials, navigation)
hooks/               SSR-safe hooks (media queries, reduced motion, current year)
lib/                 Site config, structured data, OG image renderer, utilities
styles/              Legacy effect styles (orbs, aurora, shiny text, star border, logo loop)
types/               Shared TypeScript types
public/              Static assets (profile image, resume PDF, PWA icons)
```

## Deployment

The app deploys to Vercel with zero configuration:

1. Push the repository and import it in Vercel.
2. Add the environment variables above in **Project Settings → Environment Variables**.
3. Deploy. Every route is statically prerendered.

Any Node.js host also works: `npm run build && npm start`.
