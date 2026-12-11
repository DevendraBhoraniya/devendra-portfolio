# Frame-by-frame analysis: reference vs this site

Date: 2026-12-11. Method: both sites recorded in headless Chromium (1440×900,
GPU-raster flags, Playwright screencast at 25fps), decoded to 320×180 grayscale,
mean absolute frame difference computed per frame. Reference scroll was driven
by real wheel events (its lenis `scrollTo` stalls under headless ticker
starvation); this site by a linear lenis scroll. Story-time alignment was
calibrated from known background-colour reaches (ref offset 2.65s via anchor
search; mine 3.58s via craft-butter reach, sheet-verified). Reference
per-scene stats come from background-colour segmentation of the wheel-paced
recording, so its pace is non-uniform — treat cross-site numbers as indicative,
not exact. Scene-mid frames were captured by direct timeline jumps and are
exact in both.

## Visual frame-by-frame (scene mids)

| # | Reference frame | This site (matched scene) | Gap |
|---|---|---|---|
| 1 | Hero ~0.8s: name inside drawn selection box, character huge right-of-centre waving, lid open with thought dots escaping, birds at left, idle cursor inside box | Hero: centred serif name in selection box (cursor drags it in), monitor centre, character small bottom-right, birds top-right | Ref character dominates frame; mine is monitor-led. Thoughts/lid-on-scroll not ported |
| 2 | Dive ~1.9s: tunnel rings squashed ellipse rushing past, heroInner magnified ×22 | Dive ~3.4s: rings (now visible) + hero letters zooming through camera, "Hi, I'm" emerging | Structure matches; ref dive starts earlier relative to hero span |
| 3 | Hello ~4.2s: massive centred tilted type fills width, squiggle, sparks scattered, small centred caption | Hello ~5.9s: centred tilted name w/ shadow, squiggle, sparks in margins, centred lede | Close. Ref type is larger relative to frame |
| 4 | Systems ~6.8s: giant word right-aligned, swatches mid-flight onto it, small "I BUILD" above | Craft ~9.0s: keyword left with swatches assembled + card popped beside it | Ref word is bigger and right-weighted; card in ref pops after swatches land on the word itself |
| 5 | Beliefs A ~9.6s: "7+ YEARS." giant serif + drawn underline + small caps line, alone | Beliefs A ~12.0s: statement serif + drawn underline, alone | Matches structure; ref statement larger |
| 6 | Beliefs B ~12.3s: mostly empty frame, previous belief exited, next headline rising ("I design for…") | Beliefs B ~16.5s: mid-split headline rise ("SAY WHAT IS R…") | Both airy by design; ref B headlines are serif sentences, mine condensed caps |
| 7 | Beliefs C ~15.2s: small muted line + huge shouty amp line with strike through one word | Beliefs C ~19.0s: "NO FILLER." mega pop + underline wipe beneath | Ref strike crosses a word mid-line; mine underlines the whole word — deliberate per your earlier request |
| 8 | Beliefs D ~17.4s: serif invitation headline, two support lines, drawn doodle icons at edges (pen, bezier, swatches, card, flag) that drift with pointer | Beliefs D ~21.3s: serif callback headline + one line + three glyph doodles at corners | Ref doodles are drawn icons w/ pointer parallax; mine are type glyphs |
| 9 | Based ~19.8s: giant two-line place name left, auto crossing bottom, palms parallax, caption | Place ~31.3s: serif line left, hills parallax, vehicle crossing bottom | Close in structure; ref type bigger, vehicle is a detailed auto-rickshaw |
| 10 | Work ~23.5s: cards bleed edge-to-edge, full-frame images, tiny head labels above each | Work ~24.5s: intro column left, smaller cards right | Ref has no intro column; cards dominate. Mine narrowed intro but it remains |
| 11 | About ~26.8s: left-aligned serif statement on red, faint paper-plane trail top-right, small print below | Care ~34.1s: statement + columns + tags all on screen at once | Ref is one statement + whisper print; mine is denser |
| 12 | Contact ~29.6s: zoomed back out to hero frame, lid open, "GET IN TOUCH" on character, selection box redrawn | Contact ~36.8s: separate closing scene, headline + email + pointing character + tunnel return | Ref closes the loop to hero; mine is its own scene (no zoom-out return) |

