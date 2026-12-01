import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found', 'This page does not exist.')
  return (
    <section className="page section">
      <div className="container notfound">
        <p className="eyebrow">404</p>
        <h1 className="display">This page took a coffee break.</h1>
        <p className="section-note">It should be back later. Meanwhile, the work is a good place to wait.</p>
        <div className="hero-actions">
          <Link className="btn btn--primary" to="/">
            Home <span aria-hidden="true">→</span>
          </Link>
          <Link className="btn btn--ghost" to="/work">
            See work
          </Link>
        </div>
      </div>
    </section>
  )
}
