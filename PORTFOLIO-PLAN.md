# Portfolio — Build Plan

> Plan only. No code is written here, and nothing in the reference site is copied.
> Source of truth for facts: `aboutme.md`. Anything it marks `[ADD]` stays `[ADD]` here.
> Reference studied: `nesilnoble.com` (see `nesilnoble_com_refrance Designe.svg`). We borrow the *mechanism*, not the look.

---

## 1. Positioning

**One line:** Devendra — frontend developer in Ahmedabad building fast, clean websites, and honestly exploring AI, backend, and games.

Public name: **Devendra**. Use "Devendra Bhoraniya" only where a full name fits (about page, footer, meta tags).

- **Audience:** small-business clients who need a website, and teams hiring a junior/mid frontend developer.
- **Tone:** direct, specific, no inflated claims. Frontend is the strength; backend/AI are clearly labelled as developing.
- **Differentiator:** a developer who also designs. Ships the visual layer, not just the markup.
- **What the site must prove in 10 seconds:** name, role, location, one strong project, one clear way to contact.

Not doing: "7+ years", "art director", "I design experiences you wish existed". No invented clients, metrics, or years.

---

## 2. Design direction — "The Build Log"

A portfolio that reads like a working notebook, not a cinematic film.

| | |
|---|---|
| **Metaphor** | A workbench / build log: things get assembled, labelled, shipped. |
| **Mood** | Warm, crafted, calm. Paper and ink, not neon and glass. |
| **Palette** | Warm Paper `#F4EFE7` · Deep Espresso `#29231F` · Clay `#B66E4A` · Butter `#E8C978` · Sage Grey `#A6AA94` · (text-safe clay `#8A4A2E`) |
| **Why** | It is already your Avero Café palette — your own identity, not a copy. Instantly different from the reference's plum/indigo night palette. |
| **Type** | Display: **Fraunces** (variable serif) · Body/UI: **Inter** · Labels/metadata/code: **JetBrains Mono** |
| **Texture** | One static paper-noise tile at 4–6% opacity. No animated grain. |
| **Shape language** | 1.5px ink borders, 2–3px hard offset shadows, 8–16px radii. Sticker-like, but restrained. |
| **Layout** | 12-col grid, max 1200px, generous margins, desktop progress rail, no full-bleed black frame. |
| **Dark mode** | Not in v1. Paper is the brand. |

Deliberately different from the reference: no dark cinematic stage, no illustrated character, no fake Figma cursor, no sound toggle, no 28-screen scroll, no manifesto theatre.

---

## 3. Site map

| Route | Purpose | Notes |
|---|---|---|
| `/` | One-scroll home journey | 6 scenes, ~650–750vh total (not 2850vh) |
| `/work/:slug` | Case study | Real page, not an iframe. 3–4 entries. |
| `/lab` | Experiments | Honest prototype cards: Gita GPT, Voxen, game-dev notes |
| `/about` | Full about | Bio, skills by level, tools, direction |
| `/contact` | Contact | Email copy, socials `[ADD]`, resume `[ADD]`, availability |
| `/404` | Fallback | Same visual language |

Nav: Work · Lab · About · Contact. Header also carries an availability pill and a Resume link (you will add the file).

---

## 4. Home journey — scene by scene

Motion budget is deliberately small: one pinned hero, one horizontal work run, and scroll reveals everywhere else. Everything degrades to a normal stacked page.

### Scene 1 — Hero (pinned, ~120vh)
- Huge name (Fraunces, ~min(14vw, 22vh)), role line: *Frontend Developer — Ahmedabad, India*.
- Availability pill: "Open to freelance + junior roles" `[confirm]`.
- On scroll: a browser-window card assembles from parts — chrome bar, code line, colour chips, a small "Avero" preview. It ends docked to the right; the hero releases.
- CTA: "See work" + "Email me".
- **Why it works:** one memorable moment, no character art, no blurry ×22 zoom.

