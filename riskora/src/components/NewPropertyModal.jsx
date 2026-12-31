import { useEffect, useState } from 'react';
import { PROPERTY_TYPES } from '../data/assessmentData';

export function NewPropertyModal({ onClose, onCreate }) {
  const [name, setName] = useState('');
  const [propertyType, setPropertyType] = useState('single-family');
  const [yearBuilt, setYearBuilt] = useState('2005');
  const [sqft, setSqft] = useState('1800');
  const [preset, setPreset] = useState('blank');

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate({
      name: name.trim(),
      propertyType,
      yearBuilt: Number(yearBuilt) || 2000,
      sqft: Number(sqft) || 1500,
      preset,
    });
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-prop-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form className="modal-panel" onSubmit={handleSubmit}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 id="new-prop-title" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
            New Home Assessment
          </h2>
          <button type="button" className="btn" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>

        <label className="form-field">
          <span>Property Name / Label</span>
          <input
            type="text"
            className="text-input"
            placeholder="e.g., Oakwood Duplex or Lake Cabin"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoFocus
          />
        </label>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          <label className="form-field">
            <span>Property Type</span>
            <select
              className="select-input"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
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
              min="1800"
              max="2030"
              className="text-input"
              value={yearBuilt}
              onChange={(e) => setYearBuilt(e.target.value)}
            />
          </label>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          <label className="form-field">
            <span>Approx. Area (sq ft)</span>
            <input
              type="number"
              min="200"
              max="25000"
              className="text-input"
              value={sqft}
              onChange={(e) => setSqft(e.target.value)}
            />
          </label>

          <label className="form-field">
            <span>Starting Template</span>
            <select
              className="select-input"
              value={preset}
              onChange={(e) => setPreset(e.target.value)}
            >
              <option value="blank">Clean Baseline (All Safe)</option>
              <option value="sample">Sample Findings</option>
            </select>
          </label>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.5rem' }}>
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Create Assessment
          </button>
        </div>
      </form>
    </div>
  );
}
