import gsap from 'gsap'
import SplitText from '../components/SplitText'

const beliefs = [
  { title: 'Useful before impressive', body: "Avero is a café that doesn't exist — the site still has to sell the coffee." },
  { title: 'Frontend first', body: "React and Next.js, layouts that hold on a 390px phone. Fast isn't a feature; it's the baseline." },
  { title: 'Say what is real', body: 'Avero is a concept. Gita GPT and Voxen are prototypes. None of them are client work.' },
]

export default function BeliefsScene({ sp }) {
  return (
    <section {...sp(3)} aria-label="What I believe">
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
  )
}

// Beliefs segment: statement + underline, one belief per screen, contrast
// pop with context line, invitation. Each sub-beat completes before the next.
export function registerBeliefs({ tl, reveal, START, HANDOFF }) {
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
}
