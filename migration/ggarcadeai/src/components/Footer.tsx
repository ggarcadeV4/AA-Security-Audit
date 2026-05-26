import { Link } from 'react-router-dom'
import { Zap, ExternalLink } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      background: 'var(--bg-card)',
      padding: '3rem 0 1.5rem',
      marginTop: 'auto',
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '2rem', marginBottom: '2.5rem' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <div style={{
                width: 28, height: 28,
                background: 'linear-gradient(135deg, var(--purple-dim), var(--purple))',
                borderRadius: 7,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Zap size={14} color="white" />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem' }}>
                G&amp;G Arcade
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: 260, margin: 0 }}>
              Custom handcrafted arcade cabinets built in Lynchburg, Virginia. 
              Arcade Assistant AI included. Ships anywhere in the USA.
            </p>
          </div>

          {/* Products */}
          <div>
            <div className="pixel-label" style={{ marginBottom: '1rem' }}>Cabinets</div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {['2-Player Cocktail', '2-Player Stand-Up', '4-Player Stand-Up'].map(item => (
                <li key={item}>
                  <Link to="/cabinets" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <div className="pixel-label" style={{ marginBottom: '1rem' }}>Company</div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[
                { label: 'Gallery',   href: '/gallery' },
                { label: 'Process',   href: '/process' },
                { label: 'Blog',      href: '/blog' },
                { label: 'Contact',   href: '/contact' },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link to={href} style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <div className="pixel-label" style={{ marginBottom: '1rem' }}>Resources</div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>
                <Link to="/financing" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Financing (Coach)
                </Link>
              </li>
              <li>
                <a
                  href="https://aiarcade.vip"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                >
                  AI Arcade — Free Guides
                  <ExternalLink size={11} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider" />

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '1.5rem',
          flexWrap: 'wrap',
          gap: '0.5rem',
        }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>
            © {year} G&amp;G Arcade — All rights reserved. Built in Lynchburg, VA.
          </p>
          <p className="pixel-label" style={{ fontSize: '0.5rem', opacity: 0.4 }}>
            INSERT COIN TO CONTINUE
          </p>
        </div>
      </div>
    </footer>
  )
}
