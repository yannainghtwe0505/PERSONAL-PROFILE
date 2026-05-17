# Yan Naing Htwe — Personal Brand Portfolio

Production-ready personal brand platform for **Yan Naing Htwe**, positioned as an **AI-Aligned Full Stack Developer**.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn-style UI primitives
- Framer Motion
- next-themes (dark/light)
- Vercel-ready deployment

## Features

- Premium hero with animated badges and CTAs
- About, certifications, projects, services, courses
- Tech stack, journey timeline, trust metrics
- GitHub API integration (`/api/github`)
- Blog architecture (`/blog`)
- Command palette (`Ctrl+K`)
- Theme toggle, loading screen, cursor glow
- SEO: metadata, OpenGraph, sitemap, robots.txt

## Getting Started

```bash
cd c:\Git\personal-profile
npm install
cp .env.example .env.local   # optional: GITHUB_TOKEN
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment

| Variable | Description |
|----------|-------------|
| `GITHUB_TOKEN` | Optional GitHub PAT for higher API rate limits |

## Deploy to Vercel

1. Push this repo to GitHub
2. Import into [Vercel](https://vercel.com)
3. Set `GITHUB_TOKEN` if desired
4. Update `siteConfig.url` in `src/lib/data/site.ts` to your production domain

## Project Structure

```
src/
  app/              # Routes, layout, SEO, API
  components/
    features/       # Command palette, loading, modal, theme
    layout/         # Navbar, footer, sidebar
    sections/       # Page sections
    ui/             # Reusable UI primitives
  lib/data/         # Site content and config
  types/            # Shared TypeScript types
public/
  projects/         # Project thumbnails (SVG)
  favicon.svg
  og-image.svg
```

## Customization

Edit content in `src/lib/data/`:

- `site.ts` — name, links, nav, metrics
- `projects.ts` — portfolio projects
- `certifications.ts` — credentials
- `services.ts` — SaaS offerings
- `courses.ts` — future products
- `experience.ts` — journey timeline
- `blog.ts` — blog previews

## License

Personal portfolio — all rights reserved.
