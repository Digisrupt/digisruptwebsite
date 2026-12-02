import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Home, About, Solutions, Industries, Book } from './pages.jsx'
import { contact } from './content.js'

const links = [['/about', 'About us'], ['/solutions', 'Manufacturing solutions'], ['/industries', 'Industry reserves']]

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    f()
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])
  return (
    <header className={`hdr ${scrolled || open ? 'solid' : ''} ${open ? 'open' : ''}`}>
      <Link to="/" className="logo" aria-label="Digisrupt Technologies home"><img className="lw" src="/logo-white.webp" alt="" /><img className="lb" src="/logo-blue.png" alt="" /></Link>
      <nav className="nav" aria-label="Main">
        {links.map(([to, t]) => <NavLink key={to} to={to}>{t}</NavLink>)}
        <NavLink to="/book" className="nav-cta">Book a discovery call</NavLink>
      </nav>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
    </header>
  )
}

function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div>
          <img className="ftr-logo" src="/logo-white.webp" alt="Digisrupt Technologies" />
          <p>Software for manufacturing businesses. Nairobi, Kenya.</p>
        </div>
        <ul>
          {links.map(([to, t]) => <li key={to}><Link to={to}>{t}</Link></li>)}
          <li><Link to="/book">Book a discovery call</Link></li>
        </ul>
        <ul>
          <li><a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}>{contact.phone}</a></li>
          <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
          {contact.social.map(([t, u]) => <li key={t}><a href={u} target="_blank" rel="noreferrer">{t}</a></li>)}
        </ul>
      </div>
      <div className="wrap ftr-base">© {new Date().getFullYear()} Digisrupt Technologies</div>
    </footer>
  )
}

// Fades sections in as they scroll into view.
function useReveal(dep) {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: 0.12 })
    document.querySelectorAll('.rv').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

export default function App() {
  const { pathname } = useLocation()
  useReveal(pathname)
  return (
    <>
      <a href="#main" className="skip">Skip to main content</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/about" element={<About />} />
          <Route path="/book" element={<Book />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
