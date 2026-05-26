// Financing page — preserved from original Manus build
// Full component lives in gg-arcade-website (2)/client/src/pages/Financing.tsx
// Will be migrated here with updated styling in next session

export default function Financing() {
  return (
    <div style={{ paddingTop: '72px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="container-narrow" style={{ textAlign: 'center', padding: '5rem 1.5rem' }}>
        <span className="pixel-label" style={{ display: 'block', marginBottom: '1rem' }}>Coach Financing</span>
        <h1 style={{ marginBottom: '1rem' }}>Financing <span style={{ color: 'var(--green)' }}>Page</span></h1>
        <p style={{ marginBottom: '2rem' }}>Full financing page coming in next session — migrating from original codebase.</p>
        <a
          href="https://www.coachfinancing.com/gg-arcade/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-lg"
        >
          Check Your Rate Now
        </a>
      </div>
    </div>
  )
}
