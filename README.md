# ADA Risk Scanner

A lead magnet web app for Egmer Marketing. Business owners enter their website URL and receive a basic ADA/WCAG accessibility risk assessment across 5 categories.

**Live tool:** [Deploy to Vercel — see below]

## What It Does

- Landing page with URL + contact form
- Results page with 5 risk categories (Images, Color Contrast, Keyboard Nav, Form Labels, Page Structure)
- Red / Yellow / Green risk indicators per category
- Overall risk score (High / Medium / Low)
- CTA to schedule a free WCAG audit with Egmer Marketing

## Tech Stack

- Next.js 14 (App Router)
- Tailwind CSS
- Lucide React icons
- No database — deterministic results based on URL hash (demo/lead magnet)

## Deploy

```bash
npm install
npm run build
npx vercel --prod
```

## Local Dev

```bash
npm run dev
# http://localhost:3000
```

## Customization

- Update `mailto:` in `app/results/page.tsx` with the correct contact email
- Adjust risk scoring logic in `getCategories()` function
- Brand colors: `#f97316` (orange-500), `#0f172a` (slate-900)

---

Built by Egmer Marketing — WCAG 2.1 AA Accessibility Specialists — Kansas City, MO
