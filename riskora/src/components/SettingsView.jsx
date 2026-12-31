import { PROPERTY_TYPES } from '../data/assessmentData';

export function SettingsView({
  assessment,
  theme,
  onToggleTheme,
  onUpdateProperty,
  onExportJson,
  onResetSample,
}) {
  return (
    <div className="dashboard-grid">
      <section className="card card-pad">
        <h2 className="dash-section-title">Application &amp; Property Settings</h2>
        <p className="dash-section-sub">
          Configure appearance, active property details, and local data management.
        </p>
      </section>

      <div className="dash-split-grid">
        <section className="card card-pad" style={{ display: 'grid', gap: '1rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Active Property Details</h3>

          <label className="form-field">
            <span>Property Name</span>
            <input
              type="text"
              className="text-input"
              value={assessment.name}
              onChange={(e) => onUpdateProperty({ name: e.target.value })}
            />
          </label>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <label className="form-field">
              <span>Property Type</span>
              <select
                className="select-input"
                value={assessment.propertyType}
                onChange={(e) => onUpdateProperty({ propertyType: e.target.value })}
              >
                {PROPERTY_TYPES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Year Built</span>
              <input
                type="number"
                className="text-input"
                value={assessment.yearBuilt}
                onChange={(e) => onUpdateProperty({ yearBuilt: Number(e.target.value) || 2000 })}
              />
            </label>
          </div>

          <label className="form-field">
            <span>Square Footage</span>
            <input
              type="number"
              className="text-input"
              value={assessment.sqft}
              onChange={(e) => onUpdateProperty({ sqft: Number(e.target.value) || 1500 })}
            />
          </label>
        </section>

        <section className="card card-pad" style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Preferences &amp; Data</h3>

          <div className="dash-list-row">
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Color Theme</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Currently using {theme === 'dark' ? 'Dark' : 'Light'} mode
              </div>
            </div>
            <button type="button" className="btn" onClick={onToggleTheme}>
              Switch to {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>

          <div className="dash-list-row">
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Export Assessment Backup</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Download all saved properties and notes as JSON.
              </div>
            </div>
            <button type="button" className="btn" onClick={onExportJson}>
              Export JSON
            </button>
          </div>

          <div className="dash-list-row">
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Reset Sample Data</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Restore default Maple Street Residence sample assessment.
              </div>
            </div>
            <button
              type="button"
              className="btn"
              style={{ color: 'var(--risk-critical-text)' }}
              onClick={onResetSample}
            >
              Reset Data
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
