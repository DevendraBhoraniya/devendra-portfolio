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
  { title: 'Frontend first', body: 'React, Next.js, Tailwind and responsive layouts. Interfaces that load fast and hold together on a phone.' },
  { title: 'Design-aware', body: 'Figma, UI/UX and brand basics. I can take a design from a frame to a working build without losing the details.' },
  { title: 'Learning in public', body: 'Backend, Python and RAG are developing skills. The experiments are labelled as experiments, not client work.' },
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

  // Boot sequence on mount (time-based, not scroll-triggered)
  useEffect(() => {
    // Force initial state BEFORE timeline creation - use immediateRender: true
    gsap.set('.machine-lid', { svgOrigin: '400 142', immediateRender: true })
    gsap.set('.machine-boot', { opacity: 1, immediateRender: true })
    gsap.set('.machine-screen', { opacity: 0, immediateRender: true })
    gsap.set('.machine-lid', { opacity: 0, scaleY: 1, immediateRender: true })

    const selectEl = document.querySelector('.hero-select')
    if (selectEl) gsap.set(selectEl, { attr: { inset: '-8px -8px' }, immediateRender: true })

    // Set initial state for scroll-hint (hidden, below)
    gsap.set('.scroll-hint', { opacity: 0, y: 20, immediateRender: true })

    // Set initial state for work tiles (hidden, below, scaled down) - animated in via timeline
    gsap.set('.work-tile', { opacity: 0, y: 40, scale: 0.95, immediateRender: true })

    // Set initial state for contact CTA (hidden, below) - animated in via timeline
    gsap.set('.contact-cta', { opacity: 0, y: 20, immediateRender: true })

    // Boot timeline - plays automatically on mount (~3s total)
    bootTlRef.current = gsap.timeline({
      defaults: { ease: 'power2.out', immediateRender: true },
    })
      // Boot lines appear
      .to('.boot-line', { opacity: 1, y: 0, stagger: 0.05, duration: 0.3, ease: 'power2.out' }, 0)
      // Boot cursor blinks
      .to('.boot-cursor', { opacity: 0, duration: 0.3, repeat: 2, yoyo: true, ease: 'power1.inOut' }, 0.2)
      // Boot fades out, portal screen fades in
      .to('.machine-boot', { opacity: 0, duration: 0.3, ease: 'power2.inOut' }, 0.4)
      .to('.machine-screen', { opacity: 1, duration: 0.3, ease: 'power2.inOut' }, 0.4)
      // Portal rings pulse
      .to('.machine-rings circle', { opacity: 0.8, stagger: 0.05, duration: 0.2, repeat: 1, yoyo: true, ease: 'power1.inOut' }, 0.4)
      // Lid opens to reveal prompt
      .to('.machine-lid', { opacity: 1, scaleY: 1, duration: 0.4, ease: 'power2.inOut' }, 0.6)
      // Figma select outline animates to wrap the name
      .to(selectEl, {
        attr: { inset: '-8px -12px' },
        duration: 0.3,
        ease: 'power2.out',
      }, 0.6)
      // Scroll hint appears with portal
      .to('.scroll-hint', { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 0.6)
      // Typing animation on the last prompt line
      .to('.typed-text', { text: 'open /mind', duration: 0.6, ease: 'none' }, 0.8)
      // Prompt cursor blinks (handled by CSS)

    return () => bootTlRef.current?.kill()
  }, [])

  // One master timeline for the whole story. Scene i owns timeline time
  // [i, i + 1], so the timeline lasts exactly SLIDE_COUNT and one unit of
  // scroll progress equals one unit of story. ScrollTrigger scrubs it, so a
  // new scene only shifts the positions of the ones after it.
  useEffect(() => {
    if (!pinned) return
    const scroller = scrollRef.current
    if (!scroller) return

    const sceneEls = [...document.querySelectorAll('.scene')]
    const tunnels = [...document.querySelectorAll('.tunnel i')]
    const stageEl = document.querySelector('.stage')
    const machineEl = document.querySelector('.machine-svg')

    // Colour pacing mirrors the CSS palette, but is driven by the timeline so
    // scenes shift colour during the handoff instead of snapping on a class.
    const sceneBg = ['#191411', '#121c18', '#e8c978', '#211a16', '#5c6a50', '#ded2bf', '#55332c', '#171310']
    const portalTo = color => ({
      '--hm-portal-0': color,
      '--hm-portal-46': color,
      '--hm-portal-76': color,
      '--hm-portal-100': color,
    })

    const sync = progress => {
      const next = Math.min(SLIDE_COUNT - 1, Math.floor(progress * SLIDE_COUNT))
      setActive(current => (current === next ? current : next))
      const rail = document.querySelector('.rail-line')
      if (rail) gsap.set(rail, { '--rail-progress': progress })
      document.querySelectorAll('.scene-rail button').forEach((btn, i) => {
        const isActive = i === next
        btn.classList.toggle('is-active', isActive)
        btn.setAttribute('aria-current', isActive ? 'true' : 'false')
      })
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' }, paused: true })
      const pick = sel => scroller.querySelectorAll(sel)
      // A staggered fromTo only applies its "from" state to the first target,
      // so every target is hidden up front and then animated with .to().
      const reveal = (sel, from, to, at) => {
        gsap.set(pick(sel), from)
        tl.to(pick(sel), to, at)
      }

      slides.forEach((slide, i) => tl.addLabel(slide.id, i))

      // Scene containers crossfade: the outgoing scene leaves over the last
      // 0.18 of its unit while the incoming one arrives over the same window.
      sceneEls.forEach((el, i) => {
        if (i === 0) {
          tl.set(el, { opacity: 1, xPercent: 0, yPercent: 0, scale: 1 }, 0)
        } else {
          tl.fromTo(
            el,
            sceneMotions[i].enter,
            { opacity: 1, xPercent: 0, yPercent: 0, scale: 1, duration: 0.18, ease: MOTION.ease },
            i - 0.18,
          )
        }
        if (i < SLIDE_COUNT - 1) {
          tl.to(el, { ...sceneMotions[i].exit, duration: 0.18, ease: MOTION.exitEase }, i + 0.82)
        }
      })

      // Colour handoffs land exactly when the next scene does.
      for (let i = 0; i < SLIDE_COUNT - 1; i++) {
        tl.to(stageEl, { backgroundColor: sceneBg[i + 1], duration: 0.18, ease: 'power2.inOut' }, i + 0.82)
        tl.to(machineEl, { ...portalTo(sceneBg[i + 1]), duration: 0.18, ease: 'power2.inOut' }, i + 0.82)
      }

      // 0 Intro â€” dive out through the tunnel of rings.
      gsap.set(tunnels, { scale: 0.12, opacity: 0 })
      tl.to(tunnels, { scale: 1.1, opacity: 0.5, stagger: 0.012, duration: 0.3 }, 0.5)
        .to(tunnels, { scale: 8, opacity: 0, stagger: 0.01, duration: 0.2, ease: 'power2.in' }, 0.8)
        .to('.boot-flash', { opacity: 0.18, duration: 0.06 }, 0.84)
        .to('.boot-flash', { opacity: 0, duration: 0.12 }, 0.9)

      // 1 Hello
      reveal('.hello-title .char', { opacity: 0, yPercent: 100 },
        { opacity: 1, yPercent: 0, stagger: 0.02, duration: 0.34, ease: 'back.out(1.5)' }, 0.96)
      reveal('.hello-squiggle path', { strokeDashoffset: 420 }, { strokeDashoffset: 0, duration: 0.4 }, 1.04)
      reveal('.hello-foot p', { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.06, duration: 0.3 }, 1.08)
      reveal('.hello-scene .doodle', { opacity: 0, scale: 0.6, rotate: -18 },
        { opacity: 1, scale: 1, rotate: 0, stagger: 0.08, duration: 0.32, ease: 'back.out(1.7)' }, 1.1)

      // 2 Craft
      reveal('.craft-head .char', { opacity: 0, yPercent: 80 },
        { opacity: 1, yPercent: 0, stagger: 0.02, duration: 0.32, ease: 'back.out(1.5)' }, 1.96)
      reveal('.craft-kit', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.4 }, 2.04)
      reveal('.craft-item', { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.06, duration: 0.3 }, 2.08)
      reveal('.craft-scene .scene-caption', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3 }, 2.16)

      // 3 Beliefs
      reveal('.belief-statement .char', { opacity: 0, yPercent: 80 },
        { opacity: 1, yPercent: 0, stagger: 0.015, duration: 0.34, ease: 'back.out(1.5)' }, 2.96)
      reveal('.belief-mega .char', { opacity: 0, yPercent: 100 },
        { opacity: 1, yPercent: 0, stagger: 0.02, duration: 0.34, ease: 'back.out(1.6)' }, 3.04)
      reveal('.belief-strike path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.4 }, 3.1)
      reveal('.belief-row > div', { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.3 }, 3.12)

      // 4 Work â€” the rail runs to its end, then the scene hands over to Lab.
      reveal('.work-intro .char', { opacity: 0, yPercent: 80 },
        { opacity: 1, yPercent: 0, stagger: 0.02, duration: 0.3, ease: 'back.out(1.5)' }, 3.96)
      reveal('.work-copy, .work-intro .scene-link', { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.06, duration: 0.3 }, 4.04)
      reveal('.work-tile', { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, stagger: 0.06, duration: 0.4, ease: 'back.out(1.4)' }, 4.06)
      reveal('.work-row', { x: 0 }, { x: () => getWorkRailX(), duration: 0.68, ease: 'power1.inOut' }, 4.1)

      // 5 Lab
      reveal('.lab-title .char', { opacity: 0, yPercent: 80 },
        { opacity: 1, yPercent: 0, stagger: 0.02, duration: 0.3, ease: 'back.out(1.5)' }, 4.96)
      reveal('.lab-row', { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.07, duration: 0.3 }, 5.06)
      reveal('.lab-scene .scene-caption', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3 }, 5.2)

      // 6 About
      reveal('.about-statement .char', { opacity: 0, yPercent: 80 },
        { opacity: 1, yPercent: 0, stagger: 0.015, duration: 0.34, ease: 'back.out(1.5)' }, 5.96)
      reveal('.about-cols p', { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.32 }, 6.06)
      reveal('.about-tags li', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, stagger: 0.04, duration: 0.26 }, 6.14)
      reveal('.about-foot', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.3 }, 6.2)

      // 7 Contact
      reveal('.contact-mega .char', { opacity: 0, yPercent: 100 },
        { opacity: 1, yPercent: 0, stagger: 0.012, duration: 0.4, ease: 'back.out(1.7)' }, 6.96)
      reveal('.contact-lede', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.32 }, 7.06)
      reveal('.contact-aside', { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.34 }, 7.08)
      reveal('.contact-terminal', { y: 30 }, { y: 0, duration: 0.36 }, 7.1)
      reveal('.contact-links a', { opacity: 0, x: -16 }, { opacity: 1, x: 0, stagger: 0.05, duration: 0.3 }, 7.14)
      reveal('.contact-cta', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.34 }, 7.22)

      // Hold the last beat and pin the timeline length to the story length.
      tl.to({ hold: 0 }, { hold: 1, duration: 0.001, ease: 'none' }, SLIDE_COUNT - 0.001)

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

    return () => {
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
    const y = index === 0 ? scroller.offsetTop : scroller.offsetTop + ((index + 0.4) / SLIDE_COUNT) * total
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
                  <path d="M3 12c6-8 12-8 18 0M25 23c5-6 10-6 15 0M58 9c6-8 12-8 18 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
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
                    <span className="hero-select-label" aria-hidden="true">just a developer</span>
                    <h1 className="hero-name">Devendra</h1>
                    <span className="hero-cursor" aria-hidden="true">
                      <svg viewBox="0 0 22 24"><path d="M2 2 L2 20 L7 15.5 L10.5 22.5 L13.5 21 L10 14 L17 14 Z" fill="#e8c978" stroke="#17120f" strokeWidth="1.5" strokeLinejoin="round" /></svg>
                      <b>you</b>
                    </span>
                    <em className="hero-dim" aria-hidden="true">1440 × 900</em>
                    <span className="typed-text" aria-hidden="true"></span>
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
                  <span className="scroll-hint">SCROLL TO DIVE <i /></span>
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
                <h2 className="belief-statement" aria-label="A website should do its job before it tries to win an award.">
                  <SplitText text="A website should do its job before it tries to win an award." />
                </h2>
                <p className="belief-mega" aria-hidden="true">
                  <SplitText text="No filler." />
                  <svg className="belief-strike" viewBox="0 0 400 24" preserveAspectRatio="none">
                    <path d="M4 15 C 60 6, 120 8, 176 13 S 292 18, 396 8" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" pathLength="1" vectorEffect="non-scaling-stroke" />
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
                    <Link className="scene-link" to="/work">All work <span aria-hidden="true">↗</span></Link>
                  </div>
                  <div className="work-rail" aria-label="Project rail">
                    <div className="work-row">
                      {projects.map((project, index) => (
                        <Link key={project.slug} className="work-tile" to={`/work/${project.slug}`}>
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
                          <div className="work-tile-meta">
                            <span>0{index + 1} · {project.type}</span>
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

            <section {...sceneProps(6)} aria-label="About">
              <div className="scene-inner about-scene">
                <p className="scene-kicker">
                  <span className="scene-chapter">07</span>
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
                <li key={slide.id}>
                  <button type="button" aria-current={false} onClick={() => goToScene(index)}>
                    <span className="rail-label">{slide.label}</span>
                    <span className="rail-dot" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ol>
            <span className="rail-line" aria-hidden="true" />
          </nav>
        </div>
      </div>
    </div>
  )
}
