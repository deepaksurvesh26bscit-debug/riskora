import { useState } from 'react';
import { CATEGORIES } from '../data/assessmentData';
import { CategoryIcon } from './Icons';

const SEASONAL_TASKS = [
  {
    season: 'Spring',
    tasks: [
      'Clean gutters and extend downspouts 6+ ft from foundation.',
      'Test sump pump and inspect battery backup before heavy rains.',
      'Inspect roof shingles and chimney flashing for winter damage.',
    ],
  },
  {
    season: 'Summer',
    tasks: [
      'Trim dead tree limbs within 10 ft of roofline and clear dry brush.',
      'Check exterior siding, window caulking, and deck railings.',
      'Verify outdoor motion lighting and ground-floor window latches.',
    ],
  },
  {
    season: 'Autumn',
    tasks: [
      'Disconnect exterior hoses and insulate exposed pipes before first freeze.',
      'Clean dryer exhaust duct and test all smoke/CO detectors.',
      'Service heating system and replace HVAC air filters.',
    ],
  },
  {
    season: 'Winter',
    tasks: [
      'Keep space heaters 3 ft clear of fabrics; never daisy-chain power strips.',
      'Verify 72-hour emergency kit, flashlights, and backup power readiness.',
      'Monitor indoor humidity (30–50%) and check for ice dams or attic leaks.',
    ],
  },
];

const GUIDELINES_BY_ZONE = {
  fire: [
    'Install interconnected smoke alarms on every level, inside each bedroom, and outside sleeping areas; replace units every 10 years.',
    'Keep a UL-rated ABC fire extinguisher within 10 feet of the kitchen and check the pressure gauge monthly.',
    'Use rigid or semi-rigid metal ducting for clothes dryers and clean the exhaust line annually.',
  ],
  water: [
    'Label the main water shutoff valve clearly and exercise it twice a year so it turns smoothly in an emergency.',
    'Replace rubber washing machine and toilet supply hoses with burst-proof braided stainless steel.',
    'Place smart water leak sensors under sinks, behind the washer, and inside the water heater drain pan.',
  ],
  structural: [
    'Inspect the foundation annually for widening horizontal cracks (>1/4 inch) or moisture intrusion.',
    'Ensure all interior and exterior stairs have firmly anchored handrails and non-slip surfaces.',
    'Maintain 5–30 feet of defensible clearance around the home in wildfire-prone regions.',
  ],
  security: [
    'Equip exterior doors with 1-inch throw deadbolts and 3-inch screws anchored into the wall stud.',
    'Keep bedroom egress windows unobstructed and store a compact escape ladder in 2nd-floor bedrooms.',
    'Ensure reflective 4-inch house numbers are clearly visible from the street for emergency responders.',
  ],
  environment: [
    'Test for radon every 2 years (mitigate if levels reach 4.0 pCi/L or higher).',
    'Store paints, solvents, and fuels in ventilated, child-safe areas away from ignition sources.',
    'Maintain a 72-hour emergency kit with 1 gallon of water per person per day, first-aid supplies, and power banks.',
  ],
};

export function SafetyGuidelines({ onStartZoneAssessment }) {
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();

  return (
    <div className="dashboard-grid">
      <section className="card card-pad" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <h2 className="dash-section-title">Home Safety Guidelines</h2>
          <p className="dash-section-sub">
            Best-practice residential standards across all five Riskora inspection zones.
          </p>
        </div>
        <input
          type="search"
          className="text-input"
          placeholder="Filter safety guidelines..."
          aria-label="Filter safety guidelines"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ minWidth: '230px' }}
        />
      </section>

      <div className="dash-split-grid">
        {CATEGORIES.map((cat) => {
          const rules = GUIDELINES_BY_ZONE[cat.id].filter((r) =>
            !q ? true : r.toLowerCase().includes(q) || cat.name.toLowerCase().includes(q)
          );
          if (rules.length === 0) return null;

          return (
            <article key={cat.id} className="card card-pad" style={{ display: 'grid', gap: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span className="zone-icon" style={{ color: cat.accent, width: '36px', height: '36px' }}>
                    <CategoryIcon id={cat.id} size={18} />
                  </span>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{cat.name}</h3>
                </div>
                <button
                  type="button"
                  className="btn no-print"
                  style={{ padding: '0.35rem 0.7rem', fontSize: '0.78rem' }}
                  onClick={() => onStartZoneAssessment(cat.id)}
                >
                  Inspect Zone
                </button>
              </div>

              <ul className="guideline-list">
                {rules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <section className="card card-pad" aria-label="Seasonal Maintenance Calendar">
        <div className="dash-section-head">
          <div>
            <h2 className="dash-section-title">Seasonal Maintenance Cadence</h2>
            <p className="dash-section-sub">Recommended quarterly checks to keep your Safety Index above 85.</p>
          </div>
        </div>

        <div className="dash-kpi-grid">
          {SEASONAL_TASKS.map((block) => (
            <div key={block.season} className="dash-completed-pill" style={{ padding: '0.9rem', gap: '0.5rem' }}>
              <div style={{ fontWeight: 700, color: 'var(--brand-primary)' }}>{block.season}</div>
              <ul className="guideline-list" style={{ fontSize: '0.82rem' }}>
                {block.tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
