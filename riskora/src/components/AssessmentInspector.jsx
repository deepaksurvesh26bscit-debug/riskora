import { useState } from 'react';
import { ASSESSMENT_ITEMS, ITEM_STATUSES, REGIONAL_HAZARDS } from '../data/assessmentData';
import { CategoryIcon } from './Icons';

export function AssessmentInspector({
  assessment,
  categoryStats,
  activeCategory,
  onSelectCategory,
  onUpdateItem,
}) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const hazardLabelMap = Object.fromEntries(REGIONAL_HAZARDS.map((h) => [h.id, h.short]));

  const filteredItems = ASSESSMENT_ITEMS.filter((item) => {
    if (activeCategory !== 'all' && item.categoryId !== activeCategory) return false;
    const resp = assessment.responses[item.id] || { status: 'safe' };
    if (statusFilter !== 'all' && resp.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const hay = `${item.title} ${item.description} ${item.remediation}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div className="category-pills no-print" role="group" aria-label="Filter by home zone">
        <button
          type="button"
          className="category-pill"
          aria-pressed={activeCategory === 'all'}
          onClick={() => onSelectCategory('all')}
        >
          <span>All Zones</span>
          <span className="pill-score">{ASSESSMENT_ITEMS.length}</span>
        </button>
        {categoryStats.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className="category-pill"
            aria-pressed={activeCategory === cat.id}
            onClick={() => onSelectCategory(cat.id)}
          >
            <CategoryIcon id={cat.id} size={15} />
            <span>{cat.shortName}</span>
            <span className="pill-score">{cat.score}%</span>
          </button>
        ))}
      </div>

      <div
        className="no-print"
        style={{
          display: 'flex',
          gap: '0.65rem',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <input
          type="search"
          className="text-input"
          placeholder="Search checklist items..."
          aria-label="Search checklist items"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ flex: '1 1 220px' }}
        />

        <select
          className="select-input"
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="risk">High Risk Only</option>
          <option value="attention">Needs Attention</option>
          <option value="safe">Safe / Compliant</option>
          <option value="na">Not Applicable</option>
        </select>
      </div>

      {filteredItems.length === 0 ? (
        <div className="card card-pad" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          No inspection items match your current filter.
        </div>
      ) : (
        <div className="items-stack">
          {filteredItems.map((item) => {
            const resp = assessment.responses[item.id] || { status: 'safe', note: '', mitigated: false };
            const matchingHazards = item.hazardTags.filter((tag) =>
              (assessment.hazards || []).includes(tag)
            );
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
                      {matchingHazards.map((tag) => (
                        <span key={tag} className="badge badge-hazard">
                          {hazardLabelMap[tag]} Priority
                        </span>
                      ))}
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
                      title={st.description}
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
                  placeholder="Add inspector note (e.g., model year, valve location, contractor)..."
                  aria-label={`Inspector note for ${item.title}`}
                  value={resp.note || ''}
                  onChange={(e) => onUpdateItem(item.id, { note: e.target.value })}
                />
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
