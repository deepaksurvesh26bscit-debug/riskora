export function RiskGauge({ scoreResult }) {
  const { overallScore, grade, categoryStats, counts } = scoreResult;
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (overallScore / 100) * circumference;

  return (
    <section className="card card-pad score-panel" aria-label="Home Risk Score Summary" aria-live="polite">
      <div className="gauge-wrap">
        <svg className="gauge-svg" viewBox="0 0 128 128" role="img" aria-label={`Overall safety score ${overallScore} out of 100`}>
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="10"
          />
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke={grade.colorToken}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 64 64)"
            style={{ transition: 'stroke-dashoffset 400ms cubic-bezier(0.2, 0.8, 0.2, 1), stroke 250ms ease' }}
          />
          <text x="64" y="62" textAnchor="middle" dominantBaseline="central" className="gauge-score">
            {overallScore}
          </text>
          <text x="64" y="85" textAnchor="middle" className="gauge-label">
            Safety Index
          </text>
        </svg>

        <div style={{ flex: 1, minWidth: '170px', display: 'grid', gap: '0.45rem' }}>
          <div>
            <span
              className="grade-pill"
              style={{ background: grade.bgToken, color: grade.colorToken }}
            >
              {grade.label} · {grade.badge}
            </span>
          </div>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            {grade.summary}
          </p>
        </div>
      </div>

      <div className="kpi-strip">
        <div className="kpi-box">
          <div className="kpi-val" style={{ color: 'var(--risk-low)' }}>{counts.safe}</div>
          <div className="kpi-lbl">Safe</div>
        </div>
        <div className="kpi-box">
          <div className="kpi-val" style={{ color: 'var(--risk-moderate)' }}>{counts.attention}</div>
          <div className="kpi-lbl">Attention</div>
        </div>
        <div className="kpi-box">
          <div className="kpi-val" style={{ color: 'var(--risk-critical)' }}>{counts.risk}</div>
          <div className="kpi-lbl">High Risk</div>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '0.65rem' }}>
        <h3 style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>
          Zone Breakdown
        </h3>
        <div className="cat-bars">
          {categoryStats.map((cat) => {
            const barColor =
              cat.score >= 85
                ? 'var(--risk-low)'
                : cat.score >= 65
                ? 'var(--risk-moderate)'
                : 'var(--risk-critical)';
            return (
              <div key={cat.id} className="cat-bar-row">
                <div className="cat-bar-head">
                  <span>{cat.name}</span>
                  <span className="mono" style={{ fontSize: '0.8rem' }}>{cat.score}%</span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${cat.score}%`, backgroundColor: barColor }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