### Scene 2 — What I do (~80vh)
Three short blocks, no manifesto:
1. **Frontend first** — React, Next.js, Tailwind, responsive sites.
2. **Design-aware** — Figma, UI/UX, brand basics; I ship the visual layer too.
3. **Learning in public** — backend, Python, APIs, RAG; labelled as developing.

### Scene 3 — Selected work (pinned horizontal, ~200vh)
- Horizontal track, 3–4 cards, driven by the same ScrollTrigger as the hero.
- Card: cover image, title, type badge, one-line outcome, status badge.
- Status badges are mandatory: `Client` / `Concept` / `Prototype` — protects the accuracy rules.
- Cards: Avero Café (`Concept`), Gita GPT (`Prototype`), Voxen (`Prototype`), one client website `[ADD]`.
- Avero Café is framed honestly as a self-initiated concept — a logo and web-design exploration, not client work.
- Each card links to `/work/:slug`; prefetch on hover.

### Scene 4 — Lab (~90vh)
- Grid of experiment cards with an explicit "what works today" line.
- Gita GPT, Voxen, plus short entries for automation/RAG experiments and game-dev interest.
- No fake screenshots. Placeholder frames until real captures exist.

### Scene 5 — About (~90vh)
- 2–3 sentence bio from `aboutme.md`.
- Skills in three honest columns: **Core** (HTML/CSS/JS/React/Next/Tailwind), **Working** (Node/Express/Mongo/REST), **Learning** (FastAPI/SQL/Postgres/Docker).
- "Currently" line: building toward full-stack and AI apps; long-term interest in games.
- Link to `/about` for the long version.

### Scene 6 — Contact (~80vh)
- "Let's build something useful." Email with copy button + copied state (aria-live).
- GitHub · LinkedIn · Resume `[ADD]` · Location · local time (nice, cheap).
- Footer: "Built with React, Vite, GSAP. Designed and coded by me."

---

## 5. Case study template (`/work/:slug`)

Fixed, honest structure so writing stays fast:

1. Title + status badge + role + stack + year `[ADD]`
2. **The problem / the brief** (1 paragraph)
3. **What I built** (bullet list of actual work)
4. **What works today** (explicit, separates shipped from planned)
5. Screenshots / short clip
6. Links: live `[ADD]`, repo `[ADD]`
7. Next project link

No invented outcomes, no user counts, no revenue. Concept work is labelled concept work; the Avero page leads with what was explored (logo, identity, layout, palette) rather than a business result.

### Avero Café — concept case study (assets received)

**Status:** concept, self-initiated. Brand identity + logo + web UI exploration. Not client work, no business result.

Available boards in `public/averocafe_logo/`:

| File | Content | Use |
|---|---|---|
| `1.png` | Logo key visual, wordmark + mark, soft shadow | Card cover / case-study hero |
| `2.png` | App icon + horizontal lockup | Logo section |
| `3.png` | Brand story, journey map, interior application | Voice + system section |
| `4.png` | Positioning line + palette swatches + lifestyle shot | Positioning + palette |
| `5.png` | Mobile About screen + laptop web UI | Web design section |
| `6.png` | Ratings card + interior with booking notification | Micro-moments |
| `7.png` | Loyalty cards, cup sleeve, bag, retail coffee bag | Applications |
| `8.png` | Storefront signage, golden hour | Closing image |

Case-study beats: the brief (test a café brand and web concept) → the mark (a B-shaped monogram that doubles as cup and saucer) → the system (espresso/clay/butter/paper/sage; serif display + clean sans; "Take Your Time", "a little slower feels good") → applications → responsive web UI → what I'd do next (real photography, accessibility pass, build it).

Notes:
- All eight boards are large PNG exports — **15.6 MB total**, one file 3.7 MB. They must be re-exported before web use (target ≤250 KB each).
- The photography is concept/mockup imagery, not a real café. Say so in the page.
- Do not imply a client, a launch, or customer numbers. Position as a design exploration that proves logo, brand-system, and UI skills.

---

## 6. Motion & interaction budget

