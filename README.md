# JOB FIND — Workspace

Two deliverables, both using the same cinematic background video
(verified live at `https://d8j0ntlcm91z4.cloudfront.net/...` — 5.3 MB MP4):

## 1. `index.html` — single-file cinematic landing page

A pixel-measured, self-contained recreation of the "The Next Layer of
Intelligence" AI-infrastructure landing page. No build step — open the file
directly in a browser.

- Height-locked unit system (design canvas 1487 × 1058 → `--u`, `--h` units)
- Full-bleed CloudFront video with measured bottom fade + side letterbox overlays
- Staggered entrance animations (`cubic-bezier(.22, 1, .36, 1)`), reduced-motion aware
- Portrait layout: frosted burger, fullscreen animated menu, 2×2 partner strip
- Brand mark, nav, headline, subcopy, CTA pair, logoipsum strip — one composition

## 2. `jobora/` — the JOBORA platform (React + Vite)

A full, functional job discovery platform. See `jobora/README.md` for details.

### Run it

```bash
cd jobora
npm install
npm run dev       # dev server — Vite picks a free port (5173+)
npm run build     # production build → jobora/dist/
```

Note: ports 5173 and 5174 are used by other projects on this machine —
Vite will serve JOBORA on the next free port (watch the terminal output).
