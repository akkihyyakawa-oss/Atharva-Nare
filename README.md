# ATHARVA. — Personal Portfolio Website

Personal brand portfolio for **Atharva Nare** (Creative Digital Enthusiast, AI Content Creator, and Website Developer behind **Atharva AI Studio**).

## Pages

- `/` — **Home**: Editorial hero with Atharva's portrait, selected live websites, Product Hunt highlight, and Atharva AI Studio showcase.
- `/about` — **About Me**: Background, personal details verified from resume, interactive skills explorer, learning timeline, education, and future goals.
- `/portfolio` — **Portfolio & Certificates**: Filterable projects gallery with live website screenshots and accessible modal previews, plus downloadable official certificate PDFs.
- `/contact` — **Contact**: Direct email link, validated contact form with mailto handoff, and separate Personal vs. Atharva AI Studio social links.

## Tech Stack

- Next.js 15 (App Router)
- React 19 & TypeScript
- Tailwind CSS v4
- Motion (`motion/react` — Framer Motion v12)
- Lucide React

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Unit Tests

```bash
npx --yes tsx --test lib/validation.test.ts
npm run lint
npm run build
npm run start
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Next.js framework preset (`npm run build`).
4. Click **Deploy**. No environment variables or database setup are required.
