import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getLenis } from '../lib/lenis'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Home page manages its own scroll via pinned stage
    if (pathname === '/') return
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname])

  return null
}
