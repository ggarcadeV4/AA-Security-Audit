import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Zap, Shield, Clock, DollarSign,
  CheckCircle, Star, ChevronRight, Cpu, Wifi,
  Award, Hammer, Gamepad2, Map
} from 'lucide-react'
import { supabase } from '../lib/supabase'
import './Home.css'

/* ── Quote Form State ─────────────────────────── */
type QuoteForm = {
  name: string
  email: string
  phone: string
  cabinet_type: string
  budget_range: string
  project_details: string
  financing_interest: boolean
}

const initialForm: QuoteForm = {
  name: '',
  email: '',
  phone: '',
  cabinet_type: '',
  budget_range: '',
  project_details: '',
  financing_interest: false,
}

/* ── Hero Carousel Images ─────────────────────── */
const cabinetImages = [
  { src: '/hero-cabinet.png',   alt: '2-Player Stand-Up Cabinet — G&G Arcade', label: '2-Player' },
  { src: '/hero-cabinet-2.png', alt: '4-Player Stand-Up Cabinet — G&G Arcade', label: '4-Player' },
]

/* ── Cabinet Types ────────────────────────────── */
const cabinets = [
  {
    id: 'standup-2p',
    name: '2-Player Stand-Up',
    subtitle: 'Authentic upright arcade feel',
    price: 'From $3,800',
    badge: 'MOST POPULAR',
    badgeClass: 'badge-green',
    features: ['Competition joysticks', 'LED button lighting', 'Custom marquee artwork', 'Arcade Assistant AI built-in'],
  },
  {
    id: 'standup-4p',
    name: '4-Player Stand-Up',
    subtitle: 'The ultimate party machine',
    price: 'From $5,500',
    badge: 'PREMIUM',
    badgeClass: 'badge-hot',
    features: ['4 simultaneous players', 'Full LED lighting', 'Custom side art', 'Tournament ready'],
  },
]

/* ── Build Stages ─────────────────────────────── */
const stages = [
  { num: '01', label: 'Consultation', desc: 'We talk through your vision, space, and budget.' },
  { num: '02', label: 'Design Approval', desc: 'Review your custom layout and artwork proofs.' },
  { num: '03', label: 'Parts Ordered', desc: 'Premium controls, screens, and hardware sourced.' },
  { num: '04', label: 'Cabinet Built', desc: 'Hardwood frame constructed and finished by hand.' },
  { num: '05', label: 'Electronics Installed', desc: 'All wiring, controls, and Arcade Assistant configured.' },
  { num: '06', label: 'Quality Test', desc: '48-hour burn-in testing across all systems.' },
  { num: '07', label: 'Final Photos', desc: 'You see your build before it ships.' },
  { num: '08', label: 'Shipped', desc: 'White-glove freight delivery to your door.' },
  { num: '09', label: 'You Play', desc: '🕹️ Insert coin. Your arcade is live.' },
]

/* ── Why Cards ────────────────────────────────── */
const whyCards = [
  {
    icon: Hammer,
    color: 'var(--purple)',
    title: 'Handcrafted Hardwood',
    desc: 'No MDF shortcuts. No flat-pack. Every cabinet is built from real hardwood by hand in Lynchburg, Virginia.',
  },
  {
    icon: Cpu,
    color: 'var(--cyan)',
    title: 'Arcade Assistant AI',
    desc: 'Built-in AI that manages your game library, controls LED lighting, tracks high scores, and knows your machine.',
  },
  {
    icon: Wifi,
    color: 'var(--green)',
    title: 'Lifetime Cloud Service',
    desc: 'Remote updates, new game additions, and live support — included forever with every build.',
  },
  {
    icon: Shield,
    color: 'var(--amber)',
    title: 'USA Built & Shipped',
    desc: 'No overseas delays. No quality surprises. Every cabinet ships from the US with full freight insurance.',
  },
]

/* ══════════════════════════════════════════════
   COMPONENT
   ══════════════════════════════════════════════ */
