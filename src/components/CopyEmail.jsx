import { useEffect, useRef, useState } from 'react'
import { site } from '../content/site'

export default function CopyEmail({ large = false }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  if (!site.email) {
    return (
      <p className="contact-missing">
        Email address coming soon.
        {import.meta.env.DEV && (
          <span className="dev-note"> Add it in src/content/site.js</span>
        )}
      </p>
    )
  }

  const copy = async () => {
    let ok = false
    try {
      await navigator.clipboard.writeText(site.email)
      ok = true
    } catch {
      const field = document.createElement('textarea')
      field.value = site.email
      field.setAttribute('readonly', '')
      field.style.cssText = 'position:fixed;opacity:0'
      document.body.appendChild(field)
      field.select()
      try {
        ok = document.execCommand('copy')
      } catch {
        ok = false
      }
      field.remove()
    }
    if (!ok) return
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className={`mail-row${large ? ' mail-row--large' : ''}`}>
      <a href={`mailto:${site.email}`} className="mail-link" data-cursor="write">
        {site.email}
      </a>
      <button type="button" className="copy-btn" onClick={copy} aria-label="Copy email address">
        {copied ? 'Copied' : 'Copy'}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? 'Email address copied' : ''}
      </span>
    </div>
  )
}
