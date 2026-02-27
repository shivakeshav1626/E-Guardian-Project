'use client';

export default function ResultCard({ result, onClose }) {
  if (!result) return null;

  const getRiskLevelColor = (level) => {
    switch (level) {
      case 'Low':
        return '#4ade80';
      case 'Medium':
        return '#facc15';
      case 'High':
        return '#f87171';
      default:
        return '#9ca3af';
    }
  };

  const getRiskLevelBg = (level) => {
    switch (level) {
      case 'Low':
        return 'rgba(34, 197, 94, 0.1)';
      case 'Medium':
        return 'rgba(250, 204, 21, 0.1)';
      case 'High':
        return 'rgba(248, 113, 113, 0.1)';
      default:
        return 'rgba(51, 65, 85, 0.3)';
    }
  };

  return (
    <div
      style={{
        background: 'rgba(30, 41, 59, 0.7)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(16, 185, 129, 0.3)',
        borderRadius: '1.5rem',
        padding: '2rem',
        marginTop: '2rem',
        color: '#f8fafc'
      }}
    >
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>
            {result.deviceType}
          </h2>
          <p style={{ color: '#cbd5e1' }}>Device Safety Analysis Report</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#cbd5e1',
              fontSize: '1.5rem',
              cursor: 'pointer'
            }}
          >
            ✕
          </button>
        )}
      </div>

      {/* Risk Level */}
      <div
        style={{
          padding: '1rem',
          borderRadius: '0.5rem',
          border: '2px solid ' + getRiskLevelColor(result.riskLevel),
          background: getRiskLevelBg(result.riskLevel),
          marginBottom: '2rem'
        }}
      >
        <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#cbd5e1', marginBottom: '0.5rem' }}>
          ⚠️ Risk Level
        </p>
        <p style={{ fontSize: '1.5rem', fontWeight: '700', color: getRiskLevelColor(result.riskLevel) }}>
          {result.riskLevel}
        </p>
      </div>

      {/* Hazards */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '700', marginBottom: '1rem' }}>
          ☠️ Hazardous Components
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {result.hazards && result.hazards.length > 0 ? (
            result.hazards.map((hazard, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(239, 68, 68, 0.2)',
                  border: '1px solid rgba(239, 68, 68, 0.5)',
                  borderRadius: '2rem',
                  padding: '0.5rem 1rem',
                  color: '#fca5a5',
                  fontSize: '0.875rem'
                }}
              >
                {hazard}
              </div>
            ))
          ) : (
            <p style={{ color: '#9ca3af' }}>No hazards identified</p>
          )}
        </div>
      </div>

      {/* Disposal Steps */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '700', marginBottom: '1rem' }}>
          📋 Safe Disposal Steps
        </h3>
        <ol style={{ listStyle: 'none', padding: 0 }}>
          {result.disposalSteps && result.disposalSteps.length > 0 ? (
            result.disposalSteps.map((step, idx) => (
              <li
                key={idx}
                style={{
                  display: 'flex',
                  gap: '0.75rem',
                  marginBottom: '0.75rem'
                }}
              >
                <span
                  style={{
                    minWidth: '2rem',
                    height: '2rem',
                    borderRadius: '50%',
                    background: '#10b981',
                    color: '#0f172a',
                    fontSize: '0.875rem',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  {idx + 1}
                </span>
                <span style={{ color: '#e2e8f0' }}>{step}</span>
              </li>
            ))
          ) : (
            <p style={{ color: '#9ca3af' }}>No disposal steps available</p>
          )}
        </ol>
      </div>

      {/* Environmental Impact */}
      {result.environmentalImpact && (
        <div
          style={{
            padding: '1rem',
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)',
            borderRadius: '0.5rem',
            border: '2px solid rgba(16, 185, 129, 0.3)'
          }}
        >
          <p style={{ fontWeight: '600', color: '#34d399', marginBottom: '0.5rem' }}>
            🌍 Environmental Impact
          </p>
          <p style={{ color: '#86efac' }}>
            CO₂ Saved: <span style={{ fontWeight: '700' }}>{result.environmentalImpact.CO2_saved_kg} kg</span>
          </p>
          <p style={{ color: '#86efac' }}>
            Materials: <span style={{ fontWeight: '700' }}>{result.environmentalImpact.materials_recovered}</span>
          </p>
        </div>
      )}
    </div>
  );
}
