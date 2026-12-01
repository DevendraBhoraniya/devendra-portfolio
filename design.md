# Design — Devendra's Portfolio

> UI/UX specification. Companion to `PORTFOLIO-PLAN.md`. No code here.
> Built from: the reference SVG export (`nesilnoble_com_refrance Designe.svg`), the live reference HTML/CSS/JS audit, `aboutme.md`, and the Avero Café boards.

---

## 1. Reference UI audit

### What the export actually contains

- **2120 × 16047 px**, a Figma-style page export, not a component file.
- Seven named colour blocks, but **≈13 screen-heights** once the expanded beliefs (5 sub-screens) and work grid (2 rows) are counted:

| Scene | Colour | Height (export) | Relative |
|---|---|---|---|
| Hero | `#545388` turmeric | 299 | 1.0× |
| Hello | `#7B3F6E` hibiscus | 299 | 1.0× |
| Systems | `#3E5591` monsoon | 299 | 1.0× |
| Beliefs | `#2A2650` deep | 1729 | 5.8× |
| Based | `#2B6468` backwater | 299 | 1.0× |
| Work | `#4C6230` leaf | ~647 | 2.2× |
| About | `#8A3D4E` kokum | 299 | 1.0× |

- Base artboard ratio ≈ **16:9**. Content margins ≈ **5–6%** of width.
- One stage, one scroll axis, zero page chrome beyond a fixed header and a bottom ruler.

### UI inventory (what is on screen)

