# Coastal Vanguard site

Custom software for clinics, sales teams and service businesses: portals, approvals, pricing and payout
rules, connected tools, clinic systems designed around HIPAA safeguards, and website rebuilds.

**Live site:** https://www.coastalvanguard.com (the apex redirects to www)
**Repository:** https://github.com/KevinVillegasDev/coastalvanguard.git (**public**)

## Read first
- **The repo is public.** Never commit client names, the owner's employer, internal notes or anything from
  `docs/redesign/`. Design notes, decisions and QA tools live in `docs/redesign/` (start with `HANDOFF.md`),
  which is local-only and gitignored.
- `public/prototypes/` holds the static design prototypes. It is gitignored and must never be committed:
  Vercel would publish it.
- Site copy rules: no invented numbers, outcomes, testimonials or certifications; never mention AI; no
  "solution(s)"; no client names; every figure carries a sample-data caption.

## Tech stack
- **Next.js 16** App Router, React 19, TypeScript. Every page is static; the only server code is `/api/brief`.
- **Styling:** plain global CSS with oklch custom properties. No Tailwind, no CSS-in-JS.
- **Behaviour:** one vanilla script, `public/site.js`, loaded after hydration. No client components.
- **Fonts:** Instrument Sans (voice, wdth 85–100) and Martian Mono (data only), self-hosted by `next/font`.
- **Email:** Resend, for the project brief form.

## Structure
```
src/
├── app/
│   ├── layout.tsx            fonts, metadata, viewport, the `js` class bootstrap, loads /site.js
│   ├── page.tsx              homepage: JSON-LD + the markup from content/home-body.ts
│   ├── security/page.tsx     "How we handle patient data" (draw-arrive bootstrap + content/security-body.ts)
│   ├── api/brief/route.ts    the project brief endpoint (see below)
│   ├── not-found.tsx, robots.ts, sitemap.ts, icon.svg
│   └── opengraph-image.png (+ .alt.txt)   1200×630 share image
├── content/                  page markup as HTML strings (home-body.ts, security-body.ts)
└── styles/
    ├── site.css              design system: tokens, base, every shared component
    ├── home.css              homepage only
    └── security.css          security page only
public/
├── site.js                   all behaviour: order engine, brief form, menu, sticky bar, drawings
├── images/build-stack-*.webp "What we build" illustration, 1200/1800/2400w (sample data; 4K source is local)
└── logo-ink.png              wordmark, used as a CSS mask in the nav and footer
```

## How the pages work
- The markup in `src/content/*.ts` is rendered as-is (`dangerouslySetInnerHTML`, wrapped in a
  `display: contents` div). `site.js` finds its elements by id, class and `data-*`, so **keep those hooks
  when editing markup**. Each block in `site.js` runs only if its elements exist.
- The markup was generated from the prototype by `docs/redesign/tools/port.py` (local). The app files are
  now the source of truth: edit them directly.
- `html.js` (set inline before first paint) arms the line drawings and the sticky bar only, never the main
  content. Everything degrades cleanly without JS and under `prefers-reduced-motion`.
- The "What we build" image only shows at 80rem and up, and loads lazily, so phones never download it.

## Project brief form (`/api/brief`)
- With JS, `site.js` posts JSON and reads `{ ok }` or `{ error, field? }`. Without JS, the form posts
  urlencoded: success is a 303 to `/#brief-sent` (shown via `:target`), failure a small fallback page.
- **Fails closed:** on Vercel, if `RESEND_API_KEY` or `RESEND_FROM` is missing, visitors get the failure panel
  (with the email address), never a fake success. Locally it logs and succeeds.
- Guards: zod schema, honeypot (`company_url`), a 2-second timing check, same-origin check, 16 KB body cap,
  per-instance rate limit (5 per IP per 10 min, 100 a day).
- Logs a short id and the chosen needs only. Never the message, name or email.
- Env vars (Vercel, Production and Preview): `RESEND_API_KEY`, `RESEND_FROM`
  (`Coastal Vanguard <briefs@coastalvanguard.com>`), `CONTACT_EMAIL` (`info@coastalvanguard.com`).

## Security headers
`next.config.js` sets nosniff, a referrer policy, a permissions policy, `X-Frame-Options: DENY` and, in
production builds only, a baseline CSP (`'self'` only, plus `'unsafe-inline'` for Next's inline payload and
the two tiny bootstraps). Any new third-party script, font or API needs a CSP change.

## Deployment
- **Vercel.** Pushes to `main` deploy to production; other branches get preview URLs.
- **Domain:** coastalvanguard.com (DNS at Squarespace).

## Commands
```bash
npm run dev      # dev server (.claude/launch.json "cv-site" uses port 3002)
npm run build    # production build
npm run start    # production server ("cv-prod" uses port 3003)
```
