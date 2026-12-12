# Guru Vishal — Portfolio

A dark, terminal-inspired developer portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. Adapted from the "Portfolio (Community)" Figma design.

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS
- `next/font` (Fira Code)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run lint    # ESLint (flat config in eslint.config.mjs)
npm run build   # static export to out/
```

Every push to `master` builds the site and deploys `out/` to GitHub Pages
(`.github/workflows/deploy.yml`). To preview the static build locally, serve the
`out/` folder, for example with `npx serve out`.

## Project Structure

```
app/            # App Router entry (layout, page, global styles)
components/     # UI sections (Navbar, Hero, Projects, Skills, ...)
data/           # All site content lives in data/portfolio.ts
public/         # Static assets (profile photo)
```

## Editing Content

All text content (bio, projects, skills, experience, achievements, contact
details) is centralized in [`data/portfolio.ts`](./data/portfolio.ts). Edit that
file to update the site — no component changes required.

## Replacing the Photos

The site uses two WebP images: `public/profile-hero.webp` (hero section) and
`public/profile-about.webp` (about section). Replace them with your own (keep the
same filenames, or update the `src`, `width` and `height` in
`components/Hero.tsx` and `components/About.tsx`). Keep them small (under about
100 KB) since the static export serves them as they are.

`public/og-image.png` is the 1200x630 preview shown when the site is shared on
LinkedIn, WhatsApp, X and similar. Experience entries take an optional `period`
(for example `"Jun 2025 – Aug 2025"`) in `data/portfolio.ts`.



`public/guru-vishal-resume.pdf` is the resume behind the "Download resume"
buttons (path set in `profile.resume`). It is the public copy, so keep the phone
number out of it when you replace it. Certifications live in `certificates` in
`data/portfolio.ts`.
