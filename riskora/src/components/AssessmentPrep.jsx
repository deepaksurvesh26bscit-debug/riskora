import { useState } from 'react';
import { CheckCircleIcon, ClipboardCheckIcon, ShieldCheckIcon } from './Icons';
import { HouseholdForm } from './HouseholdForm';

const PREP_ITEMS = [
  {
    id: 'prep-tools',
    title: 'Gather Basic Inspection Tools',
    detail: 'Bring a flashlight, your phone camera for documenting hazards, and a step stool if checking high detectors.',
  },
  {
    id: 'prep-utilities',
    title: 'Locate Main Utility Shutoffs',
    detail: 'Know where your main electrical breaker panel, main water shutoff valve, and gas shutoff (if applicable) are located.',
  },
  {
    id: 'prep-dates',
    title: 'Gather Maintenance & Appliance Dates',
    detail: 'Have approximate installation or service years for your roof, water heater, HVAC filters, and smoke/CO alarms.',
  },
  {
    id: 'prep-profile',
    title: 'Confirm Property Profile & Regional Hazards',
    detail: 'Verify your property type and toggle any local climate exposures (Flood, Wildfire, Seismic, Wind, Freeze) above.',
  },
  {
    id: 'prep-time',
    title: 'Set Aside 15–20 Minutes',
    detail: 'Walk room-by-room from interior to exterior. You can pause anytime—progress saves automatically in your browser.',
  },
];

const INSTRUCTIONS = [
  {
    step: '01',
    title: 'Configure Property & Exposure',
    description:
      'Select your property type and enable any regional exposure factors in the bar above. Matching hazards are automatically prioritized in your score.',
  },
  {
    step: '02',
    title: 'Evaluate Each Home Zone',
    description:
      'Open the Inspector tab and review all 25 checks across Fire, Water, Structural, Security, and Environmental zones.',
  },
  {
    step: '03',
    title: 'Assign Status & Record Notes',
    description:
      'Mark each item as Safe, Needs Attention, High Risk, or N/A. Add location notes (like breaker labels or valve locations) for future reference.',
  },
  {
    step: '04',
    title: 'Execute Your Action Plan',
    description:
      'Review prioritized fixes in the Action Plan tab, check off completed mitigations to boost your Safety Index, and print a clean report.',
  },
];

export function AssessmentPrep({
  assessment,
  onUpdatePropertyType,
  onUpdateHousehold,
  onStartInspection,
}) {
  const [checkedPrep, setCheckedPrep] = useState({});

  const completedPrepCount = PREP_ITEMS.filter((p) => checkedPrep[p.id]).length;

  function togglePrep(id) {
    setCheckedPrep((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="dashboard-grid">
      {/* Intro Banner */}
      <section className="card card-pad" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'grid', gap: '0.35rem', maxWidth: '62ch' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="kpi-icon" style={{ background: 'var(--brand-soft)', color: 'var(--brand-soft-text)' }}>
              <ShieldCheckIcon size={17} />
            </span>
            <h2 className="dash-section-title">Home Risk Assessment Guide &amp; Preparation</h2>
          </div>
          <p className="dash-section-sub">
            Follow these instructions and preparation guidelines before walking your property to ensure an accurate, thorough assessment.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary no-print"
          onClick={onStartInspection}
        >
          <ClipboardCheckIcon size={16} />
          <span>Begin Zone Inspection →</span>
        </button>
      </section>

      {/* Household Information Form */}
      <HouseholdForm
        propertyType={assessment.propertyType}
        household={assessment.household}
        onChangePropertyType={onUpdatePropertyType}
        onChangeHousehold={onUpdateHousehold}
      />

      {/* Step-by-Step Instructions */}
      <section className="card card-pad" aria-label="Assessment Instructions">
        <div className="dash-section-head">
          <div>
            <h3 className="dash-section-title">Assessment Instructions</h3>
            <p className="dash-section-sub">How to complete your Riskora walkthrough from start to finish.</p>
          </div>
        </div>

        <div className="steps-grid">
          {INSTRUCTIONS.map((inst) => (
            <article key={inst.step} className="dash-completed-pill" style={{ padding: '1rem', gap: '0.45rem' }}>
              <span className="step-num mono">STEP {inst.step}</span>
              <h4 style={{ fontSize: '0.96rem', fontWeight: 700 }}>{inst.title}</h4>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                {inst.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Preparation Guidelines Checklist + Status Legend */}
      <div className="dash-split-grid">
        <section className="card card-pad" aria-label="Preparation Guidelines">
          <div className="dash-section-head">
            <div>
              <h3 className="dash-section-title">Preparation Checklist</h3>
              <p className="dash-section-sub">Recommended setup before starting your inspection.</p>
            </div>
            <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--brand-soft-text)' }}>
              {completedPrepCount} / {PREP_ITEMS.length} Ready
            </span>
          </div>

          <div className="dash-list">
            {PREP_ITEMS.map((item) => (
              <label key={item.id} className="dash-task-row">
                <input
                  type="checkbox"
                  className="action-checkbox"
                  checked={Boolean(checkedPrep[item.id])}
                  onChange={() => togglePrep(item.id)}
                />
                <div style={{ display: 'grid', gap: '0.2rem' }}>
                  <span
                    style={{
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      textDecoration: checkedPrep[item.id] ? 'line-through' : 'none',
                      opacity: checkedPrep[item.id] ? 0.65 : 1,
                    }}
                  >
                    {item.title}
                  </span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {item.detail}
                  </span>
                </div>
              </label>
            ))}
          </div>
        </section>

        <section className="card card-pad" aria-label="Scoring and Status Legend" style={{ display: 'grid', gap: '0.9rem', alignContent: 'start' }}>
          <div>
            <h3 className="dash-section-title">How Statuses Affect Your Score</h3>
            <p className="dash-section-sub">Consistent definitions to keep your assessment objective.</p>
          </div>

          <div className="dash-list">
            <div className="dash-list-row">
              <div style={{ display: 'grid', gap: '0.2rem' }}>
                <span className="badge" style={{ background: 'var(--risk-low-bg)', color: 'var(--risk-low-text)', justifySelf: 'start' }}>
                  Safe (100% pts)
                </span>
                <span style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Safeguard is installed, tested, and meets current safety recommendations.
                </span>
              </div>
            </div>

            <div className="dash-list-row">
              <div style={{ display: 'grid', gap: '0.2rem' }}>
                <span className="badge badge-medium" style={{ justifySelf: 'start' }}>
                  Needs Attention (45% pts)
                </span>
                <span style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Minor wear, overdue maintenance, or partial protection that should be scheduled soon.
                </span>
              </div>
            </div>

            <div className="dash-list-row">
              <div style={{ display: 'grid', gap: '0.2rem' }}>
                <span className="badge badge-critical" style={{ justifySelf: 'start' }}>
                  High Risk (0% pts)
                </span>
                <span style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Missing critical safeguard or active hazard requiring prompt remediation.
                </span>
              </div>
            </div>

            <div className="dash-list-row">
              <div style={{ display: 'grid', gap: '0.2rem' }}>
                <span className="badge badge-low" style={{ justifySelf: 'start' }}>
                  N/A (Excluded)
                </span>
                <span style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Does not apply to your home (e.g., sump pump in a slab-on-grade condo) and is excluded from scoring.
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--risk-low-text)', paddingTop: '0.25rem' }}>
            <CheckCircleIcon size={16} />
            <span>Tip: Checking off a mitigated task in Action Plan restores its full safety points.</span>
          </div>
        </section>
      </div>
    </div>
  );
}
