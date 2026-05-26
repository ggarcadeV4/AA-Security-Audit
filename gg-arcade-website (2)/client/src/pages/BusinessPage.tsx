import { useState, useEffect } from "react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

// B2B Color palette — gold/charcoal, intentionally distinct from consumer purple theme
const b2bStyles = `
  .b2b-page {
    background: #0a0a0a;
    color: #f0ede6;
    font-family: 'Barlow', 'Inter', sans-serif;
  }
  .b2b-hero {
    min-height: 100vh;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
    padding: 120px 20px 60px;
  }
  @media (min-width: 768px) {
    .b2b-hero { padding: 140px 40px 80px; }
  }
  .b2b-hero-bg {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 80% 60% at 70% 50%, rgba(232,184,75,0.07) 0%, transparent 70%),
      radial-gradient(ellipse 50% 80% at 20% 80%, rgba(255,76,31,0.05) 0%, transparent 60%),
      linear-gradient(180deg, #0a0a0a 0%, #111111 100%);
  }
  .b2b-hero-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(232,184,75,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(232,184,75,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
    mask-image: radial-gradient(ellipse 70% 70% at 60% 50%, black, transparent);
    -webkit-mask-image: radial-gradient(ellipse 70% 70% at 60% 50%, black, transparent);
  }
  .b2b-eyebrow {
    display: inline-block;
    font-family: 'Barlow Condensed', 'Inter', sans-serif;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: #e8b84b;
    border: 1px solid rgba(232,184,75,0.3);
    padding: 6px 16px;
    margin-bottom: 28px;
    background: rgba(232,184,75,0.05);
  }
  .b2b-h1 {
    font-family: 'Bebas Neue', 'Inter', sans-serif;
    font-size: clamp(3rem, 10vw, 7rem);
    line-height: 0.95;
    letter-spacing: 2px;
    color: #ffffff;
    margin-bottom: 24px;
  }
  .b2b-h1 span { color: #e8b84b; }
  .b2b-section-label {
    font-family: 'Barlow Condensed', 'Inter', sans-serif;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: #e8b84b;
    margin-bottom: 16px;
  }
  .b2b-section-title {
    font-family: 'Bebas Neue', 'Inter', sans-serif;
    font-size: clamp(2rem, 6vw, 4rem);
    letter-spacing: 2px;
    color: #ffffff;
    line-height: 1;
    margin-bottom: 20px;
  }
  .b2b-btn-primary {
    display: inline-block;
    background: #e8b84b;
    color: #0a0a0a;
    font-family: 'Barlow Condensed', 'Inter', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding: 16px 40px;
    text-decoration: none;
    transition: all 0.2s;
    cursor: pointer;
    border: none;
  }
  .b2b-btn-primary:hover { background: #f5c842; transform: translateY(-2px); }
  .b2b-btn-secondary {
    display: inline-block;
    border: 1px solid #242424;
    color: #f0ede6;
    font-family: 'Barlow Condensed', 'Inter', sans-serif;
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding: 16px 40px;
    text-decoration: none;
    transition: all 0.2s;
    cursor: pointer;
    background: transparent;
  }
  .b2b-btn-secondary:hover { border-color: #e8b84b; color: #e8b84b; }
  .b2b-hero-btns {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  .b2b-hero-btns .b2b-btn-primary,
  .b2b-hero-btns .b2b-btn-secondary {
    flex: 1 1 auto;
    text-align: center;
  }
  @media (min-width: 480px) {
    .b2b-hero-btns .b2b-btn-primary,
    .b2b-hero-btns .b2b-btn-secondary {
      flex: 0 0 auto;
    }
  }
  .b2b-stat-num {
    font-family: 'Bebas Neue', 'Inter', sans-serif;
    font-size: 2.5rem;
    color: #e8b84b;
    letter-spacing: 2px;
    line-height: 1;
  }
  .b2b-stat-label {
    font-size: 0.75rem;
    color: #888880;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-top: 4px;
  }
  .b2b-diff-card {
    background: #161616;
    padding: 32px 24px;
    transition: background 0.2s;
  }
  @media (min-width: 768px) {
    .b2b-diff-card { padding: 40px 32px; }
  }
  .b2b-diff-card:hover { background: #1c1c1c; }
  .b2b-diff-card.featured {
    background: linear-gradient(135deg, rgba(232,184,75,0.1), rgba(232,184,75,0.03));
    border-top: 2px solid #e8b84b;
  }
  .b2b-diff-num {
    font-family: 'Bebas Neue', 'Inter', sans-serif;
    font-size: 3rem;
    color: rgba(232,184,75,0.15);
    letter-spacing: 2px;
    line-height: 1;
    margin-bottom: 16px;
  }
  .b2b-diff-card h3 {
    font-family: 'Barlow Condensed', 'Inter', sans-serif;
    font-size: 1.2rem;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: #ffffff;
    margin-bottom: 12px;
  }
  .b2b-diff-card.featured h3 { color: #e8b84b; }
  .b2b-diff-card p { color: #888880; font-size: 0.9rem; line-height: 1.7; }
  .b2b-zero-dot {
    width: 8px;
    height: 8px;
    background: #e8b84b;
    border-radius: 50%;
    flex-shrink: 0;
    margin-top: 8px;
  }
  .b2b-dewey-card {
    background: linear-gradient(135deg, rgba(232,184,75,0.08), rgba(232,184,75,0.02));
    border: 1px solid rgba(232,184,75,0.2);
    padding: 28px 20px;
  }
  @media (min-width: 768px) {
    .b2b-dewey-card { padding: 48px; }
  }
  .b2b-dewey-badge {
    display: inline-block;
    background: rgba(232,184,75,0.1);
    border: 1px solid rgba(232,184,75,0.3);
    color: #e8b84b;
    font-family: 'Barlow Condensed', 'Inter', sans-serif;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 3px;
    text-transform: uppercase;
    padding: 6px 14px;
    margin-bottom: 20px;
  }
  .b2b-roi-line {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 0;
    border-bottom: 1px solid #242424;
    font-size: 0.9rem;
    gap: 8px;
  }
  .b2b-roi-line:last-child { border-bottom: none; }
  .b2b-roi-line span:first-child { color: #888880; }
  .b2b-roi-line span:last-child { color: #ffffff; font-weight: 600; font-family: 'Barlow Condensed', 'Inter', sans-serif; letter-spacing: 1px; white-space: nowrap; }
  .b2b-roi-line.highlight span:last-child { color: #e8b84b; }
  .b2b-timeline-step {
    display: flex;
    gap: 16px;
    align-items: flex-start;
  }
  .b2b-step-num {
    width: 28px;
    height: 28px;
    background: rgba(232,184,75,0.1);
    border: 1px solid rgba(232,184,75,0.3);
    color: #e8b84b;
    font-family: 'Bebas Neue', 'Inter', sans-serif;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .b2b-form-input {
    width: 100%;
    background: #111111;
    border: 1px solid #242424;
    color: #f0ede6;
    font-family: 'Barlow', 'Inter', sans-serif;
    font-size: 0.95rem;
    padding: 12px 16px;
    outline: none;
    transition: border-color 0.2s;
    appearance: none;
    -webkit-appearance: none;
    border-radius: 0;
    box-sizing: border-box;
  }
  .b2b-form-input:focus { border-color: #e8b84b; }
  .b2b-form-label {
    display: block;
    font-family: 'Barlow Condensed', 'Inter', sans-serif;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #888880;
    margin-bottom: 8px;
  }
  .b2b-cta-grid {
    background: linear-gradient(135deg, rgba(232,184,75,0.08), rgba(232,184,75,0.02));
    border: 1px solid rgba(232,184,75,0.2);
    padding: 48px 20px;
    text-align: center;
    position: relative;
    overflow: hidden;
  }
  @media (min-width: 768px) {
    .b2b-cta-grid { padding: 80px 60px; }
  }
  .b2b-cta-grid::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(232,184,75,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(232,184,75,0.03) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
  }
  .b2b-cta-grid > * { position: relative; }
  .b2b-cta-h2 {
    font-family: 'Bebas Neue', 'Inter', sans-serif;
    font-size: clamp(2rem, 7vw, 4.5rem);
    letter-spacing: 3px;
    color: #ffffff;
    margin-bottom: 16px;
    line-height: 1;
  }
  .b2b-cta-h2 span { color: #e8b84b; }
  /* Section padding responsive */
  .b2b-section {
    padding: 60px 20px;
  }
  @media (min-width: 768px) {
    .b2b-section { padding: 100px 40px; }
  }
  /* Two-col grid → single col on mobile */
  .b2b-2col {
    display: grid;
    grid-template-columns: 1fr;
    gap: 32px;
  }
  @media (min-width: 768px) {
    .b2b-2col { grid-template-columns: 1fr 1fr; gap: 60px; }
  }
  .b2b-2col-form {
    display: grid;
    grid-template-columns: 1fr;
    gap: 32px;
  }
  @media (min-width: 900px) {
    .b2b-2col-form { grid-template-columns: 1fr 1.5fr; gap: 80px; }
  }
  /* Three-col grid → single col on mobile, 2-col on tablet */
  .b2b-3col {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2px;
    background: #242424;
  }
  @media (min-width: 600px) {
    .b2b-3col { grid-template-columns: 1fr 1fr; }
  }
  @media (min-width: 900px) {
    .b2b-3col { grid-template-columns: repeat(3, 1fr); }
  }
  /* Details 2-col → single col on mobile */
  .b2b-details-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
    margin-top: 60px;
  }
  @media (min-width: 768px) {
    .b2b-details-grid { grid-template-columns: 1fr 1fr; gap: 40px; }
  }
  /* Form inner 2-col → single col on mobile */
  .b2b-form-2col {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0;
  }
  @media (min-width: 600px) {
    .b2b-form-2col { grid-template-columns: 1fr 1fr; gap: 16px; }
  }
  /* Hero stats row */
  .b2b-stats-row {
    display: flex;
    gap: 24px;
    margin-top: 48px;
    padding-top: 32px;
    border-top: 1px solid #242424;
    flex-wrap: wrap;
  }
  @media (min-width: 480px) {
    .b2b-stats-row { gap: 40px; margin-top: 64px; padding-top: 40px; }
  }
  /* Problem section 2-col */
  .b2b-problem-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 32px;
    align-items: start;
  }
  @media (min-width: 900px) {
    .b2b-problem-grid { grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
  }
  /* Quote block hide on mobile to save space */
  .b2b-quote-block {
    display: none;
  }
  @media (min-width: 900px) {
    .b2b-quote-block { display: block; }
  }
  /* ROI sticky card — remove sticky on mobile */
  .b2b-roi-sticky {
    background: #161616;
    border: 1px solid #242424;
    padding: 32px 24px;
  }
  @media (min-width: 768px) {
    .b2b-roi-sticky { padding: 40px; position: sticky; top: 80px; }
  }
  /* Footer */
  .b2b-footer {
    background: #111111;
    border-top: 1px solid #242424;
    padding: 32px 20px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    align-items: flex-start;
  }
  @media (min-width: 640px) {
    .b2b-footer {
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      padding: 40px;
    }
  }
`;