**Use**
- Lenis smooth scroll (desktop only, off for touch/reduced-motion).
- One master scrubbed timeline for hero pin + work track; named labels for nav jumps.
- Scroll reveals: 16–24px rise + fade, 300–500ms, stagger 60ms.
- Card hover: 4px lift, shadow grows, 200ms.
- Progress rail with section labels (desktop).
- Page transitions: simple fade, 180ms. Optional View Transitions API later.

**Skip (and why)**
- Illustrated SVG character — needs bespoke art, huge time sink.
- Tunnel / zoom dive — expensive on phones, one-trick.
- Background music — 3.2 MB in the reference; wrong for a portfolio.
- Animated film grain, dust canvas — noise for noise's sake.
- Fake Figma cursor/selection — reads as costume on a developer portfolio.
- 2850vh scroll — 650–750vh is already plenty.

**Reduced motion / no-JS:** a plain stacked page with all six scenes visible, working nav, no pinning. This doubles as the SEO and print version.

---

## 7. Technical plan (when implementation starts)

- **Base:** existing Vite + React (already scaffolded). JavaScript, not TypeScript, unless you prefer TS — decide in Phase 0.
- **Routing:** React Router, real routes for every case study.
- **Motion:** GSAP + ScrollTrigger + Lenis, isolated in one `useGSAP`/context per page so it cleans up on unmount.
- **Styling:** plain CSS with custom-property tokens (`tokens.css`), one stylesheet per section/component. No UI library, no Tailwind for this build — the design is bespoke and small. (Revisit if the codebase grows.)
- **Fonts:** self-hosted woff2 subsets (not base64), `font-display: swap`, preload the display face.
- **Images:** AVIF/WebP, explicit width/height, lazy below the fold, one OG image per project.
- **SEO:** per-route title/description, canonical, sitemap, robots, JSON-LD `Person` on `/about`.
- **Analytics:** privacy-friendly (Plausible/Umami) `[optional]`. No cookie banner needed.

### Folder shape (target)
```
src/
  main.jsx
  App.jsx
  routes/          Home, Work, CaseStudy, Lab, About, Contact, NotFound
  components/      Header, Footer, ProgressRail, WorkCard, LabCard, Reveal
  scenes/          Hero, WhatIDo, Work, Lab, About, Contact
  motion/          useLenis, timeline builders
  content/         projects.js, skills.js, site.js  ← all copy in one place
  styles/          tokens.css, base.css, layout.css, sections/*.css
public/            fonts/, work/, og/
```

---

## 8. Content checklist (blockers before launch)

From `aboutme.md`, still open:

- [x] Public name: **Devendra**
- [x] Avero Café: self-initiated concept (logo + web design exploration), not client work
- [x] Avero Café visuals: 8 boards in `public/averocafe_logo/` — needs web-optimized exports + case-study copy
- [ ] Exact headline / one-liner
- [ ] Professional email
- [ ] GitHub URL — you will add
- [ ] LinkedIn URL — you will add
- [ ] Resume PDF — you will add
- [ ] Gita GPT: repo, demo, screenshots, what currently works
- [ ] Voxen: repo, demo, implemented vs planned features, supported languages
- [ ] One client website (or remove the slot)
- [ ] Availability status and preferred work type
- [ ] Project dates / years
- [ ] Education `[only if you want it shown]`
- [ ] Domain / hosting target

Copy rules: no invented experience, clients, metrics, or certifications. Experiments stay labelled as experiments.

---

## 9. Quality gates

| Area | Target |
|---|---|
| LCP (4G) | < 2.0s |
| Total JS (gz) | < 180 KB |
| CLS | < 0.05 |
| Lighthouse a11y | ≥ 95 |
| Contrast | AA; clay used for text only as `#8A4A2E` |
| Keyboard | Every control reachable, visible focus, skip link |
| Reduced motion | Full content, zero pinning |
| Mobile | Readable at 360px, no horizontal scroll except the work track (with buttons) |
| Images | ≤250 KB per case-study image, ≤1.5 MB per page; card crops at 4:3 |

---

## 10. Build order

