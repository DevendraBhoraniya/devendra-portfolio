# Fix plan — closing the gaps from FRAME_ANALYSIS.md

Basis: `FRAME_ANALYSIS.md` (frame-by-frame ref vs site, 2026-12-11).
Constraints kept: my content/copy, palette, scene order (incl. lab),
one master scrubbed timeline, reduced-motion/mobile fallbacks.
One commit per phase; verify after each phase before moving on.

Success criteria: per-scene screenshots match ref composition class;
beliefs/work moving-share (≥2.0) within ~5pts of ref segmented values
(beliefs 19.4, work 21.8); no regressions in rail/boundary checks.

---

## Phase 1 — Work: cards dominate the frame (largest visual gap)

Evidence: ref work frame = cards bleed edge-to-edge, tiny head labels,
no intro column. Mine wastes ~40% width on a permanent intro block and
cards are smaller (mv2 7.4% vs ref 21.8%).

Changes (`src/home.css`, work section only):
- `.work-body`: grid → block flow. `.work-intro` becomes a head row:
  `display:flex; align-items:baseline; justify-content:space-between`
  with title dropping from mega (~84px) to `clamp(22px, 3vw, 40px)`,
  copy inline muted next to it, "All work" link at right.
- `.work-tile`: width `clamp(340px, 42vw, 700px)` →
  `clamp(420px, 56vw, 880px)`; `.work-tile-cover` height
  `clamp(200px, 30vh, 330px)` → `clamp(260px, 44vh, 500px)`.
- Rail bleeds both edges: `.work-rail { margin: 0 calc(var(--edge) * -1); }`
  (left margin added; right already negative). Keep 18% mask fades.
- Head row margin-bottom ~28px so cards start below header zone.

Timeline: unchanged (intro chars → copy → tiles stagger → rail → exit).
`getWorkRailX()` auto-adapts to new tile widths.

Mobile: `.work-body` is already `display:block` ≤900px (index.css) —
head stacks above rail naturally. Verify tile cover contents (absolute
inset art) still read at 880px desktop width; scale tile-screen fonts
up ~15% if cramped.

Verify: screenshots at work start / mid-rail / rail-end; rail-end
`lastRight ≤ wrapRight`; 390px work screenshot readable.

## Phase 2 — Hero: character-led, lid opens on scroll, thoughts escape

Evidence: ref hero frame is character-dominant (waving figure right of
centre, lid rotating open as you scroll, thought dots popping out of the
head, birds idle). Mine is monitor-led, character small in the corner.

Changes:
- Scale up `.hero-character`: `clamp(120px, 12.5vw, 185px)` →
  `clamp(190px, 21vw, 320px)`, anchored `right: 3%; bottom: 10%`.
  Shrink monitor assembly slightly (`.hero-art` width cap ~62%) so the
  character owns the right half. Name/selection box unchanged (top).
- Lid on scroll (port OPEN block timings): in master tl at 0.05:
  `.machine-lid` rotation −7→−78, 0.8 power2.inOut, svgOrigin '400 142'
  (same origin boot already sets), immediateRender:false. Boot's scaleY
  lid tween is a different property — no conflict.
- Thoughts: add 5 glyph spans (✦ ● ◆ shapes as text, class
  `.hero-thought`) absolutely positioned around the character's head
  (right side, above monitor). Master tl @0.3: scale 0→1, opacity
  0→1, yPercent 160→0, stagger .06, .55 back.out(1.8) — ref values.
  Idle bob: CSS keyframes translateY sine, paused outside hero via the
  existing inactive-scene rule. Close at contact−0.7: scale→.85 (ref).
- Keep: name condense/drag intro (boot), birds, dust, bob — already in.

Verify: screenshots at story 0.4 (lid opening), 1.4 (thoughts out),
contact (lid closing). Mobile: thoughts hidden ≤900px if crowded
(character shrinks via clamp vw anyway).

## Phase 3 — Beliefs: bigger type, more motion area

Evidence: ref beliefs mv2 19.4% vs mine 6.2%; ref B headlines are large
serif sentences filling width. Mine B headlines are 54px caps centred
with large empty surrounds.

Changes (`src/home.css` beliefs block):
- `.belief-beat h3`: `clamp(28px, 4vw, 54px)` → `clamp(34px, 5.2vw, 76px)`,
  switch family to serif display (ref B headlines are serif, sentence
  case — keep my titles' text, drop uppercase mega styling for B beats).
- `.belief-beat p`: max-width 44ch → 52ch, font `clamp(14px,1.3vw,18px)`
  → `clamp(15px, 1.5vw, 21px)`.
- `.belief-statement`: `clamp(32px, 4.6vw, 74px)` →
  `clamp(36px, 5.4vw, 86px)`.
- `.belief-d h2`: max 64px → 78px.
No timeline changes (durations/eases already ported).

Verify: beliefs segment re-record (11.5s clip) → mv2 target ≥12%;
screenshots B1/B3 at 1440 + 390.

## Phase 4 — Contact loop-close (OPTIONAL, structural)

Evidence: ref contact zooms BACK OUT to the hero frame (scale 22→1,
alpha-in delayed), redraws selection, "GET IN TOUCH" on the character.
Mine is a separate scene with tunnel return only.

Cost/benefit: mine would need the hero section's scale-22 end-state
reversed at contact start (fromTo scale 22→1 power3.out 1.0 +
alpha-in 0.32 power1.inOut, ported) layered over the contact scene,
plus nail the email link onto the hero frame — the email currently
lives in the contact scene, so the loop-close hides it. Recommendation:
**skip** unless you want the loop; the tunnel return already gives the
"back out" sensation. If pursued: hide contact content except email,
show hero section above it from contact+0.5s, move CopyEmail into hero
foot area. Half-day of fiddly z-order/scale work. Decide before Phase 1.

## Phase 5 — Idle-life leftovers (small)

- Beliefs D doodles: pointer parallax via quickTo x/y (0.9 power3.out,
  depth per doodle) — port of ref `drift()`. ~20 lines in Home.jsx,
  cleanup on unmount. Only active while beliefs scene passes.
- Care paper-plane trail: small SVG path top-right of care scene,
  clip-wipe draw on enter (0.8 none) + tiny plane glyph sliding along
  (0.8 power2.out). Optional garnish; skip if Phase 1–3 land well.

## Phase 6 — Verification pass

- Re-record mine (linear lenis, same protocol as FRAME_ANALYSIS) +
  ref segmented stats already on file → compare per-scene mv2/dup.
- Boundary/rail probes unchanged (beats untouched except beliefs
  already at 11.5 — phases 1–3 and 5 don't move STARTs).
- Screenshots: hero (lid/thoughts), work start/mid/end, beliefs B/C/D,
  mobile hero + work + beliefs at 390px.
- `npm run lint`, `npm run build`, vitest, CI green per phase.

## Order & commits

1. Phase 1 (work layout) — biggest visual win, low risk.
2. Phase 3 (beliefs type) — CSS-only, trivial.
3. Phase 2 (hero character/lid/thoughts) — most new motion, verify carefully.
4. Phase 5 (parallax doodles) — garnish.
5. Phase 4 (contact loop) — only on explicit go-ahead.
6. Phase 6 verification + report numbers appended to FRAME_ANALYSIS.md.
