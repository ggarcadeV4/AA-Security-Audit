import { Link } from "wouter";

export default function NotFound() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "#f0ede6",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Barlow', 'Inter', sans-serif",
      position: "relative",
      overflow: "hidden",
      padding: "20px",
      textAlign: "center",
    }}>
      <style>{`
        .nf-scanlines {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0,0,0,0.15) 2px,
            rgba(0,0,0,0.15) 4px
          );
          pointer-events: none;
          z-index: 1;
        }
        .nf-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(57,255,20,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(57,255,20,0.03) 1px, transparent 1px);
          background-size: 50px 50px;
          pointer-events: none;
          z-index: 0;
        }
        .nf-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 600px;
          height: 400px;
          background: radial-gradient(ellipse, rgba(57,255,20,0.06) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }
        .nf-404 {
          font-family: 'Bebas Neue', 'Inter', sans-serif;
          font-size: clamp(8rem, 25vw, 18rem);
          line-height: 1;
          letter-spacing: 8px;
          color: #39ff14;
          position: relative;
          z-index: 2;
          text-shadow:
            0 0 20px rgba(57,255,20,0.6),
            0 0 60px rgba(57,255,20,0.3),
            0 0 100px rgba(57,255,20,0.1);
          animation: nf-glitch 3s infinite;
        }
        @keyframes nf-glitch {
          0%, 90%, 100% { transform: translate(0); clip-path: none; }
          91% { transform: translate(-3px, 1px); clip-path: polygon(0 20%, 100% 20%, 100% 40%, 0 40%); color: #ff4c1f; }
          92% { transform: translate(3px, -1px); clip-path: polygon(0 60%, 100% 60%, 100% 80%, 0 80%); color: #39ff14; }
          93% { transform: translate(-1px, 2px); clip-path: none; color: #39ff14; }
          94% { transform: translate(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .nf-404 { animation: none; }
        }
        .nf-content {
          position: relative;
          z-index: 2;
          max-width: 560px;
          width: 100%;
        }
        .nf-eyebrow {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: #39ff14;
          border: 1px solid rgba(57,255,20,0.3);
          display: inline-block;
          padding: 6px 16px;
          margin-bottom: 12px;
          background: rgba(57,255,20,0.05);
        }
        .nf-title {
          font-family: 'Bebas Neue', 'Inter', sans-serif;
          font-size: clamp(1.8rem, 5vw, 3rem);
          letter-spacing: 3px;
          color: #ffffff;
          margin-bottom: 16px;
        }
        .nf-desc {
          color: #888880;
          font-size: 1rem;
          line-height: 1.7;
          font-weight: 300;
          margin-bottom: 40px;
        }
        .nf-links {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          justify-content: center;
        }
        .nf-btn-primary {
          display: inline-block;
          background: #39ff14;
          color: #0a0a0a;
          font-size: 0.9rem;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          padding: 14px 32px;
          text-decoration: none;
          transition: all 0.2s;
          box-shadow: 0 0 20px rgba(57,255,20,0.3);
        }
        .nf-btn-primary:hover {
          background: #50ff2a;
          box-shadow: 0 0 30px rgba(57,255,20,0.5);
          transform: translateY(-2px);
        }
        .nf-btn-secondary {
          display: inline-block;
          border: 1px solid #242424;
          color: #f0ede6;
          font-size: 0.9rem;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          padding: 14px 32px;
          text-decoration: none;
          transition: all 0.2s;
          background: transparent;
        }
        .nf-btn-secondary:hover { border-color: #39ff14; color: #39ff14; }
        .nf-nav-links {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          justify-content: center;
          margin-top: 48px;
          padding-top: 32px;
          border-top: 1px solid #1a1a1a;
        }
        .nf-nav-link {
          color: #888880;
          text-decoration: none;
          font-size: 0.85rem;
          letter-spacing: 1px;
          transition: color 0.2s;
        }
        .nf-nav-link:hover { color: #39ff14; }
      `}</style>

      <div className="nf-grid" />
      <div className="nf-glow" />
      <div className="nf-scanlines" />

      <div className="nf-content">
        <div className="nf-404">404</div>
        <div className="nf-eyebrow">Signal Lost</div>
        <h1 className="nf-title">Page Not Found</h1>
        <p className="nf-desc">
          The page you're looking for has gone offline — or maybe it never existed.
          Either way, let's get you back in the game.
        </p>
        <div className="nf-links">
          <Link href="/" className="nf-btn-primary">Back to Home Base</Link>
          <Link href="/emulation-guides" className="nf-btn-secondary">Emulation Guides</Link>
        </div>
        <div className="nf-nav-links">
          <Link href="/build-cabinet" className="nf-nav-link">Build a Cabinet</Link>
          <Link href="/gallery" className="nf-nav-link">Gallery</Link>
          <Link href="/blog" className="nf-nav-link">Blog</Link>
          <Link href="/for-business" className="nf-nav-link">For Business</Link>
          <Link href="/contact" className="nf-nav-link">Contact</Link>
        </div>
      </div>
    </div>
  );
}
