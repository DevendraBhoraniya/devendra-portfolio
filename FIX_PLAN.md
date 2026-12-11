# Improvement plan — motion design like the reference, on my own site

Basis: `FRAME_ANALYSIS.md`. Direction (corrected): **not** a copy of the
reference — take its motion design language (big kinetic type, sequential
sub-beats, elements flying/popping in sequence, full-frame moments) and
apply it to my content, layout identity, and illustration.

## Done (this pass)

- **Work dominates the frame.** Intro column → slim head row (title
  `clamp(24px,3vw,42px)`, copy inline, link right); tiles widen to
  `clamp(420px,56vw,880px)` with `44vh` covers; rail bleeds both edges.
  Motion: head rises, cards stagger in, track scrubs — unchanged timing.
- **Beliefs type scaled up** toward ref presence: B headlines 54→72px,
  body 18→20px/52ch, A statement →86px, D headline →72px. Sub-beat
  structure from the previous pass unchanged.
- **Hero life on scroll:** three glyph chips (✦, </>, ⌘) pop around the
  monitor at story 0.35 (`back.out(1.8)` stagger) — my elements, ref's
  entrance grammar. Character/birds/dust/bob already restored earlier.
- **Contact terminal** lines stagger in one-by-one instead of the whole
  block sliding.

## Backlog (own-motion improvements, in rough priority order)

1. **Lab variety:** rows currently fade up uniformly. Give the list a
   left-slide + index-pop stagger (own variation, no ref equivalent).
2. **Care settle:** slow push-in drift on the statement during its hold
   (like beliefs D camera feel), tags pop stagger exists.
3. **Beliefs D doodle parallax:** pointer-drift on the corner glyphs
   (quickTo 0.9 power3.out) — the one ref mechanism worth borrowing.
4. **Work head micro-motion:** head row elements currently ride the
   intro reveal; add a hairline rule that wipes under the title.

Deliberately not doing: reference's lid-open/thoughts system, its
contact zoom-back-to-hero loop, its sound pill, its character. Those are
its content and structure, not motion language.

## Verification (per change)

- Screenshots at scene mids (work start/mid/end, hero chips at 1.2s,
  beliefs B1, contact terminal) + rail-end unclipped check.
- 390px: work head stacks, beliefs stage holds height, chips hidden
  by wrapper overflow (scene-inner) — spot-check.
- lint / build / vitest / CI green; numbers appended after a re-record
  if the change is metric-relevant.
