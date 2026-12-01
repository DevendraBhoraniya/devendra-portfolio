import { Link } from 'react-router-dom'
import { site } from '../content/site'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-name">{site.fullName}</p>
          <p className="footer-note">Frontend developer in Ahmedabad. Built with React, Vite and GSAP.</p>
        </div>
        <nav aria-label="Footer">
          <ul>
            <li>
              <Link to="/work">Work</Link>
            </li>
            <li>
              <Link to="/lab">Lab</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>
        <p className="footer-year">© {year}</p>
      </div>
    </footer>
  )
}
