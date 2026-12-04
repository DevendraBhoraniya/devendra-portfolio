import { useEffect, useLayoutEffect, useRef, useState } from 'react'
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
import { getLenis } from '../lib/lenis'
import usePageMeta from '../hooks/usePageMeta'
import { slides, SLIDE_COUNT } from '../constants'

gsap.registerPlugin(ScrollTrigger, TextPlugin)

const pinQuery = '(min-width: 901px) and (prefers-reduced-motion: no-preference)'
const STEP = 1.18

// One timing language for every scene change. The movement changes per chapter
// (sideways for the rails, a lift for stacked sections, a push for type-led
// statements) but the durations and easing stay shared.
const MOTION = {
  enter: 0.8,
  exit: 0.22,
  bg: 0.6,
  ease: 'expo.out',
  exitEase: 'power2.out',
  bgEase: 'power2.out',
}

// Per-scene motion config: enter/exit transforms. Direction multiplier applied in effect.
const sceneMotions = {
  0: { enter: { opacity: 0, scale: 1.05, yPercent: 2 }, exit: { opacity: 0, scale: 1.12, yPercent: -3 } },
  1: { enter: { opacity: 0, scale: 1.05, yPercent: 2 }, exit: { opacity: 0, scale: 1.08, xPercent: -4 } },
  2: { enter: { opacity: 0, xPercent: 8 }, exit: { opacity: 0, xPercent: -6 } },
  3: { enter: { opacity: 0, scale: 0.92 }, exit: { opacity: 0, scale: 1.1 } },
  4: { enter: { opacity: 0, xPercent: 7 }, exit: { opacity: 0, xPercent: -6 } },
  5: { enter: { opacity: 0, yPercent: 7 }, exit: { opacity: 0, yPercent: -5 } },
  6: { enter: { opacity: 0, scale: 1.04, yPercent: 2 }, exit: { opacity: 0, scale: 0.96 } },
  7: { enter: { opacity: 0, yPercent: 5, scale: 0.97 }, exit: { opacity: 0, scale: 1.12 } },
}

const craft = [
  {
    title: 'Frontend first',
    body: 'React, Next.js, Tailwind and responsive layouts. Interfaces that load fast and hold together on a phone.',
  },
  {
    title: 'Design-aware',
    body: 'Figma, UI/UX and brand basics. I can take a design from a frame to a working build without losing the details.',
  },
  {
    title: 'Learning in public',
    body: 'Backend, Python and RAG are developing skills. The experiments are labelled as experiments, not client work.',
  },
]

const beliefs = [
  { title: 'Useful before impressive', body: 'The page has to do its job before it tries to win anything.' },
  { title: 'Frontend first', body: 'Fast, responsive, accessible. The basics are not a phase.' },
  { title: 'Say what is real', body: 'Concepts are concepts. Prototypes are prototypes. No invented clients.' },
]

const facts = [
  { label: 'Based in', value: 'Ahmedabad, India' },
  { label: 'Focus', value: 'Frontend and web interfaces' },
  { label: 'Currently', value: 'Building this site and Voxen' },
]

const tools = ['React', 'Next.js', 'JavaScript', 'Tailwind CSS', 'Figma', 'GSAP', 'Python', 'Git']

const wave = [10, 18, 30, 42, 24, 36, 48, 30, 20, 28, 14, 22]

const rings = [124, 98, 77, 60, 47, 37, 29, 22, 17]

