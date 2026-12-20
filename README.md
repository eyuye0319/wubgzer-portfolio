# Wubgzer Alemayehu — Portfolio

Personal portfolio of Wubgzer Alemayehu, Software Engineer and Full Stack Developer in Addis Ababa, Ethiopia.

**Live site:** https://wubgzer-portfolio.vercel.app

## What's on the site

- **Work** — featured projects with live screenshots: ChatGPT Clone, ZemaHub, Kelela, Teklehaymanot School Management, AegisSec and Wubgzer Todo, followed by the DDDQN Android security research and an archive of other public repositories.
- **Case studies** — longer write-ups at `/work/<slug>` for DDDQN, AegisSec, Teklehaymanot and Campus Bite.
- **About, Skills, Experience and Contact** sections.
- **GitHub contributions** — a live calendar read from GitHub and refreshed hourly.
- **Resume** — a printable resume at `/resume`.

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