| Element | Behaviour |
|---|---|
| Top bar | Brand + status pill left, Sound / Work / About / Contact right |
| Hero | Name in display type, selection box, role line split around an illustrated character |
| Scene statement | One huge line per scene (HI I'M NESIL / I BUILD SYSTEMS / 7+ YEARS / BASED IN BENGALURU) |
| Work | Asymmetric 2-column grid of 6 covers, each with title + one-line description |
| About | One serif statement, three fact rows, tool chips, two outbound links |
| Progress ruler | Tick marks + section labels, clickable |
| Cursor | A fake pointer that moves and narrates |
| Doodles | Small SVG objects scattered per scene |
| Card actions | Whole card clickable; hover lifts + selection outline |

### UX model

- **Linear narrative, not a document.** Scroll progress = story progress.
- **No persistent content.** Each scene replaces the last; nothing accumulates.
- **Escape hatches:** nav buttons and the ruler jump to timeline labels.
- **Deep links** only for case studies, which open over the site.
- **Motion is the interface.** Without it the site is a stacked poster.

### What works

- Pacing and confidence: one idea per screen, huge type, one colour per scene.
- A clear signature moment (the dive) instead of ten small effects.
- Navigation is redundant (nav + ruler + scroll), so the long scroll is survivable.
- Reduced-motion mode turns it into a readable document — rare and good.

### What hurts (and why we don't copy it)

- **13+ screens of scroll** for a junior portfolio is a lot of commitment before evidence.
- **Content is hidden behind motion.** Recruiters and clients skim; reveal-gated work loses them.
- **Mobile is squeezed** into the same fixed-stage model. The reference itself shows a "use a bigger screen" notice.
- **No work index.** You can only reach projects at one point in the timeline.
- **The cursor/sound/character costume** suits a designer's brand story, not a developer's proof of work.

---

## 2. Principles for this build

1. **Work first.** The first screen shows name, role, one project, and contact — in that priority.
2. **One signature moment.** The hero assembly and the work track. Everything else is quiet.
3. **Paper, not cinema.** Warm surface, ink type, one accent. No dark stage, no audio, no mascot.
4. **Honest labels.** Client / Concept / Prototype visible on every card.
5. **Readable without JavaScript.** Full content in normal flow; motion is additive.
6. **Skim path and read path both work.** Statements are scannable; case studies are readable.

---

## 3. Layout system

### Grid

- 12 columns, `max-width: 1200px`, gutter `24px` desktop / `16px` mobile.
- Page margins: `clamp(20px, 5vw, 80px)`.
- Vertical rhythm on an **8px** scale: 8 / 16 / 24 / 32 / 48 / 64 / 96 / 128.

### Breakpoints

| Name | Width | Columns | Notes |
|---|---|---|---|
| Mobile | ≤ 639 | 4 | Stacked, 56px header, no rail |
| Tablet | 640–1023 | 8 | 2-col work grid, 64px header |
| Desktop | ≥ 1024 | 12 | Full layout, progress rail |

### Scene model

Unlike the reference, **sections are not forced to 100vh**. Only the hero pins.

| Section | Height | Behaviour |
|---|---|---|
| Hero | 100vh + 40vh scroll | Pinned, card assembles |
| What I do | auto (~90vh) | Normal flow |
| Work | 100vh + 100vh scroll | Pinned horizontal track |
| Lab | auto | 2-col grid |
| About | auto | 12-col split |
| Contact | auto (~80vh) | Normal flow |

Total ~700vh, not 2850vh.

### Desktop shell wireframe

```
┌──────────────────────────────────────────────────────────┐
│ Devendra   Open to work            Work Lab About Contact│ 64px
├──────────────────────────────────────────────────────────┤
│                                                          │
│                     page content                         │
│                                                          │
│                                                          │
├──────────────────────────────────────────────────────────┤
│ 01 ── 02 ── 03 ── 04 ── 05 ── 06                         │ rail 24px
└──────────────────────────────────────────────────────────┘
```

---

## 4. Colour

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#F4EFE7` | Page background |
| `--card` | `#FBF8F2` | Cards, raised surfaces |
| `--ink` | `#29231F` | Body text, borders, dark fills |
| `--ink-soft` | `#5A514A` | Secondary text, captions |
| `--clay` | `#B66E4A` | Accent fills, hover, large display only |
| `--clay-text` | `#8A4A2E` | Clay used as text (AA-safe) |
| `--butter` | `#E8C978` | Highlight, concept badge, selection |
| `--sage` | `#A6AA94` | Client badge, availability dot, rules |
| `--line` | `rgba(41,35,31,.18)` | Dividers, input borders |

Rules:

- Background is always paper. No dark sections.
- **One accent per section.** Clay for interaction, butter for highlight, sage for status.
- `--clay` on paper is for fills and type ≥ 24px only. Any smaller clay text uses `--clay-text`.
- Ink on paper ≈ 13:1. Butter and sage only ever under ink text.
- Status colours are badges, not page themes.

---

## 5. Typography

| Role | Family | Weight | Size (desktop → mobile) | Line height | Tracking |
|---|---|---|---|---|---|
| Display | Fraunces | 500 | `clamp(56px, 11vw, 168px)` | 0.9 | −0.02em |
| H1 | Fraunces | 500 | `clamp(40px, 6vw, 88px)` | 0.95 | −0.01em |
| H2 | Fraunces | 500 | `clamp(28px, 4vw, 52px)` | 1.0 | 0 |
| H3 | Inter | 600 | `clamp(20px, 2vw, 28px)` | 1.2 | 0 |
| Body | Inter | 400 | `clamp(16px, 1.15vw, 19px)` | 1.6 | 0 |
| Small | Inter | 500 | 14–15px | 1.45 | 0 |
| Label | JetBrains Mono | 500 | 12–13px | 1.2 | 0.12em, uppercase |

Rules:

- Display type sets the scene; body type does the work. Never all-caps a paragraph.
- Body measure 60–70 characters (`max-width: 62ch`).
- Numerals in mono for dates, years, and counts.
- Fonts self-hosted, subset latin, `font-display: swap`, display face preloaded.
- Fallbacks: `Georgia, serif` / `system-ui, sans-serif` / `ui-monospace, monospace`.

---

## 6. Components

### 6.1 Header

- 64px tall (56px mobile), sticky, paper background, 1px `--line` bottom border.
- Left: `Devendra` in mono uppercase. Optional "Open to work" pill with sage dot.
- Right: Work · Lab · About · Contact, then a `Resume ↗` link.
- Mobile: name + a `Menu` button that opens a full-width sheet (Work, Lab, About, Contact, Resume, Email).
- Active section gets a 2px ink underline. Hover gets a 2px underline that grows from left.

### 6.2 Hero

```
┌───────────────────────────────────────────────┐
│ OPEN TO FREELANCE + JUNIOR ROLES              │  label
│                                               │
│ Devendra                                      │  display, 2 lines max
│ Frontend developer, Ahmedabad.                │  h3, ink-soft
│                                               │
│ I build fast, clean websites — and I'm        │  body, 46ch
│ learning to make them think.                  │
│                                               │
│ [See work →]   [Email me]                     │  buttons
│                                               │
│                          ┌─────────────┐      │
│                          │ assembles   │      │  build card
│                          │ on scroll   │      │
│                          └─────────────┘      │
└───────────────────────────────────────────────┘
```

- The build card is the one piece of theatre: browser chrome, a code line, a colour strip, a tiny Avero preview. It assembles from parts over the first 40vh of scroll, then docks right.
- Text is never scaled. Only the card transforms.
- On mobile the card sits below the CTAs, static (no pin).

### 6.3 Section header

- Mono index (`02 / WORK`), H2 title, one-line note, hairline rule.
- Used by Work, Lab, About, Contact.

### 6.4 Project card

| Part | Spec |
|---|---|
| Cover | 4:3, `object-fit: cover`, 1.5px ink border, 12px radius |
| Meta row | Mono label left (type), mono year right |
| Status badge | Dot + word, sage / butter / clay tint |
| Title | H3, 2 lines max |
| Line | One sentence, ink-soft, 2 lines max |
| Hover | 4px lift, 3px offset shadow, cover outline in butter |
| Focus | 3px `--clay-text` outline, offset 4px |

Whole card is one link. Status is part of the link text for screen readers.

### 6.5 Status badge

- Pill, 24px tall, 12px mono uppercase, dot + label.
- `Client` = sage tint, `Concept` = butter tint, `Prototype` = clay tint.
- Never colour-only: the word is always present.

### 6.6 Lab card

- Compact: title, one-line "what works today", stack chips, status badge, optional link.
- No cover image required. If there is one, 16:9.

### 6.7 Skill group (About)

Three columns — **Core / Working / Learning** — each a list, no percentages, no bars.

### 6.8 Fact row

Label (mono, ink-soft) above value (Inter 600). 3 columns desktop, stacked mobile, hairline top.

### 6.9 Contact block

- H2 "Let's build something useful."
- Email as a large link with a copy button; copied state swaps icon and announces via `aria-live`.
- Row: GitHub · LinkedIn · Resume · Ahmedabad, IN (local time).
- Availability line at the bottom.

### 6.10 Progress rail

- Desktop only, right edge, 6 dots + labels on hover.
- Current section filled. Clickable, 24px hit area.
- Hidden on mobile and in reduced motion.

### 6.11 Buttons and links

- Primary: ink fill, paper text, 44px tall, 10px radius, 2px offset shadow on hover.
- Secondary: transparent, 1.5px ink border.
- Text links: underline, 2px offset; hover thickens to 2px.
- Minimum target 44×44. Cursor pointer only on real controls.

---

## 7. Pages

### 7.1 Home

1. **Hero** — identity + proof + CTA + assembling card.
2. **What I do** — three statements: Frontend first / Design-aware / Learning in public.
3. **Selected work** — pinned horizontal track, 4 cards, progress dots, "All work →".
4. **Lab** — 3–4 experiment cards, honest status.
5. **About** — 2 paragraphs, three skill columns, "More about me →".
6. **Contact** — email, links, availability.
7. **Footer** — repeat nav, credits, year.

### 7.2 Work index (`/work`)

- Section header + filter chips (All / Client / Concept / Prototype).
- 2-column grid (1 mobile), 6px gap in meta, 32px row gap.
- Empty state if a filter has nothing: "Nothing here yet."

### 7.3 Case study (`/work/:slug`)

- 12-col: text column 7 cols offset 1; images full-bleed.
- Order: title, status/role/stack/year, problem, what I built, what works today, gallery, links, next project.
- Sticky mini-header appears after the hero with the project name + back link.

### 7.4 Lab (`/lab`)

- Intro line, then cards grouped: AI / Automation / Games.
- Each card states what works and what doesn't.

### 7.5 About (`/about`)

- Portrait (optional), 3-paragraph bio, skills, tools, career direction, "Currently" block.
- Ends with contact CTA, not a dead end.

### 7.6 Contact (`/contact`)

- Same component as home contact, plus a short "what I can help with" list and expected reply time.

### 7.7 404

- "This page took a coffee break." + links home/work. Keep the tone, not the joke twice.

---

## 8. Interaction & motion

| Token | Value | Use |
|---|---|---|
| `fast` | 120ms | Hover, focus, colour |
| `base` | 200ms | Buttons, cards, underline |
| `slow` | 400ms | Image reveal, section enter |
| `scene` | 600ms | Hero card assembly beats |
| Easing | `cubic-bezier(.2,.8,.2,1)` | Default |
| Easing out | `cubic-bezier(.16,1,.3,1)` | Large moves |

Rules:

- Animate `transform` and `opacity` only.
- Reveal on enter: 16–24px rise + fade, once, 60ms stagger, max 4 items.
- Hero pin: one timeline, scrub-linked, labels for section jumps.
- Work track: one horizontal translate tied to scroll progress; arrow buttons on mobile.
- No parallax on text. No cursor follower. No audio.
- Stop everything under `prefers-reduced-motion`; the page stays identical minus motion.

---

## 9. Responsive behaviour

| Element | Desktop | Tablet | Mobile |
|---|---|---|---|
| Header | 64px, full nav | 64px, full nav | 56px, sheet menu |
| Hero display | 11vw | 13vw | 15vw, 2–3 lines |
| Hero card | docked right | below CTA | below CTA, static |
| Work | pinned horizontal | 2-col grid | 1-col stack + arrows |
| Lab | 2-col | 2-col | 1-col |
| About | 7/5 split | stacked | stacked |
| Progress rail | visible | visible | hidden |
| Images | full-bleed inside grid | same | edge-to-edge |

Mobile specifics:

- 16px body minimum; no horizontal page scroll.
- The horizontal work track becomes a scroll-snap row with visible arrows (not a pinned hijack).
- Tap targets 44px; no hover-only information.
- The hero card never pins; it loads as a static image of the assembled state.

---

## 10. States and edge cases

- **Images:** reserve aspect ratio; sage tint placeholder; `loading="lazy"` below the fold.
- **Long titles:** clamp to 2 lines, no ellipsis mid-word.
- **Missing links:** hide the row, don't render a dead anchor.
- **No JS:** all sections visible in normal flow, nav anchors work, cards link normally.
- **Slow network:** hero text first, images after; no layout shift.
- **Reduced motion:** no pinning, no scrub, no scroll hijack.
- **Print:** stacked, ink on white, URLs shown.

---

## 11. Accessibility

- Landmarks: header, nav, main, footer; one H1 per page; headings in order.
- Skip link first in tab order.
- Visible focus on every control, 3px `--clay-text`, 2px offset.
- Status badges include their word — never colour alone.
- Images: alt describes the content ("Avero Café logo on a storefront sign"), not "image".
- Copy-email result announced with `aria-live="polite"`.
- Contrast targets: body ≥ 7:1, large text ≥ 4.5:1, UI borders ≥ 3:1.
- Motion honours the OS setting; nothing auto-plays.

---

## 12. Voice and microcopy

- Short sentences. Verbs first. No "passionate", "innovative", "crafting experiences".
- Say what it is: "A café brand concept. Logo, palette, packaging and a two-screen web UI."
- Status words: Client / Concept / Prototype. Never "case study" for an experiment.
- CTA language: "See work", "Email me", "Read the case study". No "Let's talk" twice on one page.
- Numbers only when true: years, project count, response time.

---

## 13. Design QA checklist

- [ ] 360px, 768px, 1024px, 1440px all clean
- [ ] No horizontal scroll anywhere except the mobile work row
- [ ] Every card link opens a real page
- [ ] Status badge on every project
- [ ] Hero readable in 2 seconds: name, role, location, CTA
- [ ] Reduced-motion mode has all content
- [ ] Keyboard-only pass: skip link → nav → hero CTAs → cards → contact
- [ ] Focus visible on every control
- [ ] Images ≤250 KB, correct aspect ratio, alt text
- [ ] No all-caps paragraphs
- [ ] Clay text only at AA size
- [ ] Print stylesheet readable
- [ ] 404 and empty filter states exist
- [ ] Copy-email works and announces
- [ ] No dead `[ADD]` links in production
- [ ] Mobile menu traps focus and closes on Escape
