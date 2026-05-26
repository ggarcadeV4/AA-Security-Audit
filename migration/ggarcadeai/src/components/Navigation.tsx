import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Zap } from 'lucide-react'
import './Navigation.css'

const navLinks = [
  { label: 'Cabinets',  href: '/cabinets' },
  { label: 'Financing', href: '/financing' },
  { label: 'Gallery',   href: '/gallery' },
  { label: 'Process',   href: '/process' },
  { label: 'Blog',      href: '/blog' },
  { label: 'Contact',   href: '/contact' },
]

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner container">
        {/* Logo */}
        <Link to="/" className="nav__logo">
          <div className="nav__logo-icon">
            <Zap size={18} />
          </div>
          <span className="nav__logo-text">
            G<span className="nav__logo-amp">&amp;</span>G Arcade
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="nav__links">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <Link
                to={href}
                className={`nav__link ${pathname === href ? 'nav__link--active' : ''}`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="nav__cta">
          <Link to="/financing" className="btn btn-sm btn-primary">
            Get Financing
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="nav__toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`nav__mobile ${open ? 'nav__mobile--open' : ''}`}>
        <ul className="nav__mobile-links">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <Link
                to={href}
                className={`nav__mobile-link ${pathname === href ? 'nav__mobile-link--active' : ''}`}
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/financing" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Get Financing
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}
