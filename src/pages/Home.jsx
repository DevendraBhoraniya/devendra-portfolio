import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TextPlugin } from 'gsap/TextPlugin'
import { site } from '../content/site'
import { projects } from '../content/projects'
import { lab } from '../content/lab'
import Header from '../components/Header'
import HeroMachine from '../components/HeroMachine'
import SplitText from '../components/SplitText'
import StatusBadge from '../components/StatusBadge'
import CopyEmail from '../components/CopyEmail'
import Character from '../components/Character'
import Cursor from '../components/Cursor'
import Dust from '../components/Dust'
import { getLenis } from '../lib/lenis'
import usePageMeta from '../hooks/usePageMeta'
import { slides, SLIDE_COUNT } from '../constants'

gsap.registerPlugin(ScrollTrigger, TextPlugin)

const pinQuery = '(min-width: 901px) and (prefers-reduced-motion: no-preference)'

// Story map, in seconds of scroll, ported from the reference timeline:
// hero 3.9, hello 3.7, systems 2.85, beliefs 9.15 (expanded to 11.5 for its
// four sub-beats), based 2.2, work 5.4,
// about 3.1, contact 2.1 (30.3 total). Lab has no reference equivalent and
// keeps its own 2.5s beat between work and place.
const BEATS = [
  ['hero', 3.7],
  ['hello', 3.7],
  ['craft', 3.5],
  ['beliefs', 11.5],
  ['work', 5.0],
  ['lab', 3.0],
  ['place', 3.2],
  ['care', 3.6],
  ['contact', 3.2],
]
const STORY = BEATS.reduce((sum, [, seconds]) => sum + seconds, 0)
const START = BEATS.reduce((starts, beat, i) => {
  starts.push(i === 0 ? 0 : starts[i - 1] + BEATS[i - 1][1])
  return starts
}, [])
// Reference maps 30.3 units onto 2850vh (~817px per unit at 900px viewport);
// 94vh per second matches that scroll density here.
const SCENE_VH = 94
// Each half of a scene change: the outgoing scene exits over this long, and
// only then does the incoming one enter over the same span. Colour is the
// only thing allowed to cross the boundary, and it starts at the boundary so
// the next scene's colour never flashes through the outgoing one.
const HANDOFF = 0.7

const INTRO_KEY = 'devendra:intro-seen'
const introSeen = () => {
  try {
    return sessionStorage.getItem(INTRO_KEY) === '1'
  } catch {
    return false
  }
}
const rememberIntro = () => {
  try {
    sessionStorage.setItem(INTRO_KEY, '1')
  } catch {
    /* storage disabled: the intro simply plays again */
  }
}

const craft = [
  { title: 'Frontend first', body: 'React, Next.js, Tailwind and responsive layouts. Interfaces that load fast and hold together on a phone.' },
  { title: 'Design-aware', body: 'Figma, UI/UX and brand basics. I can take a design from a frame to a working build without losing the details.' },
  { title: 'Learning in public', body: 'Backend, Python and RAG are developing skills. The experiments are labelled as experiments, not client work.' },
]

const beliefs = [
  { title: 'Useful before impressive', body: "Avero is a café that doesn't exist — the site still has to sell the coffee." },
  { title: 'Frontend first', body: "React and Next.js, layouts that hold on a 390px phone. Fast isn't a feature; it's the baseline." },
  { title: 'Say what is real', body: 'Avero is a concept. Gita GPT and Voxen are prototypes. None of them are client work.' },
]

const facts = [
  { label: 'Based in', value: 'Ahmedabad, India' },
  { label: 'Focus', value: 'Frontend and web interfaces' },
  { label: 'Currently', value: 'Building this site and Voxen' },
]

const tools = ['React', 'Next.js', 'JavaScript', 'Tailwind CSS', 'Figma', 'GSAP', 'Python', 'Git']

const wave = [10, 18, 30, 42, 24, 36, 48, 30, 20, 28, 14, 22]

const rings = [148, 128, 110, 92, 76, 62, 49, 38, 29, 21, 15]

