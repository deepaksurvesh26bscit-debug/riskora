import { CATEGORIES, ASSESSMENT_ITEMS } from '../data/assessmentData';
import { CategoryIcon, MoonIcon, ShieldCheckIcon, SunIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

export function LandingPage({ onStartAssessment, theme, onToggleTheme }) {
  const itemCountsByCat = CATEGORIES.reduce((acc, cat) => {
    acc[cat.id] = ASSESSMENT_ITEMS.filter((i) => i.categoryId === cat.id).length;
    return acc;
  }, {});

  return (
    <div className="app-shell">
      <a href="#overview" className="skip-link">
        Skip to overview
      </a>
      <header className="topbar">
        <div className="topbar-inner">
          <a href="#overview" className="brand-lockup" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="brand-mark">
              <ShieldCheckIcon size={21} />
            </div>
            <div>
              <div className="brand-title">Riskora</div>
              <div className="brand-subtitle">Home Risk Assessment</div>
            </div>
          </a>

          <nav className="landing-nav" aria-label="Primary navigation">
            <a href="#overview" className="nav-link">Overview</a>
            <a href="#zones" className="nav-link">Coverage Zones</a>
            <a href="#how-it-works" className="nav-link">How It Works</a>
          </nav>

          <div className="topbar-actions">
            <button
              type="button"
              className="btn btn-icon"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <MoonIcon size={17} /> : <SunIcon size={17} />}
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={onStartAssessment}
            >
              Start Assessment
            </button>
          </div>
        </div>
      </header>

      <main className="landing-main">
        {/* Hero / Introduction */}
        <section id="overview" className="hero-section">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="hero-eyebrow">
                Residential Safety &amp; Risk Intelligence
              </span>
              <h1 className="hero-title">
                Know your home’s hidden risks before they become emergencies.
              </h1>
              <p className="hero-lead">
                Riskora is a structured home risk assessment platform built for homeowners,
                renters, and property inspectors. Evaluate 25 essential safeguards across five
                critical zones, calibrate for regional climate hazards, and generate a prioritized
                mitigation roadmap in minutes.
              </p>

              <div className="hero-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  onClick={onStartAssessment}
                >
                  Start Assessment
                  <span aria-hidden="true">→</span>
                </button>
                <a href="#zones" className="btn btn-lg" style={{ textDecoration: 'none' }}>
                  Explore Coverage Zones
                </a>
              </div>

              <div className="hero-stats" aria-label="Platform highlights">
                <div className="hero-stat">
                  <span className="hero-stat-val mono">5</span>
                  <span className="hero-stat-lbl">Safety Zones</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-val mono">25</span>
                  <span className="hero-stat-lbl">Inspection Checks</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-val mono">100%</span>
                  <span className="hero-stat-lbl">Local &amp; Private</span>
                </div>
              </div>
            </div>

            <div className="hero-preview card card-pad" aria-hidden="true">
              <div className="preview-header">
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Live Safety Index Preview
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>Maple Street Residence</div>
                </div>
                <span className="grade-pill" style={{ background: 'var(--risk-moderate-bg)', color: 'var(--risk-moderate-text)' }}>
                  78 · Moderate Risk
                </span>
              </div>

              <div className="cat-bars" style={{ marginTop: '0.5rem' }}>
                {[
                  { name: 'Fire & Electrical', pct: 72, color: 'var(--risk-moderate)' },
                  { name: 'Water & Plumbing', pct: 68, color: 'var(--risk-moderate)' },
                  { name: 'Structural & Exterior', pct: 91, color: 'var(--risk-low)' },
                  { name: 'Security & Egress', pct: 88, color: 'var(--risk-low)' },
                  { name: 'Environmental & Prep', pct: 64, color: 'var(--risk-critical)' },
                ].map((row) => (
                  <div key={row.name} className="cat-bar-row">
                    <div className="cat-bar-head">
                      <span>{row.name}</span>
                      <span className="mono" style={{ fontSize: '0.8rem' }}>{row.pct}%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${row.pct}%`, backgroundColor: row.color }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="preview-alert">
                <strong>Top Priority:</strong> Replace foil dryer exhaust ducting &amp; add sump pump battery backup.
              </div>
            </div>
          </div>
        </section>

        {/* 5 Coverage Zones */}
        <section id="zones" className="landing-section">
          <div className="section-heading">
            <h2 className="section-title">Comprehensive 5-Zone Home Coverage</h2>
            <p className="section-subtitle">
              Every inspection item is weighted by life-safety severity and calibrated to your
              property type and local climate exposure.
            </p>
          </div>

          <div className="zones-grid">
            {CATEGORIES.map((cat) => (
              <article key={cat.id} className="card card-pad zone-card">
                <div className="zone-icon" style={{ color: cat.accent }}>
                  <CategoryIcon id={cat.id} size={22} />
                </div>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 600 }}>{cat.name}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', flex: 1 }}>
                  {cat.description}
                </p>
                <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  {itemCountsByCat[cat.id]} inspection checks
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="landing-section">
          <div className="section-heading">
            <h2 className="section-title">How Riskora Works</h2>
            <p className="section-subtitle">
              Go from a blank walkthrough to an actionable, printable safety report in three steps.
            </p>
          </div>

          <div className="steps-grid">
            <div className="card card-pad step-card">
              <span className="step-num mono">01</span>
              <h3 style={{ fontSize: '1.02rem', fontWeight: 600 }}>Profile Your Property</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                Select your property type, year built, and regional exposure factors such as flood,
                wildfire, seismic, wind, or freeze risk.
              </p>
            </div>

            <div className="card card-pad step-card">
              <span className="step-num mono">02</span>
              <h3 style={{ fontSize: '1.02rem', fontWeight: 600 }}>Inspect Zone by Zone</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                Mark each safeguard as Safe, Needs Attention, High Risk, or N/A while recording
                location notes and viewing instant fix guidance.
              </p>
            </div>

            <div className="card card-pad step-card">
              <span className="step-num mono">03</span>
              <h3 style={{ fontSize: '1.02rem', fontWeight: 600 }}>Execute Your Action Plan</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                Follow the prioritized mitigation roadmap, check off completed fixes to watch your
                Safety Index rise, and print a clean summary report.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="cta-banner card card-pad">
          <div style={{ display: 'grid', gap: '0.35rem' }}>
            <h2 style={{ fontSize: 'clamp(1.2rem, 2.4vw, 1.55rem)', fontWeight: 700 }}>
              Ready to evaluate your home?
            </h2>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              Start your interactive Riskora assessment now—all data stays private in your browser.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={onStartAssessment}
          >
            Start Assessment
            <span aria-hidden="true">→</span>
          </button>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="topbar-inner" style={{ justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            © {CURRENT_YEAR} Riskora · Home Risk Assessment
          </span>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Built with React &amp; Modern CSS
          </span>
        </div>
      </footer>
    </div>
  );
}
