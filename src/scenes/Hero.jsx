import HeroMachine from '../components/HeroMachine'
import Character from '../components/Character'

export default function HeroScene({ sp, skipIntro }) {
  return (
    <section {...sp(0)} aria-label="Introduction">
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
  )
}

// Hero segment: chips pop, panel drifts, hint/label clear, tunnel dive overlaps hello.
export function registerHero({ tl, reveal, START, HANDOFF, labelEl }) {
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
}