export default function Home() {
  usePageMeta(
    '',
    'Devendra is a frontend developer in Ahmedabad, building fast, clean websites with React and Next.js.',
  )

  const [pinned, setPinned] = useState(() => window.matchMedia(pinQuery).matches)
  const [active, setActive] = useState(0)

  const scrollRef = useRef(null)
  const bootTlRef = useRef(null)
  const cursorHanded = useRef(false)

  // Work rail helper - defined at component level so it's always available
  const getWorkRailX = () => {
    const row = document.querySelector('.work-row')
    const rail = document.querySelector('.work-rail')
    if (!row || !rail) return 0
    return -Math.max(0, row.scrollWidth - rail.clientWidth + 24)
  }

  useEffect(() => {
    const mq = window.matchMedia(pinQuery)
    const update = () => setPinned(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  // Stacked fallback (mobile / reduced motion): stage palette and rail follow
  // whichever scene sits under the viewport centre.
  useEffect(() => {
    if (pinned) return
    const sections = [...document.querySelectorAll('.scene')]
    if (!sections.length || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(Number(entry.target.id.replace('scene-', '')) || 0)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach(section => io.observe(section))
    return () => io.disconnect()
  }, [pinned])

  // Boot sequence on mount (time-based, not scroll-triggered). There is no boot
  // on the stacked fallback, and returning visitors skip straight to the end.
  useEffect(() => {
    if (!window.matchMedia(pinQuery).matches) return

    const wrap = document.querySelector('.hero-name-wrap')
    const mid = document.querySelector('.hero-mid')
    const cursorEl = document.querySelector('.hero-cursor')
    const bounds = () => {
      if (!wrap || !mid) return { x: 0, y: 0 }
      const a = mid.getBoundingClientRect()
      const n = wrap.getBoundingClientRect()
      return { x: n.left - a.left, y: n.top - a.top }
    }

    // Figma-style resize: after the intro, drag any corner handle to scale
    // the name; the dimension label tracks the live size.
    let cleanupResize = null
    const enableResize = () => {
      const handles = [...document.querySelectorAll('.hero-select .h')]
      if (!handles.length || !wrap) return
      let drag = null
      const centre = () => {
        const r = wrap.getBoundingClientRect()
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
      }
      const down = e => {
        const c = centre()
        drag = {
          d: Math.hypot(e.clientX - c.x, e.clientY - c.y) || 1,
          s: gsap.getProperty(wrap, 'scale') || 1,
        }
        e.currentTarget.setPointerCapture?.(e.pointerId)
        e.preventDefault()
      }
      const move = e => {
        if (!drag) return
        const c = centre()
        const ratio = Math.hypot(e.clientX - c.x, e.clientY - c.y) / drag.d
        const s = gsap.utils.clamp(0.4, 2.5, drag.s * ratio)
        gsap.set(wrap, { scale: s, transformOrigin: '50% 50%' })
        const dim = document.querySelector('.hero-dim')
        if (dim) dim.textContent = `${Math.round(wrap.offsetWidth * s)} × ${Math.round(wrap.offsetHeight * s)}`
      }
      const up = () => {
        drag = null
      }
      handles.forEach(h => h.addEventListener('pointerdown', down))
      window.addEventListener('pointermove', move)
      window.addEventListener('pointerup', up)
      cleanupResize = () => {
        handles.forEach(h => h.removeEventListener('pointerdown', down))
        window.removeEventListener('pointermove', move)
        window.removeEventListener('pointerup', up)
      }
    }

    gsap.set('.machine-lid', { svgOrigin: '400 142' })
    gsap.set('.boot-line', { opacity: 0, y: 8 })
    gsap.set('.machine-boot', { opacity: 1 })
    gsap.set('.machine-screen', { opacity: 0 })
    gsap.set('.machine-lid', { opacity: 0, scaleY: 1 })
    gsap.set('.scroll-hint', { opacity: 0, y: 20 })
    gsap.set('.hero-dim', { opacity: 0 })
    gsap.set('.hero-select-label', { opacity: 0 })
    if (cursorEl && wrap) {
      gsap.set(cursorEl, {
        x: () => bounds().x + wrap.offsetWidth + 120,
        y: () => bounds().y + wrap.offsetHeight + 160,
        opacity: 0,
      })
    }

    const selectEl = document.querySelector('.hero-select')
    if (selectEl) gsap.set(selectEl, { attr: { inset: '-8px -12px' } })

    if (introSeen()) {
      gsap.set('.boot-line', { opacity: 1, y: 0 })
      gsap.set('.machine-boot', { opacity: 0 })
      gsap.set('.machine-screen', { opacity: 1 })
      gsap.set('.machine-lid', { opacity: 1, scaleY: 1 })
      gsap.set('.scroll-hint', { opacity: 1, y: 0 })
      gsap.set('.typed-text', { text: 'open /mind' })
      gsap.set('.hero-name', { opacity: 1, scale: 1, letterSpacing: '-0.01em', fontWeight: 600 })
      gsap.set('.hero-dim', { opacity: 1 })
      gsap.set('.hero-select-label', { opacity: 1 })
      enableResize()
      return () => cleanupResize?.()
    }

    // After the drag, the prop cursor wanders the name until the visitor's own
    // mouse takes over — that is when the custom cursor becomes the real one.
    let idleTween = null
    const startIdle = () => {
      if (!cursorEl || !wrap) return
      idleTween = gsap.to(cursorEl, {
        x: () => bounds().x + wrap.offsetWidth * gsap.utils.random(0.6, 0.97),
        y: () => bounds().y + wrap.offsetHeight * gsap.utils.random(0.2, 0.9),
        duration: 2.6,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        repeatRefresh: true,
      })
    }
    const handOff = () => {
      idleTween?.kill()
      if (cursorEl) gsap.to(cursorEl, { opacity: 0, duration: 0.4 })
    }
    window.addEventListener('pointermove', handOff, { once: true })

    // Boot timeline - plays automatically on mount (~3s total)
    bootTlRef.current = gsap.timeline({
      defaults: { ease: 'power2.out', immediateRender: true },
    })
      // Name grows small->full and condenses wide->tight, weight 300->600
      .fromTo('.hero-name',
        { letterSpacing: '0.32em', opacity: 0, scale: 0.86, fontWeight: 300 },
        { letterSpacing: '-0.01em', opacity: 1, scale: 1, fontWeight: 600, duration: 1.5, ease: 'expo.out' }, 0)
      // Boot lines appear
      .to('.boot-line', { opacity: 1, y: 0, stagger: 0.09, duration: 0.5, ease: 'power2.out' }, 0)
      // Boot cursor blinks
      .to('.boot-cursor', { opacity: 0, duration: 0.45, repeat: 2, yoyo: true, ease: 'power1.inOut' }, 0.25)
      // Boot fades out, portal screen fades in
      .to('.machine-boot', { opacity: 0, duration: 0.5, ease: 'power2.inOut' }, 0.55)
      .to('.machine-screen', { opacity: 1, duration: 0.5, ease: 'power2.inOut' }, 0.55)
      // Portal rings pulse
      .to('.machine-rings circle', { opacity: 0.8, stagger: 0.08, duration: 0.35, repeat: 1, yoyo: true, ease: 'power1.inOut' }, 0.55)
      // Lid opens to reveal prompt
      .to('.machine-lid', { opacity: 1, scaleY: 1, duration: 0.65, ease: 'power2.inOut' }, 0.85)
      // Typing animation on the last prompt line
      .to('.typed-text', { text: 'open /mind', duration: 0.9, ease: 'none' }, 1.05)
      // Scroll hint arrives as the name settles
      .to('.scroll-hint', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 2.4)
      // Dimension label counts live during the drag, then stays
      .to('.hero-dim', { opacity: 1, duration: 0.3, ease: 'power1.out' }, 1.85)
      .to('.hero-select-label', { opacity: 1, duration: 0.3, ease: 'power1.out' }, 2.6)
      .add(startIdle, 2.9)

    // Cursor glides to the name's top-left handle, then drags: the selection
    // box grows from that corner (width/height, like a real resize) with its
    // dimension label counting live, Figma-style.
    if (cursorEl && wrap) {
      const dimEl = document.querySelector('.hero-dim')
      bootTlRef.current
        .to(cursorEl, {
          opacity: 1,
          x: () => bounds().x - 14,
          y: () => bounds().y - 10,
          duration: 0.8,
          ease: 'power3.inOut',
        }, 1.05)
        .to(cursorEl, {
          x: () => bounds().x + wrap.offsetWidth + 10,
          y: () => bounds().y + wrap.offsetHeight + 6,
          duration: 0.9,
          ease: 'power2.inOut',
        }, 1.85)
        .fromTo(selectEl, { width: 0, height: 0 },
          {
            width: () => wrap.offsetWidth + 24,
            height: () => wrap.offsetHeight + 16,
            duration: 0.9,
            ease: 'power2.inOut',
            onUpdate() {
              if (dimEl && selectEl) {
                dimEl.textContent = `${Math.round(selectEl.offsetWidth)} × ${Math.round(selectEl.offsetHeight)}`
              }
            },
          }, 1.85)
    }

    bootTlRef.current.eventCallback('onComplete', enableResize)

    return () => {
      bootTlRef.current?.kill()
      idleTween?.kill()
      cleanupResize?.()
      window.removeEventListener('pointermove', handOff)
    }
  }, [])

  // One master timeline for the whole story, scrubbed by one ScrollTrigger.
  // Scene i owns [START[i], START[i] + length) of a 40.4s story, so adding or
  // resizing a scene only moves the beats after it.
  useEffect(() => {
    if (!pinned) return
    const scroller = scrollRef.current
    if (!scroller) return

    const sceneEls = [...scroller.querySelectorAll('.scene')]
    const stageEl = scroller.querySelector('.stage')
    const machineEl = scroller.querySelector('.machine-svg')
    const labelEl = scroller.querySelector('.scene-label')

    // Colour pacing mirrors the CSS palette, but is driven by the timeline so
    // scenes shift colour during the handoff instead of snapping on a class.
    const sceneBg = ['#191411', '#121c18', '#e8c978', '#211a16', '#5c6a50', '#ded2bf', '#14343b', '#55332c', '#171310']
    const portalTo = color => ({
      '--hm-portal-0': color,
      '--hm-portal-46': color,
      '--hm-portal-76': color,
      '--hm-portal-100': color,
    })

    // The stage is a fixed panel, so a short viewport gets a smaller content
    // scale instead of clipped scenes. CSS owns the actual fit.
    let lastFit = 0
    const fitStage = () => {
      if (!stageEl) return
      const fit = Number(Math.max(0.78, Math.min(1, stageEl.clientHeight / 780)).toFixed(3))
      if (fit === lastFit) return
      lastFit = fit
      stageEl.style.setProperty('--fit', String(fit))
      ScrollTrigger.refresh()
    }

    const handoffCursor = () => {
      if (cursorHanded.current) return
      const target = scroller.querySelector('.contact-scene .mail-link')
      if (!target) return
      const rect = target.getBoundingClientRect()
      if (!rect.width) return
      cursorHanded.current = true
      window.dispatchEvent(new CustomEvent('cursor:handoff', {
        detail: { x: rect.right + 10, y: rect.bottom - 4, text: 'say hi' },
      }))
    }

    const sync = progress => {
      const time = progress * STORY
      let next = 0
      for (let i = 0; i < SLIDE_COUNT; i++) if (time >= START[i] - 1e-4) next = i
      setActive(current => (current === next ? current : next))
      // Bottom timeline steps at scene boundaries: a segment lights only once
      // its scene has fully entered (START + HANDOFF), never mid-transition.
      let entered = 0
      for (let i = 1; i < SLIDE_COUNT; i++) if (time >= START[i] + HANDOFF) entered = i
      scroller.querySelectorAll('.scene-rail li').forEach((li, i) => {
        li.classList.toggle('is-active', i === entered)
        li.classList.toggle('is-done', i < entered)
        const btn = li.querySelector('button')
        if (btn) btn.setAttribute('aria-current', i === entered ? 'true' : 'false')
      })
      if (time >= START[SLIDE_COUNT - 1] + 2.9) handoffCursor()
      if (next > 0) rememberIntro()
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'none' }, paused: true })
      const pick = sel => scroller.querySelectorAll(sel)
      // A staggered fromTo only applies its "from" state to the first target,
      // so every target is hidden up front and then animated with .to().
      const reveal = (sel, from, to, at) => {
        gsap.set(pick(sel), from)
        tl.to(pick(sel), to, at)
      }

      slides.forEach((slide, i) => tl.addLabel(slide.id, START[i]))

      // Handoff: the outgoing scene finishes exactly where the incoming one
      // starts. Scenes with a reference-style exit (title zoom, word zoom,
      // track slide, scale-down) register their own below and are skipped here.
      const CUSTOM_EXIT = new Set([1, 2, 4, 6, 7])
      sceneEls.forEach((el, i) => {
        if (i === 0) {
          tl.set(el, { opacity: 1, scale: 1, yPercent: 0 }, 0)
        } else {
          // Hello arrives early so its chars fly in while the tunnel blasts past.
          const enterAt = i === 1 ? START[i] - 0.7 : START[i]
          tl.fromTo(
            el,
            { opacity: 0, scale: 0.96, yPercent: 1.5 },
            { opacity: 1, scale: 1, yPercent: 0, duration: HANDOFF, ease: 'power2.inOut' },
            enterAt,
          )
        }
        if (i === 0) {
          tl.to(el, { scale: 22, yPercent: 0, duration: 1.1, ease: 'power3.in', transformOrigin: '50% 56%' }, START[1] - 2.0)
          tl.to(el, { opacity: 0, duration: 0.25, ease: 'none' }, START[1] - 1.15)
        } else if (i < SLIDE_COUNT - 1 && !CUSTOM_EXIT.has(i)) {
          tl.to(el, { opacity: 0, scale: 1.04, yPercent: -1.5, duration: HANDOFF, ease: 'power2.inOut' }, START[i + 1] - HANDOFF)
        }
      })

      // Colour starts at the boundary and rides the incoming scene in, so the
      // next colour never shows through the outgoing one. Durations ported
      // per boundary from the reference (1.2 / 1.0 / 0.9 / 0.8 ...), ease none
      // to match its timeline default.
      const bgDur = [1.2, 1.0, 0.9, 0.8, 0.8, 0.9, 0.8, 0.9]
      for (let i = 1; i < SLIDE_COUNT; i++) {
        tl.to(stageEl, { backgroundColor: sceneBg[i], duration: bgDur[i - 1], ease: 'none' }, START[i])
        tl.to(machineEl, { ...portalTo(sceneBg[i]), duration: bgDur[i - 1], ease: 'none' }, START[i])
      }

      // 0 Intro — the name holds, the panel drifts, then one dive out through
      // the screen. Tunnel timing ported: in from squashed ellipse, blast, fade.
      reveal('.hero-chip', { scale: 0, opacity: 0, yPercent: 60 },
        { scale: 1, opacity: 1, yPercent: 0, duration: 0.55, stagger: 0.08, ease: 'back.out(1.8)' }, 0.35)
      tl.to('.hero-dive', { scale: 1.06, duration: 1.7, ease: 'power1.inOut', transformOrigin: '50% 60%' }, 0.3)
        .to('.hero-words', { yPercent: -6, duration: 2.0, ease: 'none' }, 0)
        .to('.scroll-hint', { autoAlpha: 0, duration: 0.3, ease: 'none' }, START[1] - 2.0)
        .to(labelEl, { autoAlpha: 0, duration: 0.35, ease: 'none' }, START[1] - 2.0)
        .fromTo('.tunnel', { scaleX: 0.3, scaleY: 0.08, autoAlpha: 0 },
          { scaleX: 1.4, scaleY: 1.4, autoAlpha: 1, duration: 0.6, ease: 'power1.in' }, START[1] - 1.4)
        .to('.tunnel', { scale: 9, duration: 0.7, ease: 'power2.in' }, START[1] - 0.9)
        .to('.tunnel', { autoAlpha: 0, duration: 0.25, ease: 'none' }, START[1] - 0.4)
        .to(labelEl, { autoAlpha: 1, duration: 0.4, ease: 'none' }, START[1] + HANDOFF)

      // 1 Hello — chars rise with random tilt settling to a hand-set pattern,
      // sparks pop, squiggle draws; exit zooms the title out (ported).
      reveal('.hello-title .char', { opacity: 0, yPercent: 150, rotate: () => gsap.utils.random(-45, 45) },
        { opacity: 1, yPercent: 0, rotate: i => [-4, 3, -2, 5, -3, 2, -5, 3, 4, -2, 3, -4, 2, -3][i % 14], stagger: 0.06, duration: 0.8, ease: 'back.out(1.7)' }, START[1] - 0.7)
      reveal('.hello-scene .doodle', { opacity: 0, scale: 0, rotate: -120 },
        { opacity: 1, scale: 1, rotate: 0, stagger: 0.08, duration: 0.5, ease: 'back.out(2.4)' }, START[1] + 0.65)
      reveal('.hello-squiggle path', { strokeDashoffset: 420 },
        { strokeDashoffset: 0, duration: 0.6, ease: 'none' }, START[1] + 0.6)
      reveal('.hello-foot p', { opacity: 0, y: 24 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.4, ease: 'none' }, START[1] + 0.95)
      tl.to('.hello-title', { scale: 8, autoAlpha: 0, transformOrigin: '46% 55%', duration: 1.0, ease: 'power2.in' }, START[2] - 1.0)
        .to('.hello-scene .doodle', { scale: 1.6, autoAlpha: 0, duration: 0.6, ease: 'power2.in' }, START[2] - 0.7)
        .to('.hello-foot p', { autoAlpha: 0, duration: 0.3, ease: 'none' }, START[2] - 0.7)
        .set(sceneEls[1], { autoAlpha: 0 }, START[2])

      // 2 Craft — keyword fattens via --wg while scaling (ported 1.3 power3.out);
      // swatches fly in and assemble, then the card pops beside the dimmed word.
      reveal('.craft-small', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: 'none' }, START[2] + HANDOFF + 0.1)
      reveal('.craft-head .char', { opacity: 0, yPercent: 80 },
        { opacity: 1, yPercent: 0, stagger: 0.05, duration: 0.6, ease: 'back.out(1.7)' }, START[2] + HANDOFF)
      tl.fromTo('.craft-word', { '--wg': 1 },
        { '--wg': 1.16, duration: 1.1, ease: 'power3.out' }, START[2] + HANDOFF + 0.05)
      tl.fromTo('.kit-swatches i',
        { x: i => (i - 2) * 70, y: -36, scale: 0.4, autoAlpha: 0 },
        { x: 0, y: 0, scale: 1, autoAlpha: 1, duration: 0.6, stagger: 0.05, ease: 'power3.out' },
        START[2] + HANDOFF + 1.15)
      tl.fromTo('.kit-card', { scale: 0.6, autoAlpha: 0, rotate: 4 },
        { scale: 1, autoAlpha: 1, rotate: 0, duration: 0.5, ease: 'back.out(1.4)' }, START[2] + HANDOFF + 1.55)
      tl.to('.craft-word', { opacity: 0.25, duration: 0.5, ease: 'none' }, START[2] + HANDOFF + 1.55)
      reveal('.craft-item', { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.45, ease: 'power3.out' }, START[2] + HANDOFF + 1.5)
      reveal('.craft-scene .scene-caption', { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'none' }, START[2] + HANDOFF + 1.7)
      tl.to(['.craft-kit', '.craft-small', '.craft-item', '.craft-scene .scene-caption'],
        { yPercent: -30, autoAlpha: 0, duration: 0.6, ease: 'power2.in' }, START[3] - 0.7)
        .to('.craft-word', { scale: 2.2, autoAlpha: 0, duration: 0.7, ease: 'power2.in', transformOrigin: 'left center' }, START[3] - 0.7)
        .set(sceneEls[2], { autoAlpha: 0 }, START[3])

      // 3 Beliefs — sub-beats like the reference manifesto: A statement with
      // drawn underline, one belief per screen, the contrast pop, invitation.
      reveal('.belief-statement .char', { opacity: 0, yPercent: 55 },
        { opacity: 1, yPercent: 0, stagger: 0.012, duration: 0.35, ease: 'power3.out' }, START[3] + HANDOFF)
      tl.fromTo('.under-clip', { attr: { width: 0 } },
        { attr: { width: 400 }, duration: 0.45, ease: 'none' }, START[3] + HANDOFF + 0.8)
      tl.to('.belief-a', { y: -40, autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, START[3] + 2.7)
      for (let k = 0; k < beliefs.length; k++) {
        const t = START[3] + 2.95 + k * 1.5
        const beat = `.belief-beat:nth-child(${k + 1})`
        reveal(`${beat} .belief-num`, { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' }, t)
        reveal(`${beat} .belief-kick`, { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'none' }, t)
        reveal(`${beat} h3 .char`, { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35, stagger: 0.018, ease: 'power3.out' }, t + 0.05)
        reveal(`${beat} p:not(.belief-kick)`, { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.3, ease: 'none' }, t + 0.55)
        tl.to(beat, { y: -40, autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, t + 1.25)
      }
      reveal('.belief-c-lede', { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'none' }, START[3] + 7.15)
      reveal('.belief-mega .char', { scale: 0.7, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.05, duration: 0.4, ease: 'back.out(1.6)' }, START[3] + 7.6)
      reveal('.belief-spark', { scale: 0, opacity: 0, rotation: -120 },
        { scale: 1, opacity: 1, rotation: 0, duration: 0.5, stagger: 0.08, ease: 'back.out(2.4)' }, START[3] + 8.15)
      // Clip-rect wipe: the underline draws left-to-right under the word.
      tl.fromTo('.strike-clip', { attr: { width: 0 } },
        { attr: { width: 400 }, duration: 0.9, ease: 'power2.inOut' }, START[3] + 8.45)
      tl.to('.belief-c', { y: -40, autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, START[3] + 9.5)
      reveal('.belief-d h2', { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }, START[3] + 9.85)
      reveal('.belief-doodle', { scale: 0, rotation: () => gsap.utils.random(-30, 30) },
        { scale: 1, rotation: 0, duration: 0.45, stagger: 0.05, ease: 'back.out(2.2)' }, START[3] + 9.95)
      reveal('.belief-d p', { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: 'none' }, START[3] + 10.1)

      // 4 Work — intro text fully lands first, then tiles, then the track runs.
      reveal('.work-rail-panel .char', { opacity: 0, yPercent: 80 },
        { opacity: 1, yPercent: 0, stagger: 0.06, duration: 0.6, ease: 'power3.out' }, START[4] + HANDOFF)
      reveal('.work-copy, .work-rail-panel .scene-link', { opacity: 0, y: 20 },
        { opacity: 1, y: 0, stagger: 0.12, duration: 0.6, ease: 'power2.out' }, START[4] + HANDOFF + 0.5)
      reveal('.work-character', { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.8)' }, START[4] + HANDOFF + 0.15)
      reveal('.work-tile', { opacity: 0, y: 80, rotate: 2 },
        { opacity: 1, y: 0, rotate: 0, stagger: 0.08, duration: 0.6, ease: 'power3.out' }, START[4] + HANDOFF + 0.8)
      reveal('.work-row', { x: 0 },
        { x: () => getWorkRailX(), duration: START[5] - HANDOFF - (START[4] + HANDOFF + 1.7), ease: 'power1.inOut', invalidateOnRefresh: true },
        START[4] + HANDOFF + 1.7)
      tl.to('.work-scene', { yPercent: -18, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, START[5] - 0.5)
        .set(sceneEls[4], { autoAlpha: 0 }, START[5])

      // 5 Lab — title lands, then rows, then caption.
      reveal('.lab-title .char', { opacity: 0, yPercent: 80 },
        { opacity: 1, yPercent: 0, stagger: 0.04, duration: 0.5, ease: 'back.out(1.7)' }, START[5] + HANDOFF)
      reveal('.lab-row', { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.45, ease: 'power2.out' }, START[5] + HANDOFF + 0.85)
      reveal('.lab-scene .scene-caption', { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, START[5] + HANDOFF + 1.2)

      // 6 Place — words slide in from the right, the vehicle crosses scrubbed
      // with spinning wheels, hills parallax (all ported durations, ease none).
      reveal('.place-word', { opacity: 0, xPercent: 70 },
        { opacity: 1, xPercent: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out' }, START[6] + HANDOFF)
      tl.fromTo('.place-vehicle', { x: () => -window.innerWidth * 0.35 },
        { x: () => window.innerWidth * 1.1, duration: 2.0, ease: 'none' }, START[6] + 1.2)
        .fromTo('.place-wheel', { rotation: 0 }, { rotation: -1080, duration: 2.0, ease: 'none' }, START[6] + 1.2)
      reveal('.place-caption', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'none' }, START[6] + 2.1)
      tl.fromTo('.place-hills-back', { xPercent: -4 }, { xPercent: 4, duration: BEATS[6][1], ease: 'none' }, START[6])
      tl.fromTo('.place-hills-front', { xPercent: 3 }, { xPercent: -5, duration: BEATS[6][1], ease: 'none' }, START[6])
      tl.to('.place-word', { xPercent: -70, autoAlpha: 0, duration: 0.6, stagger: 0.05, ease: 'power2.in' }, START[7] - 0.95)
        .to('.place-caption', { autoAlpha: 0, duration: 0.3, ease: 'none' }, START[7] - 0.6)
        .set(sceneEls[6], { autoAlpha: 0 }, START[7])

      // 7 Care — statement lands, then columns, tags, foot in turn.
      reveal('.about-statement .char', { opacity: 0, yPercent: 80 },
        { opacity: 1, yPercent: 0, stagger: 0.012, duration: 0.5, ease: 'power3.out' }, START[7] + HANDOFF)
      reveal('.about-cols p', { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.45, ease: 'none' }, START[7] + HANDOFF + 1.05)
      reveal('.about-tags li', { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, stagger: 0.05, duration: 0.4, ease: 'none' }, START[7] + HANDOFF + 1.65)
      reveal('.about-foot', { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'none' }, START[7] + HANDOFF + 1.9)
      tl.to(sceneEls[7], { scale: 0.92, autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, START[8] - 0.45)

      // 8 Contact — headline, character pop (ported sign values), tunnel returns.
      reveal('.contact-mega .char', { opacity: 0, yPercent: 100 },
        { opacity: 1, yPercent: 0, stagger: 0.06, duration: 0.8, ease: 'back.out(1.7)' }, START[8] + HANDOFF)
      reveal('.contact-character', { opacity: 0, scale: 0.6, rotate: -20 },
        { opacity: 1, scale: 1, rotate: 0, duration: 0.45, ease: 'back.out(2)' }, START[8] + HANDOFF + 1.4)
      reveal('.contact-lede', { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'none' }, START[8] + HANDOFF + 1.5)
      reveal('.contact-aside', { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.45, ease: 'none' }, START[8] + HANDOFF + 1.65)
      reveal('.contact-terminal p, .contact-terminal-bar', { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' }, START[8] + HANDOFF + 1.7)
      reveal('.contact-links a', { opacity: 0, x: -16 },
        { opacity: 1, x: 0, stagger: 0.08, duration: 0.4, ease: 'none' }, START[8] + HANDOFF + 1.85)
      reveal('.contact-cta', { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'none' }, START[8] + HANDOFF + 2.0)
      tl.fromTo('.tunnel', { scale: 9, autoAlpha: 0 },
        { scale: 1.2, autoAlpha: 1, duration: 0.9, ease: 'power2.out', immediateRender: false }, START[8])
        .to('.tunnel', { scale: 0.42, autoAlpha: 0, duration: 0.5, ease: 'none' }, START[8] + 0.9)

      // Hold the last beat and pin the timeline length to the story length.
      tl.to({ hold: 0 }, { hold: 1, duration: 0.001, ease: 'none' }, STORY - 0.001)

      ScrollTrigger.create({
        trigger: scroller,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        animation: tl,
        invalidateOnRefresh: true,
        onUpdate: self => sync(self.progress),
        onRefresh: self => sync(self.progress),
      })
      sync(tl.progress())
    }, scroller)

    // Settle snap: when scrolling stops near a scene's rest point, ease the
    // last stretch so the story always rests on a full scene instead of
    // hovering mid-reveal (which read as flicker on reversal).
    const rests = START.map(start => (start === 0 ? 0 : (start + HANDOFF + 0.12) / STORY))
    let snapTimer = null
    let lastY = 0
    const settle = () => {
      // A slow programmatic scroll (anchor jump, rail click) can pause between
      // frames; never snap while the position is still travelling.
      if (Math.abs(window.scrollY - lastY) > 2) return
      if (getLenis()?.isScrolling === 'smooth') return
      const top = scroller.getBoundingClientRect().top + window.scrollY
      const total = scroller.offsetHeight - window.innerHeight
      if (total <= 0) return
      const p = (window.scrollY - top) / total
      let best = -1
      let bestDist = Infinity
      rests.forEach(rest => {
        const d = Math.abs(rest - p)
        if (d < bestDist) {
          bestDist = d
          best = rest
        }
      })
      const px = bestDist * total
      if (best < 0 || px > 170 || px < 3) return
      const y = top + best * total
      const lenisNow = getLenis()
      if (lenisNow) lenisNow.scrollTo(y, { duration: 0.55 })
      else window.scrollTo({ top: y, behavior: 'smooth' })
    }
    const onScrollEnd = () => {
      lastY = window.scrollY
      clearTimeout(snapTimer)
      snapTimer = setTimeout(settle, 220)
    }
    window.addEventListener('scroll', onScrollEnd, { passive: true })

    fitStage()
    window.addEventListener('resize', fitStage)

    return () => {
      clearTimeout(snapTimer)
      window.removeEventListener('scroll', onScrollEnd)
      window.removeEventListener('resize', fitStage)
      stageEl?.style.removeProperty('--fit')
      cursorHanded.current = false
      ctx.revert()
    }
  }, [pinned])

  const goToScene = index => {
    const scroller = scrollRef.current
    if (!scroller) return
    if (!pinned) {
      document.getElementById(`scene-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    const total = scroller.scrollHeight - window.innerHeight
    // Land just inside the scene, after its enter transition.
    const at = index === 0 ? 0 : (START[index] + HANDOFF + 0.15) / STORY
    const y = scroller.offsetTop + at * total
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(y)
    else window.scrollTo({ top: y, behavior: 'smooth' })
  }

  const skipIntro = () => {
    rememberIntro()
    goToScene(1)
  }

  const sceneProps = index => {
    const id = slides[index].id
    const isActive = !pinned || active === index
    return {
      id: `scene-${index}`,
      className: `scene scene--${id}${isActive ? ' is-active' : ''}`,
      'aria-hidden': !isActive ? 'true' : undefined,
      inert: !isActive ? true : undefined,
    }
  }

  return (
    <div className={pinned ? 'home home--pinned' : 'home'}>
      <div className="home-scroll" ref={scrollRef} style={pinned ? { height: `${STORY * SCENE_VH}vh` } : undefined}>
        <div className={`stage stage--${slides[active].id}`}>
          <Header variant="stage" />
          <div className="stars" aria-hidden="true" />
          <div className="machine-fx" aria-hidden="true">
            <span className="fx-scan" />
            <span className="fx-grid" />
          </div>
          <div className="tunnel" aria-hidden="true">
            {rings.map(size => (
              <i key={size} style={{ width: `${size}vmax`, height: `${size}vmax` }} />
            ))}
          </div>
          <div className="vignette" aria-hidden="true" />
          <div className="boot-flash" aria-hidden="true" />
          <div className="grain" aria-hidden="true" />
          {pinned && <Dust />}

          {/* Section label lives above the scenes, so it can never sit on top
              of a headline that is sliding in. */}
          <p className="scene-label">
            <span className="scene-label-path" aria-hidden="true">~/{slides[active].label.toLowerCase()}</span>
          </p>

          {pinned && <Cursor />}

          <div className="scenes">
            <section {...sceneProps(0)} aria-label="Introduction">
              <div className="scene-inner hero-scene">
                <svg className="hero-birds" viewBox="0 0 92 34" aria-hidden="true" focusable="false">
                  <path d="M3 12c6-8 12-8 18 0M25 23c5-6 10-6 15 0M58 9c6-8 12-8 18 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <div className="hero-mid">
                  <p className="scene-kicker hero-kicker">
                    <span className="scene-chapter">01</span>
                    <span>Inside the computer of</span>
                  </p>
                  <div className="hero-name-wrap">
                    <span className="hero-select" aria-hidden="true">
                      <i className="h h--tl" data-cursor="resize" />
                      <i className="h h--tr" data-cursor="resize" />
                      <i className="h h--bl" data-cursor="resize" />
                      <i className="h h--br" data-cursor="resize" />
                    </span>
                    <span className="hero-select-label" aria-hidden="true">just a developer</span>
                    <h1 className="hero-name" data-cursor="you">Devendra</h1>
                    <em className="hero-dim" aria-hidden="true">1440 × 900</em>
                    <span className="typed-text" aria-hidden="true"></span>
                  </div>
                  <span className="hero-cursor" aria-hidden="true">
                    <svg viewBox="0 0 22 24"><path d="M2 2 L2 20 L7 15.5 L10.5 22.5 L13.5 21 L10 14 L17 14 Z" fill="#e8c978" stroke="#17120f" strokeWidth="1.5" strokeLinejoin="round" /></svg>
                    <b>you</b>
                  </span>
                </div>

                <div className="hero-words" aria-hidden="true">
                  <span>Building</span>
                  <span>for the web</span>
                </div>

                <div className="hero-art" aria-hidden="true">
                  <div className="hero-dive">
                    <span className="hero-blob" />
                    <span className="float-tag">devendra.os · v1.0</span>
                    <HeroMachine />
                    <span className="hero-chip chip-a" aria-hidden="true">✦</span>
                    <span className="hero-chip chip-b" aria-hidden="true">&lt;/&gt;</span>
                    <span className="hero-chip chip-c" aria-hidden="true">⌘</span>
                  </div>
                  <Character className="hero-character" />
                </div>

                <div className="hero-foot">
                  <span className="scroll-hint">SCROLL TO DIVE <i /></span>
                  <span>Frontend developer · Ahmedabad, India</span>
                  <button type="button" className="skip-intro" onClick={skipIntro}>Skip intro</button>
                </div>
              </div>
            </section>

            <section {...sceneProps(1)} aria-label="Hello">
              <div className="scene-inner hello-scene">
                <p className="scene-kicker">
                  <span className="scene-chapter">02</span>
                  <span>~/hello</span>
                </p>
                <h2 className="hello-title" aria-label="Hi, I'm Devendra.">
                  <span className="hello-hi">Hi, I&apos;m</span>
                  <span className="hello-name">
                    <SplitText text="Devendra" />
                    <SplitText className="hello-dot" text="." />
                  </span>
                </h2>
                <svg className="hello-squiggle" viewBox="0 0 420 30" aria-hidden="true">
                  <path d="M5 18 Q40 4 75 16 T145 15 T215 15 T285 14 T355 13 T415 12" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeDasharray="420" strokeDashoffset="420" />
                </svg>
                <div className="hello-foot">
                  <p className="hello-lede">I build websites that load fast, read clearly and feel considered. Frontend is the strongest part of what I do; the rest is labelled honestly.</p>
                  <p className="hello-note">{site.location}<br />{site.availability}</p>
                </div>
                <span className="doodle doodle--a" aria-hidden="true">✦</span>
                <span className="doodle doodle--b" aria-hidden="true">✳</span>
              </div>
            </section>

            <section {...sceneProps(2)} aria-label="What I do">
              <div className="scene-inner craft-scene">
                <p className="scene-kicker">
                  <span className="scene-chapter">03</span>
                  <span>~/craft</span>
                </p>
                <div className="craft-head">
                  <p className="craft-small">I build</p>
                  <h2 className="mega craft-word" aria-label="Interfaces.">
                    <SplitText text="interfaces" />
                    <SplitText className="craft-dot" text="." />
                  </h2>
                </div>
                <div className="craft-body">
                  <div className="craft-kit" aria-hidden="true">
                    <div className="kit-card">
                      <span className="kit-tag">Card / Default</span>
                      <span className="kit-bar kit-bar--a" />
                      <span className="kit-bar kit-bar--b" />
                      <span className="kit-bar kit-bar--c" />
                      <span className="kit-btn">Continue building</span>
                    </div>
                    <div className="kit-swatches">
                      <i className="sw sw--clay" />
                      <i className="sw sw--butter" />
                      <i className="sw sw--sage" />
                      <i className="sw sw--paper" />
                      <i className="sw sw--ink" />
                    </div>
                  </div>
                  <ul className="craft-list">
                    {craft.map((item, index) => (
                      <li key={item.title} className="craft-item">
                        <span className="craft-index">0{index + 1}</span>
                        <div>
                          <h3>{item.title}</h3>
                          <p>{item.body}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="scene-caption">Tokens become components. Components become products. Products become something a team can keep building on.</p>
              </div>
            </section>

            <section {...sceneProps(3)} aria-label="What I believe">
              <div className="scene-inner beliefs-scene">
                <p className="scene-kicker">
                  <span className="scene-chapter">04</span>
                  <span>~/beliefs</span>
                </p>
                <div className="belief-stage">
                  <span className="belief-corner bc-tl" aria-hidden="true">+</span>
                  <span className="belief-corner bc-tr" aria-hidden="true">+</span>
                  <span className="belief-corner bc-bl" aria-hidden="true">+</span>
                  <span className="belief-corner bc-br" aria-hidden="true">+</span>
                  <div className="belief-a">
                    <h2 className="belief-statement" aria-label="A website should do its job before it tries to win an award.">
                      <SplitText text="A website should do its job before it tries to win an award." />
                    </h2>
                    <svg className="belief-under" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true">
                      <clipPath id="beliefUnderClip">
                        <rect className="under-clip" x="0" y="0" width="0" height="24" />
                      </clipPath>
                      <path clipPath="url(#beliefUnderClip)" d="M4 15 C 60 6, 120 8, 176 13 S 292 18, 396 8" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                    </svg>
                  </div>
                  <div className="belief-row">
                    {beliefs.map((item, index) => (
                      <div className="belief-beat" key={item.title}>
                        <span className="belief-num" aria-hidden="true">0{index + 1}</span>
                        <p className="belief-kick" aria-hidden="true">Belief 0{index + 1}</p>
                        <h3 aria-label={item.title}>
                          <SplitText text={item.title} />
                        </h3>
                        <p>{item.body}</p>
                      </div>
                    ))}
                  </div>
                  <div className="belief-c">
                    <span className="belief-spark bs-l" aria-hidden="true">✦</span>
                    <span className="belief-spark bs-r" aria-hidden="true">✦</span>
                    <p className="belief-c-lede">I keep only what earns its place.</p>
                    <p className="belief-mega" aria-hidden="true">
                      <SplitText amp text="No filler." />
                      <svg className="belief-strike" viewBox="0 0 400 24" preserveAspectRatio="none">
                        <clipPath id="beliefStrikeClip">
                          <rect className="strike-clip" x="0" y="0" width="0" height="24" />
                        </clipPath>
                        <path clipPath="url(#beliefStrikeClip)" d="M4 15 C 60 6, 120 8, 176 13 S 292 18, 396 8" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                      </svg>
                    </p>
                  </div>
                  <div className="belief-d">
                    <span className="belief-doodle bdl-a" aria-hidden="true">✦</span>
                    <span className="belief-doodle bdl-b" aria-hidden="true">✳</span>
                    <span className="belief-doodle bdl-c" aria-hidden="true">✱</span>
                    <h2>Do the job first.</h2>
                    <p>That's the whole philosophy — every project below was built by it.</p>
                  </div>
                </div>
              </div>
            </section>

            <section {...sceneProps(4)} aria-label="Selected work">
              <div className="scene-inner work-scene">
                <p className="scene-kicker">
                  <span className="scene-chapter">05</span>
                  <span>~/work</span>
                </p>
                <div className="work-body">
                  <div className="work-rail" aria-label="Project rail">
                    <div className="work-row">
                      <div className="work-rail-panel">
                        <Character className="work-character" />
                        <h2 className="mega work-word" aria-label="Selected work.">
                          <span className="work-line"><SplitText text="Selected" /></span>
                          <span className="work-line"><SplitText text="Work." /></span>
                        </h2>
                        <p className="work-copy">Concepts and prototypes, labelled by what they actually are.</p>
                        <Link className="scene-link" to="/work">All work <span aria-hidden="true">↗</span></Link>
                      </div>
                      {projects.map((project, index) => (
                        <Link key={project.slug} className="work-tile" to={`/work/${project.slug}`}>
                          <div className="work-tile-meta">
                            <span>0{index + 1} · {project.type}</span>
                            <span>{project.scope}</span>
                          </div>
                          <div className={`work-tile-cover work-tile-cover--${project.slug}`}>
                            <div className="tile-window">
                              <div className="tile-bar">
                                <i /><i /><i />
                                <span>{project.host}</span>
                              </div>
                              <div className="tile-screen">
                                {project.slug === 'avero-cafe' && (
                                  <>
                                    <span className="tile-sun" />
                                    <span className="tile-avero">avero<span>.</span></span>
                                    <span className="tile-avero-tag">a little slower feels good</span>
                                    <svg className="tile-cup" viewBox="0 0 80 70">
                                      <path d="M14 24h40v18a16 16 0 0 1-16 16H30a16 16 0 0 1-16-16z" fill="#b66e4a" stroke="#17120f" strokeWidth="3" />
                                      <path d="M54 28h7a10 10 0 0 1 0 20h-7" fill="none" stroke="#17120f" strokeWidth="3" />
                                      <path d="M24 16c0-6 6-6 6-12M38 16c0-6 6-6 6-12" fill="none" stroke="#17120f" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
                                      <ellipse cx="34" cy="63" rx="26" ry="4" fill="#17120f" opacity="0.18" />
                                    </svg>
                                  </>
                                )}
                                {project.slug === 'gita-gpt' && (
                                  <>
                                    <span className="tile-gita-orb" />
                                    <span className="tile-gita-word">Gita</span>
                                    <span className="tile-gita-chip">GPT</span>
                                  </>
                                )}
                                {project.slug === 'voxen' && (
                                  <>
                                    <span className="tile-voxen-word">VOXEN</span>
                                    <span className="tile-wave">{wave.map((height, index) => <i key={index} style={{ height }} />)}</span>
                                    <span className="tile-voxen-tag">local-first voice</span>
                                  </>
                                )}
                              </div>
                            </div>
                            <StatusBadge status={project.status} />
                          </div>
                          <h3>{project.title}</h3>
                          <p>{project.summary}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section {...sceneProps(5)} aria-label="Lab">
              <div className="scene-inner lab-scene">
                <p className="scene-kicker">
                  <span className="scene-chapter">06</span>
                  <span>~/lab</span>
                </p>
                <div className="lab-head">
                  <h2 className="lab-title" aria-label="The lab.">
                    <SplitText text="The lab." />
                  </h2>
                  <Link className="scene-link" to="/lab">Open the lab <span aria-hidden="true">↗</span></Link>
                </div>
                <div className="lab-rows">
                  {lab.map((item, index) => (
                    <div className="lab-row" key={item.title}>
                      <span className="lab-index">0{index + 1}</span>
                      <div className="lab-row-content">
                        <h3>{item.title}</h3>
                        <p>{item.summary}</p>
                      </div>
                      <StatusBadge status={item.status} />
                    </div>
                  ))}
                </div>
                <p className="scene-caption">Experiments and learning, with the status stated. Some work, some are still ideas.</p>
              </div>
            </section>

            <section {...sceneProps(6)} aria-label="Where I am">
              <div className="scene-inner place-scene">
                <div className="place-sky" aria-hidden="true">
                  <svg className="place-hills-back" viewBox="0 0 1200 300" preserveAspectRatio="none">
                    <path d="M0 220 Q180 120 380 200 T760 190 T1200 210 L1200 300 L0 300 Z" fill="rgba(238,243,236,0.16)" />
                  </svg>
                  <svg className="place-hills-front" viewBox="0 0 1200 300" preserveAspectRatio="none">
                    <path d="M0 260 Q220 170 460 240 T900 235 T1200 255 L1200 300 L0 300 Z" fill="rgba(23,18,15,0.35)" />
                  </svg>
                  <svg className="place-vehicle" viewBox="0 0 220 110" aria-hidden="true">
                    <path d="M18 78 L18 58 Q18 46 34 46 L74 46 Q88 46 96 34 L112 34 Q124 34 130 46 L150 46 Q166 46 172 58 L196 62 Q206 64 206 74 L206 78 Q206 86 196 86 L28 86 Q18 86 18 78 Z" fill="#e8c978" stroke="#17120f" strokeWidth="4" />
                    <rect x="100" y="20" width="52" height="26" rx="6" fill="#f4efe7" stroke="#17120f" strokeWidth="4" />
                    <circle className="place-wheel" cx="58" cy="88" r="16" fill="#f4efe7" stroke="#17120f" strokeWidth="4" />
                    <circle className="place-wheel" cx="162" cy="88" r="16" fill="#f4efe7" stroke="#17120f" strokeWidth="4" />
                    <circle cx="58" cy="88" r="4" fill="#17120f" />
                    <circle cx="162" cy="88" r="4" fill="#17120f" />
                  </svg>
                </div>
                <p className="scene-kicker">
                  <span className="scene-chapter">07</span>
                  <span>~/place</span>
                </p>
                <h2 className="place-line">
                  {['Based', 'in', 'Ahmedabad', '—', 'working', 'with', 'people', 'anywhere.'].map(word => (
                    <span className="place-word" key={word}>{word}</span>
                  ))}
                </h2>
                <p className="place-caption scene-caption">IST evenings, UTC mornings. The door is open for good projects.</p>
              </div>
            </section>

            <section {...sceneProps(7)} aria-label="About">
              <div className="scene-inner about-scene">
                <p className="scene-kicker">
                  <span className="scene-chapter">08</span>
                  <span>~/about</span>
                </p>
                <h2 className="about-statement" aria-label="Frontend first. Honest about the rest.">
                  <SplitText text="Frontend first. Honest about the rest." />
                </h2>
                <div className="about-cols">
                  <p>I am a frontend-focused web developer based in Ahmedabad. I work with JavaScript, React, Next.js and Tailwind CSS, and I use Figma for the design side.</p>
                  <p>Alongside website work, I experiment with RAG, automation and AI assistants. Backend, Python and AI engineering are developing skills — this site says what is finished and what is still in progress.</p>
                </div>
                <ul className="about-tags" aria-label="Tools and skills">
                  {tools.map(tool => <li key={tool}>{tool}</li>)}
                </ul>
                <div className="about-foot">
                  <dl className="fact-row">
                    {facts.map(fact => (
                      <div key={fact.label}>
                        <dt>{fact.label}</dt>
                        <dd>{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link className="scene-link" to="/about">More about me <span aria-hidden="true">↗</span></Link>
                </div>
              </div>
            </section>

            <section {...sceneProps(8)} aria-label="Contact">
              <div className="scene-inner contact-scene">
                <div className="contact-orbit" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <p className="scene-kicker">
                  <span className="scene-chapter">09</span>
                  <span>~/contact</span>
                </p>
                <h2 className="contact-mega" aria-label="Let's talk.">
                  <SplitText text="Let's " />
                  <SplitText className="contact-talk" text="talk." />
                </h2>
                <div className="contact-body">
                  <div>
                    <p className="contact-lede">Open to freelance projects and junior frontend roles. If you have a website that needs to work, or a product that needs a frontend, send a note.</p>
                    <CopyEmail large />
                    <div className="contact-links">
                      {site.links.github && <a href={site.links.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
                      {site.links.linkedin && <a href={site.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
                      {site.links.resume && <a href={site.links.resume} target="_blank" rel="noreferrer">Resume ↗</a>}
                      <Link to="/contact">More ways to reach me →</Link>
                    </div>
                    <div className="contact-cta">
                      <h3 className="contact-cta-title">GET IN TOUCH</h3>
                      <p className="contact-cta-sub">Let's build something useful.</p>
                    </div>
                  </div>
                  <div className="contact-aside">
                    <Character pose="point" className="contact-character" />
                    <div className="contact-terminal" aria-hidden="true">
                      <span className="contact-terminal-bar">
                        <i /><i /><i />
                        <span>devendra.os</span>
                      </span>
                      <p><b>~ %</b> ./say-hello</p>
                      <p className="contact-terminal-note">Thanks for scrolling.<br />The portal is open.</p>
                      <span className="contact-terminal-cursor" />
                    </div>
                    <p>{site.location}</p>
                    <p>{site.availability}</p>
                    <p className="contact-built">Designed and built by Devendra.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <nav className="scene-rail" aria-label="Scenes">
            <ol>
              {slides.map((slide, index) => (
                <li
                  key={slide.id}
                  style={{ flexGrow: BEATS[index][1] }}
                  className={pinned ? undefined : active === index ? 'is-active' : active > index ? 'is-done' : undefined}
                >
                  <button type="button" aria-current={false} onClick={() => goToScene(index)}>
                    <span className="rail-label">{slide.label}</span>
                    <span className="rail-seg" aria-hidden="true"><i /></span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </div>
  )
}
