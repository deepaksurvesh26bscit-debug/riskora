import { calculateAssessmentScore } from '../utils/scoring';

export function ChecklistHistory({
  assessments,
  activeId,
  snapshots,
  onSelectAssessment,
  onSaveSnapshot,
  onDuplicateAssessment,
  onDeleteAssessment,
}) {
  const activeAssessment = assessments.find((a) => a.id === activeId) || assessments[0];

  return (
    <div className="dashboard-grid">
      <section className="card card-pad" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <h2 className="dash-section-title">Checklist History &amp; Saved Properties</h2>
          <p className="dash-section-sub">
            Switch between saved property assessments or record a timestamped score snapshot.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary no-print"
          onClick={onSaveSnapshot}
        >
          Save Snapshot for {activeAssessment.name}
        </button>
      </section>

      <section className="card card-pad" aria-label="Saved Property Assessments">
        <h3 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '0.85rem' }}>
          Saved Properties ({assessments.length})
        </h3>
        <div className="dash-list">
          {assessments.map((prop) => {
            const result = calculateAssessmentScore(prop);
            const isActive = prop.id === activeId;
            return (
              <div
                key={prop.id}
                className="dash-list-row"
                style={isActive ? { borderColor: 'var(--brand-primary)', background: 'var(--bg-surface)' } : undefined}
              >
                <div style={{ display: 'grid', gap: '0.25rem', flex: 1 }}>
                  <div className="item-title-row">
                    <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{prop.name}</span>
                    {isActive && <span className="badge badge-hazard">Active</span>}
                    <span
                      className="badge"
                      style={{ background: result.grade.bgToken, color: result.grade.colorToken }}
                    >
                      {result.overallScore}/100 · {result.grade.label}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Built {prop.yearBuilt} · {prop.sqft.toLocaleString()} sq ft · {result.counts.safe} safe,{' '}
                    {result.counts.risk + result.counts.attention} open · Updated{' '}
                    {new Date(prop.updatedAt).toLocaleString()}
                  </span>
                </div>

                <div className="no-print" style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  {!isActive && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ padding: '0.38rem 0.75rem', fontSize: '0.8rem' }}
                      onClick={() => onSelectAssessment(prop.id)}
                    >
                      Load
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn"
                    style={{ padding: '0.38rem 0.75rem', fontSize: '0.8rem' }}
                    onClick={() => onDuplicateAssessment(prop.id)}
                  >
                    Duplicate
                  </button>
                  {assessments.length > 1 && (
                    <button
                      type="button"
                      className="btn"
                      style={{ padding: '0.38rem 0.75rem', fontSize: '0.8rem', color: 'var(--risk-critical-text)' }}
                      onClick={() => onDeleteAssessment(prop.id)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="card card-pad" aria-label="Inspection Snapshot Timeline">
        <h3 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '0.85rem' }}>
          Inspection Snapshot Timeline ({snapshots.length})
        </h3>
        {snapshots.length === 0 ? (
          <div className="dash-empty">
            No snapshots saved yet. Click “Save Snapshot” above to log your current score over time.
          </div>
        ) : (
          <div className="dash-list">
            {snapshots.map((snap) => (
              <div key={snap.id} className="dash-list-row">
                <div style={{ display: 'grid', gap: '0.2rem' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{snap.propertyName}</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {new Date(snap.createdAt).toLocaleString()} · {snap.safeCount} safe · {snap.openCount} open
                  </span>
                </div>
                <span
                  className="mono"
                  style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--brand-primary)' }}
                >
                  {snap.score} / 100
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
