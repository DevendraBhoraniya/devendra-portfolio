import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { setLenis, setLenisMounted, isLenisMounted } from '../lib/lenis'

export default function SmoothScroll() {
  const tickRef = useRef(null)
  const lenisRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (isLenisMounted()) return

    setLenisMounted(true)
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 })
    lenisRef.current = lenis
    setLenis(lenis)
    // Expose on window for global access (e.g., ScrollTrigger scrollerProxy)
    if (typeof window !== 'undefined') window.lenis = lenis

    lenis.on('scroll', ScrollTrigger.update)
    const tick = time => lenis.raf(time * 1000)
    tickRef.current = tick
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      if (tickRef.current) gsap.ticker.remove(tickRef.current)
      lenis.off('scroll', ScrollTrigger.update)
      lenis.destroy()
      lenisRef.current = null
      setLenis(null)
      setLenisMounted(false)
      if (typeof window !== 'undefined') window.lenis = null
    }
  }, [])

  return null
}