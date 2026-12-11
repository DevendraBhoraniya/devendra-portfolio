import gsap from 'gsap'
import { site } from '../content/site'
import SplitText from '../components/SplitText'

export default function HelloScene({ sp }) {
  return (
    <section {...sp(1)} aria-label="Hello">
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
  )
}

// Hello segment: chars rise with random tilt settling to a hand-set pattern,
// sparks pop, squiggle draws; exit zooms the title out (ported).
export function registerHello({ tl, reveal, START, sceneEls }) {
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
}