export default function Home() {
  const [form, setForm]       = useState<QuoteForm>(initialForm)
  const [sending, setSending] = useState(false)
  const [sent, setSent]       = useState(false)
  const [error, setError]     = useState('')
  const [activeImg, setActiveImg] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveImg(i => (i + 1) % cabinetImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setError('')

    const { error: dbError } = await supabase
      .from('quote_requests')
      .insert({ ...form, source: 'homepage_form' })

    if (dbError) {
      setError('Something went wrong. Please try again or call us directly.')
    } else {
      setSent(true)
      setForm(initialForm)
    }
    setSending(false)
  }

  return (
    <div className="home">

      {/* ── HERO ─────────────────────────────────── */}
      <section className="hero bg-grid">
        <div className="hero__glow" />
        <div className="hero__glow hero__glow--green" />

        <div className="container hero__inner">
          <div className="hero__content animate-fade-up">
            <div className="hero__eyebrow">
              <span className="badge badge-purple">
                <Zap size={10} />
                Handcrafted in Lynchburg, VA
              </span>
            </div>

            <h1 className="hero__title glow-purple">
              The Arcade Cabinet<br />
              <span style={{ color: 'var(--purple)' }}>That Thinks With You</span>
            </h1>

            <p className="hero__subtitle">
              Custom hardwood arcade cabinets with Arcade Assistant AI built in. 
              Set up in minutes. Runs itself. Built to last decades — 
              not years. Financing starts at 4.99% APR.
            </p>

            <div className="hero__actions">
              <a
                href="https://www.coachfinancing.com/gg-arcade/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-lg btn-primary"
              >
                Check Your Rate — No Credit Impact
                <ArrowRight size={20} />
              </a>
              <Link to="/cabinets" className="btn btn-lg btn-outline">
                View Cabinets
                <ChevronRight size={20} />
              </Link>
            </div>

            <div className="hero__trust">
              {[
                { icon: DollarSign, text: 'Financing from 4.99% APR' },
                { icon: Clock,      text: 'Funded in as little as 1 day' },
                { icon: Shield,     text: 'Soft pull — no credit impact' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="hero__trust-item">
                  <Icon size={14} />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Visual — swap <img> for <video autoPlay muted loop playsInline> when shop footage is ready */}
          <div className="hero__visual">
            <div className="hero__image-frame">

              {/* Crossfading cabinet images */}
              {cabinetImages.map((cab, i) => (
                <img
                  key={cab.src}
                  src={cab.src}
                  alt={cab.alt}
                  className={`hero__cabinet-img ${i === activeImg ? 'hero__cabinet-img--active' : ''}`}
                />
              ))}

              {/* Gradient fade to dark background */}
              <div className="hero__image-overlay" />

              {/* Dot indicators */}
              <div className="hero__dots">
                {cabinetImages.map((cab, i) => (
                  <button
                    key={cab.src}
                    className={`hero__dot ${i === activeImg ? 'hero__dot--active' : ''}`}
                    onClick={() => setActiveImg(i)}
                    aria-label={`View ${cab.label} cabinet`}
                  />
                ))}
              </div>

              {/* Floating stat badges */}
              <div className="hero__stat hero__stat--1">
                <Star size={14} style={{ color: 'var(--amber)' }} />
                <div>
                  <div className="hero__stat-value">100%</div>
                  <div className="hero__stat-label">USA Built</div>
                </div>
              </div>
              <div className="hero__stat hero__stat--2">
                <Award size={14} style={{ color: 'var(--green)' }} />
                <div>
                  <div className="hero__stat-value">10yr+</div>
                  <div className="hero__stat-label">Experience</div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="hero__scroll">
          <span className="pixel-label">Scroll to explore</span>
          <div className="hero__scroll-line" />
        </div>
      </section>

      {/* ── WHY G&G ARCADE ───────────────────────── */}
      <section className="section section-border">
        <div className="container">
          <div className="section-header">
            <span className="pixel-label">Why We're Different</span>
            <h2>
              Built by an Arcade Fan.{' '}
              <span style={{ color: 'var(--purple)' }}>For Arcade Fans.</span>
            </h2>
            <p className="section-subtitle">
              Ten years of building, playing, and obsessing over arcade culture — 
              packed into every cabinet we ship.
            </p>
          </div>

          <div className="grid-2" style={{ marginTop: '3rem' }}>
            {whyCards.map(({ icon: Icon, color, title, desc }) => (
              <div key={title} className="card card-hud why-card">
                <div className="why-card__icon" style={{ '--icon-color': color } as React.CSSProperties}>
                  <Icon size={24} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CABINETS ─────────────────────────────── */}
      <section className="section bg-glow-purple">
        <div className="container">
          <div className="section-header">
            <span className="pixel-label">Select Your Build</span>
            <h2>Choose Your <span style={{ color: 'var(--green)' }}>Machine</span></h2>
            <p className="section-subtitle">
              Every configuration is fully custom — artwork, controls, and game list are all yours to define.
            </p>
          </div>

          <div className="grid-2 cabinets-grid">
            {cabinets.map(cab => (
              <div key={cab.id} className="card card-hud cabinet-card">
                <span className={`badge ${cab.badgeClass} cabinet-card__badge`}>
                  {cab.badge}
                </span>
                <div className="cabinet-card__icon">
                  <Gamepad2 size={32} style={{ color: 'var(--purple)' }} />
                </div>
                <h3 className="cabinet-card__name">{cab.name}</h3>
                <p className="cabinet-card__subtitle">{cab.subtitle}</p>
                <div className="cabinet-card__price">{cab.price}</div>
                <ul className="cabinet-card__features">
                  {cab.features.map(f => (
                    <li key={f}>
                      <CheckCircle size={14} style={{ color: 'var(--green)', flexShrink: 0 }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}>
                  Get a Quote
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>

          {/* Financing Banner */}
          <div className="financing-banner card">
            <div className="financing-banner__content">
              <DollarSign size={24} style={{ color: 'var(--green)', flexShrink: 0 }} />
              <div>
                <h3 style={{ marginBottom: '0.25rem' }}>Finance Your Dream Cabinet</h3>
                <p style={{ margin: 0, fontSize: '0.9rem' }}>
                  Rates from 4.99% APR · Up to $100K · Soft pull only · Decision in minutes
                </p>
              </div>
            </div>
            <a
              href="https://www.coachfinancing.com/gg-arcade/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Check Your Rate
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ── BUILD PROCESS ────────────────────────── */}
      <section className="section section-border bg-glow-green">
        <div className="container">
          <div className="section-header">
            <span className="pixel-label">The Process</span>
            <h2>9 Stages. <span style={{ color: 'var(--purple)' }}>Complete Transparency.</span></h2>
            <p className="section-subtitle">
              You get photos and updates at every stage. No black boxes, no surprises.
            </p>
          </div>

          <div className="stages-grid">
            {stages.map(({ num, label, desc }) => (
              <div key={num} className="stage-card card">
                <div className="stage-card__num pixel-label">{num}</div>
                <h3 className="stage-card__label">{label}</h3>
                <p className="stage-card__desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE FORM ───────────────────────────── */}
      <section className="section section-border" id="quote">
        <div className="container-narrow">
          <div className="section-header">
            <span className="pixel-label">Get Started</span>
            <h2>Request a <span style={{ color: 'var(--green)' }}>Custom Quote</span></h2>
            <p className="section-subtitle">
              Tell us what you're thinking. No pressure, no obligation — just a conversation.
            </p>
          </div>

          {sent ? (
            <div className="card quote-success">
              <CheckCircle size={40} style={{ color: 'var(--green)' }} />
              <h3>Request Received!</h3>
              <p>We'll be in touch within 24 hours. If you want to speed things up, check your financing options while you wait.</p>
              <a
                href="https://www.coachfinancing.com/gg-arcade/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Check Your Rate
                <ArrowRight size={16} />
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card quote-form">
              <div className="quote-form__row">
                <div>
                  <label className="label" htmlFor="name">Your Name *</label>
                  <input id="name" name="name" className="input" required value={form.name} onChange={handleChange} placeholder="Greg Ferguson" />
                </div>
                <div>
                  <label className="label" htmlFor="email">Email Address *</label>
                  <input id="email" name="email" type="email" className="input" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
                </div>
              </div>

              <div className="quote-form__row">
                <div>
                  <label className="label" htmlFor="phone">Phone (Optional)</label>
                  <input id="phone" name="phone" type="tel" className="input" value={form.phone} onChange={handleChange} placeholder="(555) 000-0000" />
                </div>
                <div>
                  <label className="label" htmlFor="cabinet_type">Cabinet Type</label>
                  <select id="cabinet_type" name="cabinet_type" className="input" value={form.cabinet_type} onChange={handleChange}>
                    <option value="">Not sure yet</option>
                    <option value="2player-standup">2-Player Stand-Up</option>
                    <option value="4player-standup">4-Player Stand-Up</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="label" htmlFor="budget_range">Budget Range</label>
                <select id="budget_range" name="budget_range" className="input" value={form.budget_range} onChange={handleChange}>
                  <option value="">Select a range</option>
                  <option value="3000-5000">$3,000 – $5,000</option>
                  <option value="5000-8000">$5,000 – $8,000</option>
                  <option value="8000+">$8,000+</option>
                </select>
              </div>

              <div>
                <label className="label" htmlFor="project_details">Tell Us About Your Project</label>
                <textarea
                  id="project_details"
                  name="project_details"
                  className="input"
                  value={form.project_details}
                  onChange={handleChange}
                  placeholder="What games do you love? Where will it live? Any custom ideas?"
                />
              </div>

              <label className="quote-form__check">
                <input
                  type="checkbox"
                  name="financing_interest"
                  checked={form.financing_interest}
                  onChange={handleChange}
                />
                <span>I'm interested in financing options</span>
              </label>

              {error && <p className="quote-form__error">{error}</p>}

              <div className="quote-form__actions">
                <button type="submit" className="btn btn-lg btn-primary" disabled={sending}>
                  {sending ? 'Sending…' : 'Send My Request'}
                  {!sending && <ArrowRight size={18} />}
                </button>
                <a
                  href="https://www.coachfinancing.com/gg-arcade/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-lg btn-outline"
                >
                  <DollarSign size={18} />
                  Check Financing First
                </a>
              </div>

              <p className="quote-form__disclaimer">
                We respond within 24 hours. Your info is never shared or sold.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* ── COMMUNITY LINK ───────────────────────── */}
      <section className="section section-border">
        <div className="container">
          <div className="community-banner card card-hud">
            <Map size={32} style={{ color: 'var(--cyan)' }} />
            <div className="community-banner__content">
              <span className="pixel-label">Knowledge Base</span>
              <h3>Free Emulation &amp; Build Guides</h3>
              <p>
                Our sister site, AI Arcade, is home to the most comprehensive collection 
                of arcade emulation guides on the internet — free forever.
              </p>
              <a
                href="https://aiarcade.vip"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Visit AI Arcade
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
