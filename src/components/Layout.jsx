import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  const { pathname } = useLocation()
  const home = pathname === '/'

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {!home && <Header />}
      <div className="site-shell">
        <main id="main">
          <Outlet />
        </main>
        {!home && <Footer />}
      </div>
    </>
  )
}
