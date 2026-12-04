# Devendra — Portfolio

Personal portfolio site for Devendra Bhoraniya, a frontend developer in Ahmedabad, India. Built as a single-page, scroll-driven experience: an animated SVG computer opens up and the visitor scrolls inside it. No images on the home page.

## Stack

- React 19 + Vite 8
- React Router 7
- GSAP (ScrollTrigger) + Lenis smooth scroll
- oxlint, Vitest

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint with oxlint |
| `npm test` | Run Vitest |

## Structure

```
src/
  content/     site copy, projects, lab entries (edit these)
  pages/       Home, Work, WorkCase, Lab, About, Contact
  components/  shared UI (Header, Footer, HeroMachine, CopyEmail, …)
  index.css    global styles and design tokens
  home.css     home stage + per-scene color palettes
```

## Editing content

- **Identity / links / email / resume:** `src/content/site.js`. Leave `email` empty and the contact block honestly shows "Email address coming soon." (the dev-only hint is stripped from production builds).
- **Projects:** `src/content/projects.js` — slugs, status, scope, summary. Case-study pages keep images; home tiles are vector previews.
- **Lab entries:** `src/content/lab.js`.

Avero Café is a **concept project** — never claim client work, invented metrics, experience, or certifications.

## Design notes

- Fixed rounded "stage" frame with 8 scenes (Intro → Hello → Craft → Beliefs → Work → Lab → About → Contact).
- Hero is a hand-drawn SVG CRT computer whose screen lid opens on scroll; the camera then dives into the screen.
- Per-scene color palettes live in `src/home.css`.
- Desktop scene changes zoom through: the outgoing scene scales past the camera, the incoming one settles forward, and display headlines assemble per letter. Concentric rings carry the dive into Hello and the return to Contact.
- The work scene runs its cards along a horizontal rail, scrubbed by scroll, with the intro held in place.
- Mobile and `prefers-reduced-motion` fall back to a stacked, non-animated layout with all content visible.

## Deploy

Static site. Deploy the `dist/` folder to any static host (Vercel, Netlify, GitHub Pages).

```bash
npm run build
```