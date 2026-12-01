import { Link, NavLink } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { site } from '../content/site'

const nav = [
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Header({ variant = 'page' }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const first = menuRef.current?.querySelector('a')
    first?.focus()
    const onKey = event => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
      if (event.key === 'Tab') {
        const links = menuRef.current ? [...menuRef.current.querySelectorAll('a')] : []
        if (!links.length) return
        const last = links[links.length - 1]
        if (event.shiftKey && document.activeElement === links[0]) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          links[0].focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`site-header${variant === 'stage' ? ' site-header--stage' : ''}`}>
      <div className="header-inner">
        <div className="brand-group">
          <Link to="/" className="brand">
            {site.name}
          </Link>
          <span className="availability">
            <i aria-hidden="true" />
            {site.availabilityShort}
          </span>
        </div>

        <div className="header-right">
          <nav className="nav" aria-label="Main">
            <ul>
              {nav.map(item => (
                <li key={item.to}>
                  <NavLink to={item.to} className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          {site.links.resume && (
            <a className="resume-link" href={site.links.resume} target="_blank" rel="noreferrer">
              Resume <span aria-hidden="true">↗</span>
            </a>
          )}
          <button
            ref={buttonRef}
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(value => !value)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <div id="mobile-menu" ref={menuRef} className="mobile-menu" hidden={!open}>
        <p className="menu-kicker">Menu</p>
        <ul>
          {nav.map(item => (
            <li key={item.to}>
              <NavLink to={item.to} onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
            </li>
          ))}
          {site.links.resume && (
            <li>
              <a href={site.links.resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
                Resume ↗
              </a>
            </li>
          )}
        </ul>
        <p className="menu-foot">
          {site.location} · {site.availability}
        </p>
      </div>
    </header>
  )
}
