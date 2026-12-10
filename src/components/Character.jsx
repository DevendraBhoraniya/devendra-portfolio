import { useEffect, useRef } from 'react'

// Original flat character: two-tone with a stroke outline, pupils that track
// the pointer (clamped), and an arm that waves in the hero and points at the
// email in the contact scene. No external assets.
export default function Character({ pose = 'wave', className = '' }) {
  const wrapRef = useRef(null)
  const pupilRefs = useRef([])

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const wrap = wrapRef.current
    if (!wrap) return
    const move = event => {
      const rect = wrap.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height * 0.35
      const dx = event.clientX - cx
      const dy = event.clientY - cy
      const len = Math.hypot(dx, dy) || 1
      const clamp = 3.4
      const px = ((dx / len) * Math.min(clamp, len / 30)).toFixed(2)
      const py = ((dy / len) * Math.min(clamp, len / 30)).toFixed(2)
      pupilRefs.current.forEach(pupil => {
        if (pupil) pupil.style.transform = `translate(${px}px, ${py}px)`
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  const pupil = i => el => {
    pupilRefs.current[i] = el
  }

  return (
    <svg
      ref={wrapRef}
      className={`character character--${pose} ${className}`}
      viewBox="0 0 120 132"
      role="img"
      aria-label={pose === 'point' ? 'Devendra pointing at the email address' : 'Devendra waving'}
    >
      {/* body */}
      <path
        d="M60 62 C34 62 26 84 26 104 L26 118 Q26 126 34 126 L86 126 Q94 126 94 118 L94 104 C94 84 86 62 60 62 Z"
        fill="var(--char-body, #e8c978)"
        stroke="var(--char-ink, #17120f)"
        strokeWidth="3"
      />
      {/* head */}
      <circle cx="60" cy="42" r="26" fill="var(--char-skin, #f4efe7)" stroke="var(--char-ink, #17120f)" strokeWidth="3" />
      {/* hair cap */}
      <path d="M36 38 Q38 16 60 16 Q82 16 84 38 Q74 28 60 29 Q46 28 36 38 Z" fill="var(--char-ink, #17120f)" />
      {/* eyes */}
      <circle cx="50" cy="44" r="6.5" fill="#fff" stroke="var(--char-ink, #17120f)" strokeWidth="2.5" />
      <circle cx="70" cy="44" r="6.5" fill="#fff" stroke="var(--char-ink, #17120f)" strokeWidth="2.5" />
      <circle ref={pupil(0)} cx="50" cy="45" r="2.8" fill="var(--char-ink, #17120f)" />
      <circle ref={pupil(1)} cx="70" cy="45" r="2.8" fill="var(--char-ink, #17120f)" />
      {/* smile */}
      <path d="M52 55 Q60 61 68 55" fill="none" stroke="var(--char-ink, #17120f)" strokeWidth="2.5" strokeLinecap="round" />
      {/* waving arm */}
      <g className="character-arm">
        <path
          d="M88 78 Q106 66 108 48"
          fill="none"
          stroke="var(--char-ink, #17120f)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="108" cy="44" r="8" fill="var(--char-skin, #f4efe7)" stroke="var(--char-ink, #17120f)" strokeWidth="3" />
      </g>
      {/* resting arm */}
      <path d="M32 80 Q22 92 26 104" fill="none" stroke="var(--char-ink, #17120f)" strokeWidth="7" strokeLinecap="round" />
    </svg>
  )
}
