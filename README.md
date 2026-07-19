# Rounak Saha — Data Engineer Portfolio

A modern, dark-mode-first portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework:** Next.js 14 (App Router) + React 18 + TypeScript
- **Styling:** Tailwind CSS with custom glassmorphism / gradient tokens
- **Animation:** Framer Motion
- **Icons:** lucide-react

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/
  layout.tsx        Root layout, fonts (Inter + Poppins), SEO metadata
  page.tsx           Assembles all sections
  globals.css        Theme variables, glass utilities, reduced-motion handling
components/
  Navbar.tsx, Footer.tsx
  sections/          One file per landing-page section
  ui/                Reusable primitives (GlassCard, Counter, ProgressBar, ThemeToggle, etc.)
lib/
  data.ts            All portfolio copy and structured content — edit this first
  theme-context.tsx  Light/dark mode provider
```

## Content You Should Personalize Before Deploying

Everything content-related lives in `lib/data.ts`. Update:

- `profile` — email, LinkedIn, GitHub URLs
- `experience` — add prior roles if any
- `projects` — swap in real GitHub/demo links (currently `#` placeholders in `Projects.tsx`)
- `githubStats` — either wire up the real GitHub API or replace with your actual numbers
- `testimonials` — replace placeholder quotes with real ones once you have them

## Resume

`Rounak_Saha_Resume.pdf` is included in `public/` and wired up to both **Download Resume** buttons (`profile.resume` in `lib/data.ts`). Replace the file and update `profile.resume` if you update your resume later.

## Contact Form

The contact form in `components/sections/Contact.tsx` currently only shows a success state on submit — it does not send anything yet. Wire it up to a service like [Formspree](https://formspree.io), [Resend](https://resend.com), or a custom API route before relying on it.

## GitHub Stats

`components/sections/GithubStats.tsx` uses placeholder numbers and a synthetic contribution graph. To make it live, fetch from the GitHub REST/GraphQL API (e.g. `https://api.github.com/users/<username>`) in a server component, or use a service like [github-readme-stats](https://github.com/anuraghazra/github-readme-stats).

## Deployment (Vercel)

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Next.js** (auto-detected).
4. No environment variables are required unless you wire up the contact form or GitHub API with keys — add those under **Project Settings → Environment Variables**.
5. Click **Deploy**.

Every push to your main branch will trigger a new production deployment automatically.

## Accessibility & Performance Notes

- Respects `prefers-reduced-motion` globally (see `globals.css`).
- Visible focus rings on all interactive elements.
- Mouse-glow ambient effect is disabled on touch devices and when reduced motion is requested.
- Images use `next/image` remote patterns config — replace placeholder icons with real photos/screenshots as you get them, using `next/image` for automatic optimization.
- Run `npx lighthouse http://localhost:3000 --view` after `npm run build && npm run start` to check your Lighthouse score.
