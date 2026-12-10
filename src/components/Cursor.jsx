import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Desktop pointer companion: a small arrow that lags behind the mouse and takes
// a label from whatever it hovers. The end of the story hands it to the email
// address (Home.jsx dispatches "cursor:handoff"), and the next mouse move gives
// control back.
export default function Cursor() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia('(pointer: fine)').matches) return

    const label = el.querySelector('.cursor-label')
    const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power2.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power2.out' })

    const show = () => el.classList.add('is-visible')
    const move = event => {
      el.classList.remove('is-handoff')
      xTo(event.clientX)
      yTo(event.clientY)
      const host = event.target.closest?.('[data-cursor]')
      el.classList.toggle('has-label', Boolean(host))
      if (host) label.textContent = host.dataset.cursor
    }
    const handoff = event => {
      const { x, y, text } = event.detail
      el.classList.add('is-visible', 'is-handoff', 'has-label')
      label.textContent = text
      xTo(x)
      yTo(y)
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointermove', show, { once: true })
    window.addEventListener('pointerdown', show)
    window.addEventListener('cursor:handoff', handoff)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointermove', show)
      window.removeEventListener('pointerdown', show)
      window.removeEventListener('cursor:handoff', handoff)
      gsap.killTweensOf(el)
    }
  }, [])

  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <span className="cursor-bob">
        <svg className="cursor-arrow" viewBox="0 0 22 24" focusable="false">
          <path d="M2 2 L2 20 L7 15.5 L10.5 22.5 L13.5 21 L10 14 L17 14 Z" />
        </svg>
        <b className="cursor-label" />
      </span>
    </div>
  )
}
