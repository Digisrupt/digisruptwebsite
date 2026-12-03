import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Home, About, Solutions, Industries, Book } from './pages.jsx'
import { contact } from './content.js'

const links = [['/', 'Home'], ['/about', 'About Us'], ['/solutions', 'Manufacturing Solutions'], ['/industries', 'Industries We Serve']]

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
        {links.map(([to, t]) => <NavLink key={to} to={to} end>{t}</NavLink>)}
        <NavLink to="/book" className="nav-cta">Book A Discovery Call</NavLink>
      </nav>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
    </header>
  )
}

const icons = [
  ['Call', `tel:${contact.phone.replace(/[^+d]/g, '')}`, 'M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.6a1 1 0 01-.25 1z'],
  ['Email', `mailto:${contact.email}`, 'M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm9 7.2L4.6 7 4 8.2l8 5.4 8-5.4L19.4 7 12 12.2z'],
  ['WhatsApp', contact.social[0][1], 'M12 2a10 10 0 00-8.6 15.1L2 22l5.05-1.33A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.15l-.3-.18-3 .79.8-2.93-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.12-.56.12-.16.25-.64.8-.78.96-.14.17-.29.19-.54.06a6.7 6.7 0 01-3.3-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.42-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.42h-.47a.9.9 0 00-.65.3c-.22.25-.85.83-.85 2.03s.87 2.36 1 2.52c.12.16 1.7 2.6 4.12 3.64 1.53.66 2.13.72 2.9.6.47-.07 1.46-.6 1.66-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28z'],
  ['Facebook', contact.social[1][1], 'M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.95.4-1.7 1.8-1.7h1.6V3.7C16.6 3.6 15.6 3.5 14.6 3.5c-2.7 0-4.4 1.6-4.4 4.5v2.5H7.4v3.3h2.8V22h3.3z'],
  ['Instagram', contact.social[2][1], 'M7.5 2h9A5.5 5.5 0 0122 7.5v9a5.5 5.5 0 01-5.5 5.5h-9A5.5 5.5 0 012 16.5v-9A5.5 5.5 0 017.5 2zm0 1.8A3.7 3.7 0 003.8 7.5v9a3.7 3.7 0 003.7 3.7h9a3.7 3.7 0 003.7-3.7v-9a3.7 3.7 0 00-3.7-3.7h-9zM12 7a5 5 0 110 10 5 5 0 010-10zm0 1.8a3.2 3.2 0 100 6.4 3.2 3.2 0 000-6.4zm5.2-2.4a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z'],
]

function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div>
          <img className="ftr-logo" src="/logo-white.webp" alt="Digisrupt Technologies" />
          <p>MAKE IT REAL</p>
        </div>
        <ul>
          {links.map(([to, t]) => <li key={to}><Link to={to}>{t}</Link></li>)}
          <li><Link to="/book">Book A Discovery Call</Link></li>
        </ul>
        <div className="ftr-icons">
          {icons.map(([t, href, d]) => { const txt = t === 'Call' ? contact.phone : t === 'Email' ? contact.email : ''; return <a key={t} href={href} aria-label={t} title={t} className={txt ? 'wide' : ''} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d={d} /></svg>{txt && <span>{txt}</span>}</a> })}
        </div>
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
