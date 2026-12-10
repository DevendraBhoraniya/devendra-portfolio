import { useEffect, useRef } from 'react'
import { getLenis } from '../lib/lenis'

const COUNT = 34

// Low-count dust in the stage. Scroll velocity gives it a little lift so the
// scene feels like it is moving through air, not slides. Desktop only: Home
// mounts it next to the pinned stage.
export default function Dust() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const draw = canvas.getContext('2d')
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    let width = 0
    let height = 0
    let raf = 0

    const dots = Array.from({ length: COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.5 + Math.random() * 1.5,
      vx: (Math.random() - 0.5) * 0.02,
      vy: -0.008 - Math.random() * 0.03,
    }))

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      draw.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    let last = performance.now()
    const frame = now => {
      const step = Math.min(3, (now - last) / 16.6)
      last = now
      const lift = Math.min(1, Math.abs(getLenis()?.velocity || 0) / 40)
      draw.clearRect(0, 0, width, height)
      draw.fillStyle = `rgba(232, 201, 120, ${(0.12 + lift * 0.28).toFixed(3)})`
      for (const dot of dots) {
        dot.x += dot.vx * step
        dot.y += (dot.vy - lift * 0.05) * step
        if (dot.y < -0.05) {
          dot.y = 1.05
          dot.x = Math.random()
        }
        if (dot.x < -0.05) dot.x = 1.05
        if (dot.x > 1.05) dot.x = -0.05
        draw.beginPath()
        draw.arc(dot.x * width, dot.y * height, dot.r, 0, Math.PI * 2)
        draw.fill()
      }
      raf = requestAnimationFrame(frame)
    }

    resize()
    raf = requestAnimationFrame(frame)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas className="dust" ref={ref} aria-hidden="true" />
}