## Numeric per-scene motion (320×180 mean abs diff; dup = frames <0.5, mv2 = frames ≥2.0)

| Scene | Ref dup% | Ref mv2% | Mine dup% | Mine mv2% | Notes |
|---|---|---|---|---|---|
| hero | 82.2 | 3.0 | 84.0 | 6.0 | Ref segment inflated by lenis stall at intro |
| hello | 64.9 | 26.0 | 89.2 | 6.5 | Ref giant chars = more area in motion |
| systems/craft | 63.5 | 18.9 | 76.4 | 22.2 | Closest match of the set |
| beliefs | 62.2 | 19.4 | 81.9 | 6.2 | Ref: 4 sub-beat swaps; mine: smaller text area |
| based/place | 62.6 | 25.7 | 75.4 | 18.5 | Vehicle crossing both |
| work | 63.6 | 21.8 | 91.9 | 7.4 | Ref track moves full-frame imagery continuously |
| about/care | 80.6 | 11.1 | 79.5 | 11.5 | Parity |
| contact | 82.1 | 4.3 | 78.2 | 12.7 | Ref contact is mostly the zoom-out settle |
| lab (mine only) | — | — | 88.7 | 9.7 | No ref equivalent |

Overall (scroll portion): ref dup 74.1%, moving≥2 11.5%, moving≥0.5 25.9%,
variation 2.07 · mine dup 83.4%, moving≥2 9.5%, moving≥0.5 16.6%, variation 1.57.
Burst length saturates at 100% <0.15s for **both** sites under 25fps screencast
capture (median burst 0.04s = 1 frame) — the burst metric is capture-bound at
this frame rate and does not discriminate between the sites.

## Ranked gaps

1. **Work layout** — ref cards bleed full-frame edge-to-edge with no intro
   column. Biggest visual difference remaining. Fix: drop/narrow the intro
   block further and let cards run wall-to-wall (title becomes a small head
   label above the rail, like ref's `.work-head`).
2. **Hero composition** — ref character is the hero (huge, waving, lid opens
   on scroll, thoughts escape). Mine is monitor-led with a small character.
   Fix if wanted: enlarge character, add lid-open-on-scroll + thought pops
   (reference OPEN block timings already extracted).
3. **Beliefs motion area** — ref B/C swaps are full-width type; mine are
   smaller. Enlarging B headlines/body toward ref sizes closes most of the
   mv2 gap (19.4% vs 6.2%).
4. **Contact loop** — ref zooms back out to the hero frame (selection box
   redraws, "GET IN TOUCH" on the character). Mine is a separate scene.
   Structural; only worth doing if you want the loop closed.
5. **Idle life** — ref dust/birds/thoughts/cursor-wander now mostly matched
   (dust, birds, wave, bob restored). Remaining: thought bubbles in hero,
   pointer-parallax doodles in beliefs D, paper-plane trail in about.

## Method notes / caveats

- Reference lenis `scrollTo` stalls for ~20s under headless ticker starvation
  (its animation is ticker-driven); wheel-event pacing was used instead,
  which makes its velocity non-uniform — per-second series are therefore not
  directly comparable, per-scene segmentation by background colour is.
- This site's recording used linear lenis scroll (verified aligned via
  contact sheet: every labelled frame landed on its intended scene).
- All scene-mid stills were captured by direct timeline jumps (exact story
  positions), independently of the video recordings.
- Screencast caps at 25fps for both sites; a 60fps desktop capture would
  raise duplicate percentages for both (per-frame change halves).
