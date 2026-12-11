export default function PlaceScene({ sp }) {
  return (
    <section {...sp(6)} aria-label="Where I am">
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
  )
}

// Place segment: words land first, then the vehicle crosses scrubbed with
// spinning wheels, hills parallax throughout.
export function registerPlace({ tl, reveal, START, HANDOFF, BEATS, sceneEls }) {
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
}