export default function BusinessPage() {
  useEffect(() => {
    document.title = "For Business | Commercial Arcade Solutions | G&G Arcade";
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    businessType: "",
    city: "",
    email: "",
    phone: "",
    timeline: "",
    referral: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const notifyOwner = trpc.system.notifyOwner.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.businessName || !formData.email) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await notifyOwner.mutateAsync({
        title: `New B2B Inquiry: ${formData.businessName}`,
        content: `Name: ${formData.name}\nBusiness: ${formData.businessName}\nType: ${formData.businessType}\nCity: ${formData.city}\nEmail: ${formData.email}\nPhone: ${formData.phone || "—"}\nTimeline: ${formData.timeline || "—"}\nReferral: ${formData.referral || "—"}\nMessage: ${formData.message || "—"}`,
      });
      setSubmitted(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="b2b-page min-h-screen" style={{ background: "#0a0a0a", color: "#f0ede6" }}>
      <style>{b2bStyles}</style>
      <Navigation />

      {/* HERO */}
      <section className="b2b-hero">
        <div className="b2b-hero-bg" />
        <div className="b2b-hero-grid" />
        <div style={{ position: "relative", maxWidth: "800px", width: "100%" }}>
          <div className="b2b-eyebrow">Commercial Installations</div>
          <h1 className="b2b-h1">
            Your Cabinet.<br />
            <span>Always On.</span><br />
            Always Managed.
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#888880", fontWeight: 300, maxWidth: "560px", marginBottom: "40px", lineHeight: 1.7 }}>
            G&G Arcade builds <strong style={{ color: "#f0ede6", fontWeight: 600 }}>premium arcade cabinets for commercial spaces</strong> — and unlike any other builder, we stay connected long after delivery. Your cabinet is monitored, updated, and self-healing from day one.
          </p>
          <div className="b2b-hero-btns">
            <a href="#contact" className="b2b-btn-primary">Let's Talk About Your Space</a>
            <a href="#how-it-works" className="b2b-btn-secondary">See How It Works</a>
          </div>
          <div className="b2b-stats-row">
            <div>
              <div className="b2b-stat-num">4–6</div>
              <div className="b2b-stat-label">Week Build Time</div>
            </div>
            <div>
              <div className="b2b-stat-num">1 YR</div>
              <div className="b2b-stat-label">Full Warranty</div>
            </div>
            <div>
              <div className="b2b-stat-num">24/7</div>
              <div className="b2b-stat-label">Remote Monitoring</div>
            </div>
            <div>
              <div className="b2b-stat-num">$0</div>
              <div className="b2b-stat-label">Monthly Maintenance</div>
            </div>
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="b2b-section" style={{ background: "#111111" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div className="b2b-section-label">The Problem With Every Other Option</div>
          <h2 className="b2b-section-title">A Dead Cabinet Is Dead Floor Space.</h2>
          <p style={{ color: "#888880", fontSize: "1.05rem", maxWidth: "560px", lineHeight: 1.7, fontWeight: 300, marginBottom: "48px" }}>
            Most arcade cabinet purchases end at delivery. What happens after is your problem.
          </p>
          <div className="b2b-problem-grid">
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {[
                { icon: "⚡", title: "No Remote Support", desc: "When something breaks, you're on your own. Wait days for a technician while your customers notice the dark screen in the corner." },
                { icon: "🔒", title: "No Updates. Ever.", desc: "The cabinet you buy is the cabinet you're stuck with. No new features, no fixes, no improvements unless you pay for a service call." },
                { icon: "🛠️", title: "You Become the IT Department", desc: "Controller won't configure. Game won't launch. Settings got corrupted. Now it's your problem to figure out while a customer waits." },
                { icon: "💸", title: "One-Time Transaction, Lifetime Headache", desc: "Other builders move on to the next sale. The relationship ends at delivery. You're left with complex hardware and no support net." },
              ].map((p) => (
                <div key={p.title} style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "20px", background: "#161616", border: "1px solid #242424", borderLeft: "3px solid #ff4c1f" }}>
                  <div style={{ fontSize: "1.4rem", flexShrink: 0, marginTop: "2px" }}>{p.icon}</div>
                  <div>
                    <h4 style={{ fontFamily: "'Barlow Condensed', 'Inter', sans-serif", fontSize: "1.05rem", fontWeight: 700, letterSpacing: "1px", color: "#ffffff", marginBottom: "6px", textTransform: "uppercase" }}>{p.title}</h4>
                    <p style={{ color: "#888880", fontSize: "0.88rem", lineHeight: 1.6 }}>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="b2b-quote-block" style={{ background: "linear-gradient(135deg, rgba(255,76,31,0.08), rgba(232,184,75,0.05))", border: "1px solid rgba(255,76,31,0.2)", padding: "48px", position: "relative" }}>
              <div style={{ fontFamily: "'Bebas Neue', 'Inter', sans-serif", fontSize: "10rem", color: "rgba(232,184,75,0.08)", position: "absolute", top: "-20px", left: "20px", lineHeight: 1, userSelect: "none" }}>"</div>
              <p style={{ fontSize: "1.3rem", fontWeight: 300, lineHeight: 1.7, color: "#f0ede6", position: "relative" }}>
                A barbershop owner shouldn't have to think about their arcade cabinet. It should just <strong style={{ color: "#e8b84b", fontWeight: 600 }}>work</strong> — every single day, for every single customer — without a single call to a technician.
                <br /><br />
                That's not what other builders offer. <strong style={{ color: "#e8b84b", fontWeight: 600 }}>That's exactly what we built.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE G&G DIFFERENCE */}
      <section className="b2b-section" style={{ background: "#0a0a0a" }} id="how-it-works">
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div className="b2b-section-label">The G&G Difference</div>
          <h2 className="b2b-section-title">You're Not Buying a Box.<br />You're Joining a Network.</h2>
          <p style={{ color: "#888880", fontSize: "1.05rem", maxWidth: "560px", lineHeight: 1.7, fontWeight: 300, marginBottom: "48px" }}>
            Every G&G cabinet is a managed system — connected, monitored, and supported from the moment it's installed.
          </p>
          <div className="b2b-3col">
            {[
              { num: "01", title: "AI Self-Repair", desc: "Arcade Assistant detects configuration issues and resolves them automatically — before you or your customers ever notice something was wrong.", featured: true },
              { num: "02", title: "Remote Updates", desc: "We push software updates, bug fixes, and new features directly to your cabinet over the network. Your system always has the latest build.", featured: false },
              { num: "03", title: "Network Connected", desc: "Your cabinet is part of the G&G managed network from day one. We can see it, monitor it, and support it remotely.", featured: false },
              { num: "04", title: "Voice Launched", desc: "Customers launch games by voice. No menus to navigate, no buttons to press incorrectly. Arcade Assistant guides the experience from start to finish.", featured: false },
              { num: "05", title: "Auto-Configuring Controls", desc: "Controllers configure themselves. LED effects trigger automatically. The system manages itself so your staff never has to touch a settings menu.", featured: false },
              { num: "06", title: "Built for Business", desc: "Premium MDF construction, 32GB RAM, 4TB SSD, 1-year full warranty. Built to run all day, every day — in commercial environments, not just game rooms.", featured: true },
            ].map((card) => (
              <div key={card.num} className={`b2b-diff-card${card.featured ? " featured" : ""}`}>
                <div className="b2b-diff-num">{card.num}</div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI */}
      <section className="b2b-section" style={{ background: "#111111" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div className="b2b-section-label">What It Does for Your Business</div>
          <h2 className="b2b-section-title">An Amenity That Earns Its Space.</h2>
          <p style={{ color: "#888880", fontSize: "1.05rem", maxWidth: "560px", lineHeight: 1.7, fontWeight: 300, marginBottom: "48px" }}>
            The ROI isn't just in games — it's in dwell time, differentiation, and repeat visits.
          </p>
          <div className="b2b-2col" style={{ alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                { icon: "⏱️", title: "Customers Stay Longer", desc: "An engaged customer in the chair longer means more services, more upsells, and a more relaxed visit. The cabinet gives them a reason to arrive early and stay late." },
                { icon: "🗣️", title: '"That Shop With the Arcade"', desc: "Word of mouth is the most powerful marketing a local business has. A custom arcade cabinet becomes a story people tell — and a reason to come back." },
                { icon: "📍", title: "Differentiate From Every Competitor", desc: "In a saturated market, memorable experiences win. No other shop in your area is offering this. That gap is your advantage." },
                { icon: "👶", title: "Solve the Kids Problem", desc: "Parents bring their kids in for haircuts. The cabinet keeps kids occupied and parents loyal. A small thing that makes a big difference in the family demographic." },
              ].map((card) => (
                <div key={card.title} style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "20px", background: "#161616", border: "1px solid #242424" }}>
                  <div style={{ width: "40px", height: "40px", background: "rgba(232,184,75,0.1)", border: "1px solid rgba(232,184,75,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", flexShrink: 0 }}>{card.icon}</div>
                  <div>
                    <h4 style={{ fontFamily: "'Barlow Condensed', 'Inter', sans-serif", fontSize: "1rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#ffffff", marginBottom: "6px" }}>{card.title}</h4>
                    <p style={{ color: "#888880", fontSize: "0.88rem", lineHeight: 1.6 }}>{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="b2b-roi-sticky">
              <h3 style={{ fontFamily: "'Barlow Condensed', 'Inter', sans-serif", fontSize: "1.1rem", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: "#e8b84b", marginBottom: "20px" }}>The Business Case at a Glance</h3>
              {[
                { label: "Monthly maintenance cost", value: "$0" },
                { label: "Technician call-out fees", value: "$0" },
                { label: "Software update fees", value: "$0" },
                { label: "Staff training required", value: "None" },
                { label: "Warranty coverage", value: "1 Full Year" },
                { label: "Ongoing remote support", value: "Included", highlight: true },
              ].map((row) => (
                <div key={row.label} className={`b2b-roi-line${row.highlight ? " highlight" : ""}`}>
                  <span>{row.label}</span>
                  <span>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ZERO HEADACHE */}
      <section className="b2b-section" style={{ background: "#0a0a0a" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div className="b2b-section-label">Zero Headache Ownership</div>
          <h2 className="b2b-section-title">Set It. Forget It.<br />We've Got It.</h2>
          <p style={{ color: "#888880", fontSize: "1.05rem", maxWidth: "560px", lineHeight: 1.7, fontWeight: 300, marginBottom: "48px" }}>
            The system manages itself. Your job is to run your business — not troubleshoot hardware.
          </p>
          <div className="b2b-2col" style={{ alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              {[
                { title: "Arcade Assistant Handles the Day-to-Day", desc: "Game launching, controller configuration, LED effects, and high score tracking — all automated. No staff involvement required, ever." },
                { title: "We Know Before You Do", desc: "If something goes wrong, our system flags it remotely. In many cases we've already pushed a fix before you've noticed any disruption." },
                { title: "1-Year Full Warranty", desc: "Comprehensive coverage on all components and craftsmanship. Parts, labor, and remote support — included for the first year." },
                { title: "No Technical Knowledge Required", desc: "Your staff doesn't need to know anything about the cabinet. If a customer has a question, Arcade Assistant answers it. If something needs fixing, we fix it." },
              ].map((f) => (
                <div key={f.title} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <div className="b2b-zero-dot" />
                  <div>
                    <h4 style={{ fontFamily: "'Barlow Condensed', 'Inter', sans-serif", fontSize: "1.05rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#ffffff", marginBottom: "6px" }}>{f.title}</h4>
                    <p style={{ color: "#888880", fontSize: "0.9rem", lineHeight: 1.7 }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="b2b-dewey-card">
              <div className="b2b-dewey-badge">Meet Arcade Assistant</div>
              <h3 style={{ fontFamily: "'Bebas Neue', 'Inter', sans-serif", fontSize: "2rem", letterSpacing: "2px", color: "#ffffff", marginBottom: "16px" }}>Your Cabinet's Built-In AI</h3>
              <p style={{ color: "#888880", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "24px" }}>
                Arcade Assistant is the AI living inside every G&G cabinet. Think of it as the most knowledgeable, always-available employee your shop has — dedicated entirely to the arcade experience.
              </p>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  "Guides customers through the game library",
                  "Answers questions about games and controls",
                  "Launches games by voice command",
                  "Monitors system health in real time",
                  "Flags and resolves configuration issues automatically",
                  "Never calls in sick. Never has a bad day.",
                ].map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "10px", color: "#f0ede6", fontSize: "0.9rem" }}>
                    <span style={{ color: "#e8b84b", fontWeight: 700, flexShrink: 0 }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* DETAILS */}
      <section className="b2b-section" style={{ background: "#111111" }} id="details">
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div className="b2b-section-label">The Details</div>
          <h2 className="b2b-section-title">Everything You Need to Know<br />Before We Talk.</h2>
          <div className="b2b-details-grid">
            {/* Timeline */}
            <div style={{ background: "#161616", border: "1px solid #242424", padding: "32px 24px" }}>
              <h3 style={{ fontFamily: "'Barlow Condensed', 'Inter', sans-serif", fontSize: "1.1rem", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: "#e8b84b", marginBottom: "24px" }}>Build & Delivery Timeline</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {[
                  { num: "1", title: "Consultation", sub: "Week 1 — Space, style, and preferences" },
                  { num: "2", title: "Design & Artwork Approval", sub: "Week 1–2 — Custom graphics, branding, colors" },
                  { num: "3", title: "Build & QA", sub: "Week 2–5 — Handcrafted, tested, network configured" },
                  { num: "4", title: "White-Glove Delivery & Setup", sub: "Week 6 — Installed, connected, ready to play" },
                ].map((step) => (
                  <div key={step.num} className="b2b-timeline-step">
                    <div className="b2b-step-num">{step.num}</div>
                    <div>
                      <h5 style={{ color: "#ffffff", fontSize: "0.9rem", fontWeight: 600, marginBottom: "2px" }}>{step.title}</h5>
                      <span style={{ color: "#888880", fontSize: "0.8rem" }}>{step.sub}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Custom Artwork */}
            <div style={{ background: "#161616", border: "1px solid #242424", padding: "32px 24px" }}>
              <h3 style={{ fontFamily: "'Barlow Condensed', 'Inter', sans-serif", fontSize: "1.1rem", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: "#e8b84b", marginBottom: "24px" }}>Custom Artwork & Brand Alignment</h3>
              <p style={{ color: "#888880", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "16px" }}>
                Your cabinet should feel like it belongs in your shop — not like something shipped out of a warehouse. Every build includes custom vinyl artwork designed around your brand, aesthetic, and preferences.
              </p>
              <p style={{ color: "#888880", fontSize: "0.9rem", lineHeight: 1.7 }}>
                Want your shop's logo on the marquee? A custom color scheme that matches your interior? A theme your clientele will immediately recognize? We make it happen — at no additional cost.
              </p>
            </div>

            {/* Commercial FAQ */}
            <div style={{ background: "#161616", border: "1px solid #242424", padding: "32px 24px" }}>
              <h3 style={{ fontFamily: "'Barlow Condensed', 'Inter', sans-serif", fontSize: "1.1rem", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: "#e8b84b", marginBottom: "24px" }}>Commercial FAQ</h3>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {[
                  { q: "What are the power requirements?", a: "Standard 110V outlet. No special wiring or electrical work needed." },
                  { q: "How much space does it require?", a: "2-player cabinets fit in roughly 2ft × 4ft of floor space. We measure and confirm during consultation." },
                  { q: "How loud is it in a shop environment?", a: "Volume is fully adjustable. We set it appropriately for shop environments during setup." },
                  { q: "What happens if internet goes down?", a: "The cabinet runs locally — internet is used for remote monitoring and updates, not gameplay. It works without a connection." },
                  { q: "Is there any ongoing subscription cost?", a: "No. Remote support and monitoring are included for the first year at no additional cost." },
                ].map((faq) => (
                  <div key={faq.q} style={{ padding: "16px 0", borderBottom: "1px solid #242424" }}>
                    <h5 style={{ color: "#ffffff", fontSize: "0.88rem", fontWeight: 600, marginBottom: "6px" }}>{faq.q}</h5>
                    <p style={{ color: "#888880", fontSize: "0.82rem", lineHeight: 1.6 }}>{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* What's Included */}
            <div style={{ background: "#161616", border: "1px solid #242424", padding: "32px 24px" }}>
              <h3 style={{ fontFamily: "'Barlow Condensed', 'Inter', sans-serif", fontSize: "1.1rem", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: "#e8b84b", marginBottom: "24px" }}>What's Included</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  "Premium hardware — 32GB RAM, 4TB SSD",
                  "Custom branded artwork included",
                  "LED buttons, trackball, light guns",
                  "Arcade Assistant AI — included",
                  "Network setup and remote support",
                  "1-year full warranty",
                  "White-glove delivery and installation",
                  "4-player configurations available",
                ].map((item) => (
                  <span key={item} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.9rem", color: "#f0ede6" }}>
                    <span style={{ color: "#e8b84b", fontWeight: 700 }}>✓</span>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS PLACEHOLDER */}
      <section className="b2b-section" style={{ background: "#0a0a0a" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div className="b2b-section-label">What Our Commercial Clients Say</div>
          <h2 className="b2b-section-title">Real Shops. Real Results.</h2>
          <div style={{ border: "2px dashed rgba(232,184,75,0.2)", background: "rgba(232,184,75,0.02)", padding: "48px 24px", textAlign: "center", marginTop: "48px" }}>
            <h3 style={{ fontFamily: "'Bebas Neue', 'Inter', sans-serif", fontSize: "1.6rem", letterSpacing: "2px", color: "rgba(232,184,75,0.3)", marginBottom: "12px" }}>⟶ TESTIMONIALS COMING SOON ⟵</h3>
            <p style={{ color: "#888880", fontSize: "0.9rem" }}>This section is reserved for commercial client testimonials and installation stories.</p>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="b2b-section" style={{ background: "#111111" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div className="b2b-cta-grid">
            <h2 className="b2b-cta-h2">Let's Talk About<br /><span>Your Location.</span></h2>
            <p style={{ color: "#888880", fontSize: "1.05rem", maxWidth: "500px", margin: "0 auto 32px" }}>
              No hard sell. No pressure. Just a conversation about your space, your customers, and whether a G&G cabinet makes sense for your business.
            </p>
            <a href="#contact" className="b2b-btn-primary">Start the Conversation</a>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="b2b-section" style={{ background: "#0a0a0a" }} id="contact">
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div className="b2b-section-label">Get in Touch</div>
          <h2 className="b2b-section-title">Tell Us About<br />Your Business.</h2>

          {submitted ? (
            <div style={{ background: "linear-gradient(135deg, rgba(232,184,75,0.1), rgba(232,184,75,0.03))", border: "1px solid rgba(232,184,75,0.3)", padding: "48px 24px", textAlign: "center", marginTop: "48px" }}>
              <div style={{ fontSize: "3rem", marginBottom: "16px" }}>✓</div>
              <h3 style={{ fontFamily: "'Bebas Neue', 'Inter', sans-serif", fontSize: "2rem", letterSpacing: "2px", color: "#e8b84b", marginBottom: "12px" }}>Inquiry Received</h3>
              <p style={{ color: "#888880", fontSize: "1rem" }}>We'll be in touch within 48 hours. We look forward to talking about your space.</p>
            </div>
          ) : (
            <div className="b2b-2col-form" style={{ alignItems: "start", marginTop: "48px" }}>
              <div>
                <h3 style={{ fontFamily: "'Bebas Neue', 'Inter', sans-serif", fontSize: "1.6rem", letterSpacing: "2px", color: "#ffffff", marginBottom: "16px" }}>We respond within 48 hours.</h3>
                <p style={{ color: "#888880", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "32px" }}>
                  Whether you're ready to move forward or just exploring the idea, we're happy to answer questions and talk through what makes sense for your specific location.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {[
                    { icon: "📧", text: "greg@arcadessistant.com" },
                    { icon: "📞", text: "(434) 278-6393" },
                    { icon: "📍", text: "Serving Roanoke, Danville & surrounding areas" },
                  ].map((item) => (
                    <div key={item.text} style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                      <span style={{ fontSize: "1.1rem" }}>{item.icon}</span>
                      <span style={{ color: "#f0ede6", fontSize: "0.9rem" }}>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} style={{ background: "#161616", border: "1px solid #242424", padding: "32px 24px" }}>
                <div className="b2b-form-2col">
                  <div style={{ marginBottom: "20px" }}>
                    <label className="b2b-form-label">Your Name *</label>
                    <input name="name" value={formData.name} onChange={handleChange} className="b2b-form-input" type="text" placeholder="First Last" required />
                  </div>
                  <div style={{ marginBottom: "20px" }}>
                    <label className="b2b-form-label">Business Name *</label>
                    <input name="businessName" value={formData.businessName} onChange={handleChange} className="b2b-form-input" type="text" placeholder="Shop Name" required />
                  </div>
                </div>
                <div className="b2b-form-2col">
                  <div style={{ marginBottom: "20px" }}>
                    <label className="b2b-form-label">Business Type *</label>
                    <select name="businessType" value={formData.businessType} onChange={handleChange} className="b2b-form-input">
                      <option value="">Select type...</option>
                      <option>Barbershop</option>
                      <option>Hair Salon</option>
                      <option>Restaurant / Bar</option>
                      <option>Waiting Room</option>
                      <option>Hotel / Resort</option>
                      <option>Office / Break Room</option>
                      <option>Event Rental</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div style={{ marginBottom: "20px" }}>
                    <label className="b2b-form-label">City / Location *</label>
                    <input name="city" value={formData.city} onChange={handleChange} className="b2b-form-input" type="text" placeholder="City, State" />
                  </div>
                </div>
                <div className="b2b-form-2col">
                  <div style={{ marginBottom: "20px" }}>
                    <label className="b2b-form-label">Email *</label>
                    <input name="email" value={formData.email} onChange={handleChange} className="b2b-form-input" type="email" placeholder="you@yourbusiness.com" required />
                  </div>
                  <div style={{ marginBottom: "20px" }}>
                    <label className="b2b-form-label">Phone</label>
                    <input name="phone" value={formData.phone} onChange={handleChange} className="b2b-form-input" type="tel" placeholder="(000) 000-0000" />
                  </div>
                </div>
                <div style={{ marginBottom: "20px" }}>
                  <label className="b2b-form-label">Timeline</label>
                  <select name="timeline" value={formData.timeline} onChange={handleChange} className="b2b-form-input">
                    <option value="">When are you thinking...</option>
                    <option>Ready now</option>
                    <option>1–3 months</option>
                    <option>3–6 months</option>
                    <option>Just exploring</option>
                  </select>
                </div>
                <div style={{ marginBottom: "20px" }}>
                  <label className="b2b-form-label">How did you hear about us?</label>
                  <select name="referral" value={formData.referral} onChange={handleChange} className="b2b-form-input">
                    <option value="">Select...</option>
                    <option>Word of mouth</option>
                    <option>Google Search</option>
                    <option>Social Media</option>
                    <option>Saw a cabinet somewhere</option>
                    <option>Other</option>
                  </select>
                </div>
                <div style={{ marginBottom: "20px" }}>
                  <label className="b2b-form-label">Anything else we should know?</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} className="b2b-form-input" style={{ resize: "vertical", minHeight: "100px" }} placeholder="Tell us about your space, your customers, or any questions you have..." />
                </div>
                <button type="submit" className="b2b-btn-primary" style={{ width: "100%", padding: "18px", fontSize: "1rem", letterSpacing: "3px" }} disabled={notifyOwner.isPending}>
                  {notifyOwner.isPending ? "Sending..." : "Send My Inquiry →"}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER NOTE */}
      <div className="b2b-footer">
        <div style={{ fontFamily: "'Bebas Neue', 'Inter', sans-serif", fontSize: "1.2rem", letterSpacing: "3px", color: "#ffffff" }}>
          <span style={{ color: "#e8b84b" }}>G&G</span> ARCADE
        </div>
        <p style={{ color: "#888880", fontSize: "0.8rem" }}>© 2026 G&G Arcade LLC. All rights reserved.</p>
        <div style={{ display: "flex", gap: "24px" }}>
          <Link href="/" style={{ color: "#888880", textDecoration: "none", fontSize: "0.8rem" }}>Home</Link>
          <Link href="/gallery" style={{ color: "#888880", textDecoration: "none", fontSize: "0.8rem" }}>Gallery</Link>
          <Link href="/contact" style={{ color: "#888880", textDecoration: "none", fontSize: "0.8rem" }}>Contact</Link>
        </div>
      </div>
    </div>
  );
}