**Phase 0 — Decisions (½ day)**
Name is decided (Devendra). Confirm email, socials and resume placement, TS or JS, domain, and availability line. Fill the checklist above as far as possible.

**Phase 1 — Foundation (1–2 days)**
Tokens, fonts, base layout, header/footer, router, content files, 404. *Done when:* a blank page has the right type, colours, and nav on mobile + desktop.

**Phase 2 — Home (3–4 days)**
Six scenes, static first; then hero pin, work track, reveals, progress rail. *Done when:* it reads well with motion disabled, and 60fps on a mid phone with motion on.

**Phase 3 — Work (2–3 days)**
Case study template, 3–4 entries, prefetch, OG images. *Done when:* every card leads to a real page with real evidence.

**Phase 4 — Lab + About + Contact (2 days)**
Honest experiment cards, skills by level, copy-email, availability.

**Phase 5 — Polish (1–2 days)**
A11y pass, reduced motion, SEO, analytics, real-device test, deploy.

Total: ~10–13 working days. Phases 1–2 are the real risk; the rest is content and polish.

---

## 11. Decisions

**Decided:** public name **Devendra**; Avero Café is a **concept project** (logo + web design exploration); links and resume you will add yourself.

Still open:

1. JavaScript or TypeScript for this project?
2. Warm paper palette, or something darker/more technical?
3. Availability line: "Open to freelance" / "Open to junior roles" / both?

---

## 12. What this plan deliberately is not

- Not a copy of nesilnoble.com's layout, palette, type, character, sound, or scroll length.
- Not a design agency site. It is a developer's portfolio that happens to be well designed.
- Not a promise of production AI work. Experiments are shown as experiments.

---

## Appendix A — Reference export audit

`nesilnoble_com_refrance Designe.svg` is a **2120 × 16047 px vector export of the whole page** (Figma-style), not a component file. It is useful as evidence, not as something to reuse.

Confirmed from the export:

- **Seven full-viewport scenes**, each a flat colour block: turmeric `#545388`, hibiscus `#7B3F6E`, monsoon `#3E5591`, deep `#2A2650`, backwater `#2B6468`, leaf `#4C6230`, kokum `#8A3D4E`.
- **Type scale:** display ≈10–19vw, scene statements ≈5vw, body ≈1.5–2vw. Very little body copy per scene.
- Work is an asymmetric 2-column grid, not a horizontal track at rest; About is a big serif statement + three fact rows + tool chips.
- Overlapping text layers in the export ("I don't believe in vanilla", "Based in Bengaluru") are **flattened animation states**, not layout bugs. The live site shows one state at a time.

What we take: colour-block pacing, type-scale contrast, sparse copy, asymmetric work grid.
What we leave: seven manifesto scenes, the plum night palette, and the export's stacking complexity.

## Appendix B — Avero asset audit

Eight 1920×1080 boards (two at 1928×1088), **15.6 MB total**:

| # | Board | Weight | Verdict |
|---|---|---|---|
| 1 | Logo key visual | 3.7 MB | Strong cover; shadow makes it feel physical |
| 2 | Icon + lockup | 48 KB | Clean, versatile; already web-sized |
| 3 | Story + journey map | 938 KB | Good system thinking; crop carefully |
| 4 | Positioning + palette | 1.19 MB | Directly matches the palette used in this plan |
| 5 | Mobile About + laptop UI | 2.17 MB | Proves web-design scope |
| 6 | Ratings + booking notification | 939 KB | Best "micro-moment" board |
| 7 | Merch and packaging | 2.56 MB | Strong proof of brand breadth |
| 8 | Storefront signage | 2.78 MB | Best closing image |

Strengths to lead with: the **B-shaped cup-and-saucer monogram**, the "Take Your Time" voice, a coherent five-colour system, and a real application range (identity → packaging → UI → signage).

Gaps: no real build, no accessibility/responsive screens beyond the two mockups, and the photography is concept imagery. State all three plainly on the page.

Before publishing: re-export each board at ≤1600 px wide (WebP/AVIF, ≤250 KB), plus one 1200×630 OG crop from board 1 or 7.