export default function Home() {
  usePageMeta(
    '',
    'Devendra is a frontend developer in Ahmedabad, building fast, clean websites with React and Next.js.',
  )

  const [pinned, setPinned] = useState(() => window.matchMedia(pinQuery).matches)
  const [active, setActive] = useState(0)
  const scrollRef = useRef(null)
  const prevActive = useRef(0)
  const bgRef = useRef(null)
  const railProgressRef = useRef(0)
  const ctxRef = useRef(null)

  useEffect(() => {
    const mq = window.matchMedia(pinQuery)
    const update = () => setPinned(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!pinned) return
    const scroller = scrollRef.current
    if (!scroller) return

    // Lock body scroll while home is pinned (hero acts as full-screen landing)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const bodyScrollTriggerRef = { current: null }

    const ctx = gsap.context(() => {
      // Enable body scroll once user scrolls past the hero section
      const bodyScrollTrigger = ScrollTrigger.create({
        trigger: scroller,
        start: 'top top',
        end: () => `+=${window.innerHeight * 1.35}`,
        onUpdate: self => {
          if (self.progress > 0.5) {
            document.body.style.overflow = 'auto'
            self.kill()
          }
        },
      })
      bodyScrollTriggerRef.current = bodyScrollTrigger

      // Initial state setup (before any timelines)
      gsap.set('.machine-lid', { svgOrigin: '400 142' })
      gsap.set('.machine-boot', { opacity: 1 })
      gsap.set('.machine-screen', { opacity: 0 })
      gsap.set('.machine-lid', { opacity: 0, scaleY: 1 })

      const tunnel = document.querySelectorAll('.tunnel i')
      const stageEl = document.querySelector('.stage')
      const svgEl = document.querySelector('.machine-svg')
      const selectEl = document.querySelector('.hero-select')
      const _nameEl = document.querySelector('.hero-name')

      gsap.set(selectEl, { attr: { inset: '-8px -8px' } })

      // ========== BOOT SEQUENCE (non-scrubbed, plays once on scroll) ==========
      const _bootTl = gsap.timeline({
        scrollTrigger: {
          trigger: scroller,
          start: 'top top',
          end: () => `+=${window.innerHeight * 0.6}`,
          toggleActions: 'play none none none',
        },
        defaults: { ease: 'power2.out' },
      })
      // Boot lines appear one by one
      .to('.boot-line', { opacity: 1, y: 0, stagger: 0.08, duration: 0.4, ease: 'power2.out' }, 0)
      // Boot cursor blinks
      .to('.boot-cursor', { opacity: 0, duration: 0.5, repeat: 3, yoyo: true, ease: 'power1.inOut' }, 0.3)
      // Boot fades out, portal screen fades in
      .to('.machine-boot', { opacity: 0, duration: 0.4, ease: 'power2.inOut' }, 0.5)
      .to('.machine-screen', { opacity: 1, duration: 0.4, ease: 'power2.inOut' }, 0.5)
      // Portal rings pulse
      .to('.machine-rings circle', { opacity: 0.8, stagger: 0.08, duration: 0.3, repeat: 1, yoyo: true, ease: 'power1.inOut' }, 0.5)
      // Lid opens to reveal prompt
      .to('.machine-lid', { opacity: 1, scaleY: 1, duration: 0.5, ease: 'power2.inOut' }, 0.8)
      // Figma select outline animates to wrap the name
      .to(selectEl, {
        attr: { inset: '-8px -12px' },
        duration: 0.4,
        ease: 'power2.out',
      }, 0.8)
      // Typing animation on the last prompt line
      .to('.typed-text', { text: 'open /mind', duration: 0.8, ease: 'none' }, 1.0)
      // Prompt cursor blinks
      .to('.prompt-cursor', { opacity: 0, duration: 0.5, repeat: -1, yoyo: true, ease: 'power1.inOut' }, 1.0)

      // ========== DIVE/TRANSITION (scrubbed, syncs with scroll) ==========
      gsap
        .timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: scroller,
            start: 'top top',
            end: () => `+=${window.innerHeight * 1.35}`,
            scrub: 0.45,
          },
        })
        // Tunnel rings expand during the dive (0.30 - 0.55)
        .to(
          tunnel,
          { scale: 1, opacity: 0.55, stagger: 0.02, duration: 0.25, ease: 'power2.out' },
          0.30,
        )
        // Portal color shifts to hello green (0.50 - 0.65)
        .to(
          stageEl,
          { backgroundColor: '#121c18', duration: 0.15, ease: 'power2.inOut' },
          0.50,
        )
        .to(
          svgEl,
          {
            '--hm-portal-0': '#121c18',
            '--hm-portal-46': '#121c18',
            '--hm-portal-76': '#121c18',
            '--hm-portal-100': '#121c18',
            duration: 0.15,
            ease: 'power2.inOut',
          },
          0.50,
        )
        // Subtle hello-color veil during transition peak (0.55 - 0.65)
        .to('.boot-flash', { opacity: 0.2, duration: 0.1, ease: 'power2.out' }, 0.55)
        .to('.boot-flash', { opacity: 0, duration: 0.1, ease: 'power1.inOut' }, 0.65)
        // Tunnel rings continue expanding and fade out after dive (0.70 - 0.95)
        .to(
          tunnel,
          { scale: 7, opacity: 0, stagger: 0.015, duration: 0.25, ease: 'power2.in' },
          0.70,
        )

      // The work rail drifts sideways while its scene is on screen (scene index 4),
      // so the cards pass the camera instead of sitting in a static grid.
      const workRail = document.querySelector('.work-rail')
      const workRow = document.querySelector('.work-row')
      if (workRail && workRow) {
        const total = scroller.offsetHeight - window.innerHeight
        const sceneStart = total * (4 / 8)
        const sceneEnd = total * (5 / 8)
        gsap.to(workRow, {
          x: () => -Math.max(0, workRow.scrollWidth - workRail.clientWidth + 24),
          ease: 'power1.inOut',
          scrollTrigger: {
            trigger: scroller,
            start: () => `top+=${sceneStart} top`,
            end: () => `top+=${sceneEnd} top`,
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        })
      }

      ScrollTrigger.create({
        trigger: scroller,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: self => {
          const next = Math.min(SLIDE_COUNT - 1, Math.floor(self.progress * SLIDE_COUNT))
          setActive(current => (current === next ? current : next))
        },
      })
    }, scrollRef)

    ctxRef.current = ctx

    return () => {
      if (ctxRef.current) ctxRef.current.revert()
      if (bodyScrollTriggerRef.current) bodyScrollTriggerRef.current.kill()
      document.body.style.overflow = prevOverflow || ''
    }
  }, [pinned])

  // Scene motion: each chapter leaves and arrives with movement that suits its
  // content, while the display letters swing in one by one and the stage colour
  // eases between palettes.
  useLayoutEffect(() => {
    if (!pinned) return
    const stage = document.querySelector('.stage')
    const to = document.getElementById(`scene-${active}`)
    const previous = prevActive.current
    const from = document.getElementById(`scene-${previous}`)
    const direction = active >= previous ? 1 : -1
    prevActive.current = active
    if (!stage || !to) return

    const nextBg = getComputedStyle(stage).getPropertyValue('--scene-bg').trim()

    // First render / resize across the breakpoint: nothing is moving, just sync.
    if (!from || from === to) {
      bgRef.current = nextBg
      railProgressRef.current = active / (SLIDE_COUNT - 1)
      return
    }

    // Concentric rings carry the dive through the screen into the hello scene
    // (animated in hero timeline), and close the loop on the way back out to contact.
    const tunnel = stage.querySelectorAll('.tunnel i')
    if (tunnel.length) {
      gsap.killTweensOf(tunnel)
      if (active === 7) {
        gsap.fromTo(
          tunnel,
          { scale: 0.12, opacity: 0 },
          {
            scale: 1,
            opacity: 0.55,
            duration: 0.7,
            ease: 'power2.out',
            stagger: 0.02,
            onComplete: () => {
              gsap.to(tunnel, { scale: 7, opacity: 0, duration: 1.1, ease: 'power2.in', stagger: 0.015 })
            },
          },
        )
      } else {
        gsap.set(tunnel, { opacity: 0 })
      }
    }

    gsap.killTweensOf([from, to])
    gsap.set(from, { xPercent: 0, yPercent: 0, scale: 1, opacity: 1 })
    const exit = sceneMotions[previous]?.exit || sceneMotions[0].exit
    const exitTo = { ...exit }
    exitTo.xPercent = (exit.xPercent || 0) * direction
    gsap.to(from, { ...exitTo, duration: MOTION.exit, ease: MOTION.exitEase })

    const enter = sceneMotions[active]?.enter || sceneMotions[1].enter
    const enterFrom = { xPercent: 0, yPercent: 0, scale: 1, ...enter }
    enterFrom.xPercent = (enter.xPercent || 0) * direction
    gsap.fromTo(to, enterFrom, { opacity: 1, xPercent: 0, yPercent: 0, scale: 1, duration: MOTION.enter, delay: 0.04, ease: MOTION.ease })

    const chars = to.querySelectorAll('.char')
    if (chars.length) {
      gsap.fromTo(
        chars,
        { opacity: 0, yPercent: 80, rotate: () => gsap.utils.random(-12, 12) },
        {
          opacity: 1,
          yPercent: () => gsap.utils.random(-2, 2),
          rotate: () => gsap.utils.random(-2, 2),
          duration: () => gsap.utils.random(0.85, 1.05),
          ease: 'expo.out',
          stagger: 0.022,
        },
      )
    }

    if (nextBg) {
      // Skip background crossfade for hello (active === 1) — already done in hero timeline
      if (active !== 1) {
        // Read the live colour before killing, so an interrupted fade continues
        // from where it is rather than jumping. When idle, start from the
        // previous palette for a clean crossfade.
        const fromBg = stage.style.backgroundColor
          ? getComputedStyle(stage).backgroundColor
          : bgRef.current || getComputedStyle(stage).backgroundColor
        bgRef.current = nextBg
        gsap.killTweensOf(stage)
        const clearBg = () => stage.style.removeProperty('background-color')
        gsap.fromTo(
          stage,
          { backgroundColor: fromBg },
          {
            backgroundColor: nextBg,
            duration: MOTION.bg,
            ease: MOTION.bgEase,
            onComplete: clearBg,
            onInterrupt: clearBg,
          },
        )
      } else {
        // For hello, just sync the ref since crossfade happened during hero timeline
        bgRef.current = nextBg
      }
    }

    // Beliefs scene: draw the "No filler." strike when it becomes active.
    if (active === 3) {
      const strike = to.querySelector('.belief-strike path')
      if (strike) {
        gsap.to(strike, { strokeDashoffset: 0, duration: 0.65, ease: 'power2.out', delay: 0.35 })
      }
    }
  }, [active, pinned])

  // Realtime scene rail progress - updates smoothly on scroll, not just on scene change
  useEffect(() => {
    if (!pinned) return
    const scroller = scrollRef.current
    if (!scroller) return

    const _ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: scroller,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: self => {
          const progress = self.progress
          railProgressRef.current = progress
          const railLine = document.querySelector('.rail-line i')
          if (railLine) {
            gsap.set(railLine, { scaleX: progress })
          }
          // Update active button opacity based on proximity
          const buttons = document.querySelectorAll('.scene-rail button')
          const total = SLIDE_COUNT - 1
          buttons.forEach((btn, i) => {
            const sceneProgress = i / total
            const distance = Math.abs(progress - sceneProgress)
            if (distance < 0.06) {
              btn.classList.add('is-active')
            } else {
              btn.classList.remove('is-active')
            }
          })
        },
      })
    }, scroller)
    return () => ctxRef.current?.revert()
  }, [pinned])

  // Leaving the pinned stage (resize down, reduced motion) must not keep GSAP
  // inline transforms that would hide the stacked sections.
  useEffect(() => {
    if (pinned) return
    const nodes = [
      document.querySelector('.stage'),
      ...document.querySelectorAll('.scene, .char, .tunnel i, .work-row'),
    ]
    const live = nodes.filter(Boolean)
    gsap.killTweensOf(live)
    gsap.set(live, { clearProps: 'all' })
  }, [pinned])

  const goToScene = index => {
    const scroller = scrollRef.current
    if (!scroller) return
    if (!pinned) {
      document.getElementById(`scene-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    const step = window.innerHeight * STEP
    const y = index === 0 ? scroller.offsetTop : scroller.offsetTop + index * step + step * 0.35
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(y)
    else window.scrollTo({ top: y, behavior: 'smooth' })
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
      <div className="home-scroll" ref={scrollRef} style={pinned ? { height: `${SLIDE_COUNT * STEP * 100}vh` } : undefined}>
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

          <div className="scenes">
            <section {...sceneProps(0)} aria-label="Introduction">
              <div className="scene-inner hero-scene">
                <svg className="hero-birds" viewBox="0 0 92 34" aria-hidden="true" focusable="false">
                  <path
                    d="M3 12c6-8 12-8 18 0M25 23c5-6 10-6 15 0M58 9c6-8 12-8 18 0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="hero-mid">
                  <p className="scene-kicker hero-kicker">
                    <span className="scene-chapter">01</span>
                    <span>Inside the computer of</span>
                  </p>
                  <div className="hero-name-wrap">
                    <span className="hero-select" aria-hidden="true">
                      <i className="h h--tl" />
                      <i className="h h--tr" />
                      <i className="h h--bl" />
                      <i className="h h--br" />
                    </span>
                    <span className="hero-select-label" aria-hidden="true">
                      just a developer
                    </span>
                    <h1 className="hero-name">Devendra</h1>
                    <span className="hero-cursor" aria-hidden="true">
                      <svg viewBox="0 0 22 24">
                        <path
                          d="M2 2 L2 20 L7 15.5 L10.5 22.5 L13.5 21 L10 14 L17 14 Z"
                          fill="#e8c978"
                          stroke="#17120f"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <b>you</b>
                    </span>
                    <em className="hero-dim" aria-hidden="true">
                      1440 × 900
                    </em>
                  </div>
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
                    <span className="machine-idea idea-a">&lt;/&gt;</span>
                    <span className="machine-idea idea-b">✦</span>
                    <span className="machine-idea idea-c" />
                    <span className="machine-idea idea-d">⌘</span>
                  </div>
                </div>

                <div className="hero-foot">
                  <span className="scroll-hint">
                    Scroll to boot up <i />
                  </span>
                  <span>Frontend developer · Ahmedabad, India</span>
                </div>
              </div>
            </section>

            <section {...sceneProps(1)} aria-label="Hello">
              <div className="scene-inner hello-scene">
                <p className="scene-kicker">
                  <span className="scene-chapter">02</span>
                  <span>~/hello</span>
                </p>
                <p className="boot-line" aria-hidden="true">
                  <b>devendra@portfolio</b>
                  <span>~ % ./boot --enter</span>
                  <i />
                </p>
                <h2 className="hello-title" aria-label="Hi, I'm Devendra.">
                  <span className="hello-hi">Hi, I&apos;m</span>
                  <span className="hello-name">
                    <SplitText text="Devendra" />
                    <SplitText className="hello-dot" text="." />
                  </span>
                </h2>
                <svg className="hello-squiggle" viewBox="0 0 420 30" aria-hidden="true">
                  <path
                    d="M5 18 Q40 4 75 16 T145 15 T215 15 T285 14 T355 13 T415 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="hello-foot">
                  <p className="hello-lede">
                    I build websites that load fast, read clearly and feel considered. Frontend is the strongest
                    part of what I do; the rest is labelled honestly.
                  </p>
                  <p className="hello-note">
                    {site.location}
                    <br />
                    {site.availability}
                  </p>
                </div>
                <span className="doodle doodle--a" aria-hidden="true">
                  ✦
                </span>
                <span className="doodle doodle--b" aria-hidden="true">
                  ✳
                </span>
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
                <p className="scene-caption">
                  Tokens become components. Components become products. Products become something a team can keep
                  building on.
                </p>
              </div>
            </section>

            <section {...sceneProps(3)} aria-label="What I believe">
              <div className="scene-inner beliefs-scene">
                <p className="scene-kicker">
                  <span className="scene-chapter">04</span>
                  <span>~/beliefs</span>
                </p>
                <h2 className="belief-statement">
                  A website should do its job
                  <br />
                  before it tries to <em>win an award.</em>
                </h2>
                <p className="belief-mega" aria-hidden="true">
                  <SplitText text="No filler." />
                  <svg className="belief-strike" viewBox="0 0 400 24" preserveAspectRatio="none">
                    <path
                      d="M4 15 C 60 6, 120 8, 176 13 S 292 18, 396 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                      pathLength="1"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </p>
                <div className="belief-row">
                  {beliefs.map(item => (
                    <div key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  ))}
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
                  <div className="work-intro">
                    <h2 className="mega work-word" aria-label="Selected work.">
                      <SplitText text="Selected work." />
                    </h2>
                    <p className="work-copy">Concepts and prototypes, labelled by what they actually are.</p>
                    <Link className="scene-link" to="/work">
                      All work <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                  <div className="work-rail" aria-label="Project rail">
                    <div className="work-row">
                      {projects.map((project, index) => (
                        <Link key={project.slug} className="work-tile" to={`/work/${project.slug}`}>
                          <div className={`work-tile-cover work-tile-cover--${project.slug}`}>
                            <div className="tile-window">
                              <div className="tile-bar">
                                <i />
                                <i />
                                <i />
                                <span>{project.host}</span>
                              </div>
                              <div className="tile-screen">
                                {project.slug === 'avero-cafe' && (
                                  <>
                                    <span className="tile-sun" />
                                    <span className="tile-avero">
                                      avero<span>.</span>
                                    </span>
                                    <span className="tile-avero-tag">a little slower feels good</span>
                                    <svg className="tile-cup" viewBox="0 0 80 70">
                                      <path
                                        d="M14 24h40v18a16 16 0 0 1-16 16H30a16 16 0 0 1-16-16z"
                                        fill="#b66e4a"
                                        stroke="#17120f"
                                        strokeWidth="3"
                                      />
                                      <path
                                        d="M54 28h7a10 10 0 0 1 0 20h-7"
                                        fill="none"
                                        stroke="#17120f"
                                        strokeWidth="3"
                                      />
                                      <path
                                        d="M24 16c0-6 6-6 6-12M38 16c0-6 6-6 6-12"
                                        fill="none"
                                        stroke="#17120f"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        opacity="0.5"
                                      />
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
                                    <span className="tile-wave">
                                      {wave.map((height, index) => (
                                        <i key={index} style={{ height }} />
                                      ))}
                                    </span>
                                    <span className="tile-voxen-tag">local-first voice</span>
                                  </>
                                )}
                              </div>
                            </div>
                            <StatusBadge status={project.status} />
                          </div>
                          <div className="work-tile-meta">
                            <span>
                              0{index + 1} · {project.type}
                            </span>
                            <span>{project.scope}</span>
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
                  <Link className="scene-link" to="/lab">
                    Open the lab <span aria-hidden="true">↗</span>
                  </Link>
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
                <p className="scene-caption">
                  Experiments and learning, with the status stated. Some work, some are still ideas.
                </p>
              </div>
            </section>

            <section {...sceneProps(6)} aria-label="About">
              <div className="scene-inner about-scene">
                <p className="scene-kicker">
                  <span className="scene-chapter">07</span>
                  <span>~/about</span>
                </p>
                <h2 className="about-statement">
                  Frontend first.
                  <br />
                  <em>Honest about the rest.</em>
                </h2>
                <div className="about-cols">
                  <p>
                    I am a frontend-focused web developer based in Ahmedabad. I work with JavaScript, React,
                    Next.js and Tailwind CSS, and I use Figma for the design side.
                  </p>
                  <p>
                    Alongside website work, I experiment with RAG, automation and AI assistants. Backend, Python and
                    AI engineering are developing skills — this site says what is finished and what is still in
                    progress.
                  </p>
                </div>
                <ul className="about-tags" aria-label="Tools and skills">
                  {tools.map(tool => (
                    <li key={tool}>{tool}</li>
                  ))}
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
                  <Link className="scene-link" to="/about">
                    More about me <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </section>

            <section {...sceneProps(7)} aria-label="Contact">
              <div className="scene-inner contact-scene">
                <div className="contact-orbit" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <p className="scene-kicker">
                  <span className="scene-chapter">08</span>
                  <span>~/contact</span>
                </p>
                <h2 className="contact-mega" aria-label="Let's talk.">
                  <SplitText text="Let's " />
                  <SplitText className="contact-talk" text="talk." />
                </h2>
                <div className="contact-body">
                  <div>
                    <p className="contact-lede">
                      Open to freelance projects and junior frontend roles. If you have a website that needs to
                      work, or a product that needs a frontend, send a note.
                    </p>
                    <CopyEmail large />
                    <div className="contact-links">
                      {site.links.github && (
                        <a href={site.links.github} target="_blank" rel="noreferrer">
                          GitHub ↗
                        </a>
                      )}
                      {site.links.linkedin && (
                        <a href={site.links.linkedin} target="_blank" rel="noreferrer">
                          LinkedIn ↗
                        </a>
                      )}
                      {site.links.resume && (
                        <a href={site.links.resume} target="_blank" rel="noreferrer">
                          Resume ↗
                        </a>
                      )}
                      <Link to="/contact">More ways to reach me →</Link>
                    </div>
                  </div>
                  <div className="contact-aside">
                    <div className="contact-terminal" aria-hidden="true">
                      <span className="contact-terminal-bar">
                        <i />
                        <i />
                        <i />
                        <span>devendra.os</span>
                      </span>
                      <p>
                        <b>~ %</b> ./say-hello
                      </p>
                      <p className="contact-terminal-note">
                        Thanks for scrolling.
                        <br />
                        The portal is open.
                      </p>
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
                <li key={slide.id}>
                  <button
                    type="button"
                    aria-current={false}
                    onClick={() => goToScene(index)}
                  >
                    <span className="rail-label">{slide.label}</span>
                    <span className="rail-dot" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ol>
            <span className="rail-line" aria-hidden="true">
              <i />
            </span>
          </nav>
        </div>
      </div>
    </div>
  )
}
