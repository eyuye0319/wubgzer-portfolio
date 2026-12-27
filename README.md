# Wubgzer Alemayehu — Portfolio

Personal portfolio of Wubgzer Alemayehu, Software Engineer and Full Stack Developer in Addis Ababa, Ethiopia.

**Live site:** https://www.wubgzer.dev

## What's on the site

- **Work** — featured projects with live screenshots: ChatGPT Clone, ZemaHub, Kelela, Teklehaymanot School Management, Evangadi Forum, AegisSec, Wubgzer Todo and Netflix Clone, followed by the DDDQN Android security research and an archive of other public repositories.
- **Case studies** — longer write-ups at `/work/<slug>` for ChatGPT Clone, ZemaHub, Kelela, Teklehaymanot, Evangadi Forum, AegisSec, Netflix Clone, DDDQN and Campus Bite.
- **About, Skills, Experience and Contact** sections.
- **GitHub contributions** — a live calendar read from GitHub and refreshed hourly.
- **Resume** — a printable resume at `/resume`, including certifications (files in `public/certificates/`).

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, static generation with hourly revalidation)
- React 19 and TypeScript
- Tailwind CSS v4
- [Biome](https://biomejs.dev) for linting and formatting
- Vercel Analytics and Speed Insights
- Deployed on Vercel

## Running locally

Requires Node.js 20 or later and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Other scripts:

| Command | What it does |
| --- | --- |
| `pnpm build` | Production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Biome check |
| `pnpm lint:fix` | Biome check with fixes applied |
| `pnpm typecheck` | TypeScript check without emitting files |

## Editing content

Every string on the site lives in [`src/lib/content.ts`](src/lib/content.ts): the bio, roles, skills, timeline, projects, archive and case studies. Change the text there; the components only lay it out.

- **Featured projects** — `PROJECTS`. Order in the array is the order on the page. Each project needs a 1600×1000 screenshot in `public/images/projects/`.
- **Research row** — `LEAD_PROJECT`, shown after the featured grid.
- **Archive** — `ARCHIVE`, the shorter list of other public repositories.
- **Case studies** — `CASE_STUDIES`. A project whose `slug` matches a case study gets a "Read the case study" link and its own page.

## Project structure

```
src/
  app/              routes: home, /resume, /work/[slug], OG image, sitemap, robots
  components/
    chrome/         intro and navigation
    sections/       Hero, Glance, Work, About, Skills, Experience, Contact, Footer
    ui/             small shared pieces (icons, copy field, local time)
  lib/
    content.ts      all site copy
    github.ts       reads the public GitHub contribution calendar
public/images/      profile photo and project screenshots
```

## Deployment

The site deploys on Vercel. Set one environment variable (see [`.env.example`](.env.example)):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public origin, used for canonical URLs, the sitemap and Open Graph images. Defaults to `https://www.wubgzer.dev`. |

The GitHub contribution calendar needs no token: it reads the public profile page and is cached for an hour.

## Contact

- GitHub: [@eyuye0319](https://github.com/eyuye0319)
- Email: wubgzeralemayehu18@gmail.com
