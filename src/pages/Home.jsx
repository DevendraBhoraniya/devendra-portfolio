import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TextPlugin } from 'gsap/TextPlugin'
import Header from '../components/Header'
import Cursor from '../components/Cursor'
import Dust from '../components/Dust'
import { getLenis } from '../lib/lenis'
import usePageMeta from '../hooks/usePageMeta'
import { slides, SLIDE_COUNT } from '../constants'
import HeroScene, { registerHero } from '../scenes/Hero'
import HelloScene, { registerHello } from '../scenes/Hello'
import CraftScene, { registerCraft } from '../scenes/Craft'
import BeliefsScene, { registerBeliefs } from '../scenes/Beliefs'
import WorkScene, { registerWork } from '../scenes/Work'
import LabScene, { registerLab } from '../scenes/Lab'
import PlaceScene, { registerPlace } from '../scenes/Place'
import CareScene, { registerCare } from '../scenes/Care'
import ContactScene, { registerContact } from '../scenes/Contact'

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
  // resizing a scene only moves the beats after it. Each scene registers its
  // own segment (see src/scenes/*); this shell owns labels, handoffs, colour.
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
      const api = { tl, reveal, pick, START, HANDOFF, BEATS, sceneEls, labelEl, getWorkRailX }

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

      registerHero(api)
      registerHello(api)
      registerCraft(api)
      registerBeliefs(api)
      registerWork(api)
      registerLab(api)
      registerPlace(api)
      registerCare(api)
      registerContact(api)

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
            <HeroScene sp={sceneProps} skipIntro={skipIntro} />
            <HelloScene sp={sceneProps} />
            <CraftScene sp={sceneProps} />
            <BeliefsScene sp={sceneProps} />
            <WorkScene sp={sceneProps} />
            <LabScene sp={sceneProps} />
            <PlaceScene sp={sceneProps} />
            <CareScene sp={sceneProps} />
            <ContactScene sp={sceneProps} />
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
