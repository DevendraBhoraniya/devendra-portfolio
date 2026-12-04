import { useEffect, useRef } from 'react'

export default function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  const fallbackRef = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-visible')
      return
    }
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            observer.disconnect()
            if (fallbackRef.current) clearTimeout(fallbackRef.current)
          }
        })
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.1 },
    )
    observer.observe(el)
    // Fallback: reveal after 2s if observer never fires (short pages, fast nav)
    fallbackRef.current = setTimeout(() => {
      el.classList.add('is-visible')
      observer.disconnect()
    }, 2000)
    return () => {
      observer.disconnect()
      if (fallbackRef.current) clearTimeout(fallbackRef.current)
    }
  }, [])

  return (
    <Tag ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined} {...rest}>
      {children}
    </Tag>
  )
}
