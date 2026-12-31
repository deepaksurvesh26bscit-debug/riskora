import { useState } from 'react';
import { ASSESSMENT_ITEMS, ITEM_STATUSES } from '../data/assessmentData';
import { CategoryIcon } from './Icons';

const FIRE_PILLARS = [
  { id: 'all', label: 'All Fire Checks', summary: 'Complete fire protection overview' },
  { id: 'detectors', label: 'Smoke Detectors', summary: 'Early warning & interconnected alarms' },
  { id: 'extinguishers', label: 'Fire Extinguishers', summary: 'ABC suppression & kitchen readiness' },
  { id: 'escape', label: 'Escape Routes', summary: 'Unobstructed exits, ladders & drills' },
  { id: 'hazards', label: 'Fire Hazards', summary: 'Electrical panel, dryer vent & heat sources' },
];

export function FireSafetyAssessment({
  assessment,
  fireScore,
  onUpdateItem,
}) {
  const [activePillar, setActivePillar] = useState('all');

  const fireItems = ASSESSMENT_ITEMS.filter((item) => item.categoryId === 'fire');
  const visibleItems =
    activePillar === 'all'
      ? fireItems
      : fireItems.filter((item) => item.firePillar === activePillar);

  const household = assessment.household || { floors: 1, children: 0, elderly: 0, pets: 0 };

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {/* Fire Safety Header */}
      <section className="card card-pad" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="zone-icon" style={{ color: '#ef4444', width: '42px', height: '42px' }}>
            <CategoryIcon id="fire" size={22} />
          </span>
          <div>
            <h2 className="dash-section-title">Fire Safety Assessment</h2>
            <p className="dash-section-sub">
              Evaluate smoke detectors, fire extinguishers, escape routes, and common fire hazards.
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span className="mono" style={{ fontSize: '1.25rem', fontWeight: 700, color: fireScore >= 85 ? 'var(--risk-low)' : fireScore >= 65 ? 'var(--risk-moderate)' : 'var(--risk-critical)' }}>
            {fireScore}%
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Fire Readiness</span>
        </div>
      </section>

      {/* Household Fire Escape Callout */}
      {(household.floors >= 2 || household.children > 0 || household.elderly > 0) && (
        <div className="item-remediation" role="note">
          <strong style={{ color: 'var(--text-primary)' }}>Household Fire Escape Considerations</strong>
          <span>
            {household.floors >= 2 ? `${household.floors}-story layout requires upstairs escape ladders. ` : ''}
            {household.children > 0 ? 'Assign an adult to assist children during fire drills. ' : ''}
            {household.elderly > 0 ? 'Ensure ground-floor or accessible primary egress for elderly residents.' : ''}
          </span>
        </div>
      )}

      {/* 4-Pillar Filter Cards */}
      <div className="category-pills no-print" role="group" aria-label="Filter fire safety pillars">
        {FIRE_PILLARS.map((pillar) => {
          const count =
            pillar.id === 'all'
              ? fireItems.length
              : fireItems.filter((i) => i.firePillar === pillar.id).length;

          return (
            <button
              key={pillar.id}
              type="button"
              className="category-pill"
              aria-pressed={activePillar === pillar.id}
              onClick={() => setActivePillar(pillar.id)}
              title={pillar.summary}
            >
              <span>{pillar.label}</span>
              <span className="pill-score">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Fire Safety Checklist Cards */}
      <div className="items-stack">
        {visibleItems.map((item) => {
          const resp = assessment.responses[item.id] || { status: 'safe', note: '', mitigated: false };
          const showGuidance = resp.status === 'risk' || resp.status === 'attention';

          return (
            <article
              key={item.id}
              className="item-card"
              data-status={resp.mitigated && showGuidance ? 'safe' : resp.status}
            >
              <div className="item-header">
                <div style={{ display: 'grid', gap: '0.3rem', flex: 1 }}>
                  <div className="item-title-row">
                    <h3 className="item-title">{item.title}</h3>
                    <span className={`badge badge-${item.severity}`}>{item.severity}</span>
                    {resp.mitigated && showGuidance && (
                      <span className="badge" style={{ background: 'var(--risk-low-bg)', color: 'var(--risk-low-text)' }}>
                        Mitigated
                      </span>
                    )}
                  </div>
                  <p className="item-desc">{item.description}</p>
                </div>
              </div>

              <div className="status-segmented no-print" role="group" aria-label={`Status for ${item.title}`}>
                {ITEM_STATUSES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    className="status-btn"
                    data-variant={st.id}
                    data-active={resp.status === st.id}
                    aria-pressed={resp.status === st.id}
                    onClick={() =>
                      onUpdateItem(item.id, {
                        status: st.id,
                        mitigated: st.id === 'safe' || st.id === 'na' ? false : resp.mitigated,
                      })
                    }
                  >
                    {st.label}
                  </button>
                ))}
              </div>

              {showGuidance && (
                <div className="item-remediation">
                  <div className="item-meta-row">
                    <strong style={{ color: 'var(--text-primary)' }}>Recommended Fix</strong>
                    <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      {item.effort} · Est. {item.estimatedCost}
                    </span>
                  </div>
                  <span>{item.remediation}</span>
                </div>
              )}

              <input
                type="text"
                className="note-input"
                placeholder="Add fire safety note (e.g., detector expiry, extinguisher location)..."
                aria-label={`Fire safety note for ${item.title}`}
                value={resp.note || ''}
                onChange={(e) => onUpdateItem(item.id, { note: e.target.value })}
              />
            </article>
          );
        })}
      </div>
    </div>
  );
}
