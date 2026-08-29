# JOBORA — Find the work that moves you.

A premium, cinematic job discovery platform built with **React + Vite + Tailwind CSS + Framer Motion + Lucide React**.

## Features

- **Cinematic hero** — full-bleed looping video, staggered entrance motion, mouse parallax, quick filters, animated opportunity counter, scroll indicator
- **Real search & filtering** — keyword, location, category, job type, remote, salary band, experience — with loading skeletons, "Showing X jobs", and empty states
- **Job details** — animated modal with description, responsibilities, requirements, benefits, Apply Now and Save Job
- **Bookmarks & applications** — persisted in `localStorage`, with toast notifications
- **Categories** — 12 career paths with live job counts, click-through to filtered results
- **Companies** — scroll-driven horizontal marquee, click to filter jobs by company
- **Career advice** — 6 editorial articles opening in a reading modal
- **Auth** — login / register modals with validation, account type (Job Seeker / Employer), Continue with Google (mock)
- **Job Seeker dashboard** — profile completion %, editable profile with skills chips, saved jobs, applied jobs, application statuses, skill-based recommendations
- **Employer dashboard** — animated stats, post a job, manage jobs, application pipeline (status dropdowns), candidates with match scores, company profile
- **Accessibility** — aria labels, keyboard support, Escape closes modals, focus states, `prefers-reduced-motion` respected
- **Responsive** — intentional mobile design: vertical search bar, fullscreen animated menu, 2-column categories, horizontal company scroll, bottom-sheet modals

## Getting started

```bash
npm install
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # production build → dist/
```

Node 18+ recommended (built and tested with Node 24).

## Structure

```
src/
  App.jsx                 — app shell, view routing, modals
  main.jsx                — entry
  index.css               — Tailwind v4 theme tokens (#050505 system, Manrope)
  lib/
    data.js               — mock jobs (20), categories, companies, articles, employer data
    store.jsx             — global state (auth, saved, applied, filters, modals, toasts)
    utils.js              — easing, scroll helpers, salary formatting, scroll lock
  components/             — Navbar, MobileMenu, Hero, FeaturedJobs, FilterBar, JobCard,
                            Categories, Companies, RemoteSection, CareerAdvice,
                            EmployerCTA, Footer, all modals, Toast, Counter…
  dashboards/
    JobSeekerDashboard.jsx
    EmployerDashboard.jsx
```

> Note: the background video is streamed from a CloudFront URL defined in `src/lib/utils.js` (`VIDEO_URL`) and is also used by the single-file landing page at the repo root.
