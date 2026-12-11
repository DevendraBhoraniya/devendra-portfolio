import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { getLenis } from '../lib/lenis'

// Drifting dust over the stage: specks float up, twinkle, and lean with the
// scroll velocity. Drawn on the GSAP ticker so it shares the site's one loop.
export default function Dust() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    let width = 0
    let height = 0
    let specks = []

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(90, (width * height) / 16000))
      specks = Array.from({ length: n }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.5 + Math.random() * 1.5,
        vy: 0.08 + Math.random() * 0.25,
        sway: Math.random() * Math.PI * 2,
        tw: Math.random() * Math.PI * 2,
        warm: Math.random() < 0.7,
      }))
    }

    const draw = () => {
      if (!width) return
      const push = gsap.utils.clamp(-6, 6, (getLenis()?.velocity || 0) * 0.08)
      ctx.clearRect(0, 0, width, height)
      for (const p of specks) {
        p.sway += 0.012
        p.tw += 0.03
        p.y -= p.vy + push
        p.x += Math.sin(p.sway) * 0.18
        if (p.y < -4) {
          p.y = height + 4
          p.x = Math.random() * width
        }
        if (p.y > height + 4) {
          p.y = -4
          p.x = Math.random() * width
        }
        const a = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(p.tw))
        ctx.fillStyle = p.warm ? `rgba(244,239,231,${a.toFixed(2)})` : `rgba(232,201,120,${a.toFixed(2)})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, 6.283)
        ctx.fill()
      }
    }

    resize()
    gsap.ticker.add(draw)
    window.addEventListener('resize', resize)
    return () => {
      gsap.ticker.remove(draw)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas className="dust" ref={ref} aria-hidden="true" />
}
