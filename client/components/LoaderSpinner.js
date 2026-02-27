'use client';

export default function LoaderSpinner({ size = 'md', text = 'Analyzing...' }) {
  const sizeMap = {
    sm: { width: '32px', height: '32px', borderWidth: '3px' },
    md: { width: '48px', height: '48px', borderWidth: '4px' },
    lg: { width: '64px', height: '64px', borderWidth: '5px' },
  };

  const dimensions = sizeMap[size] || sizeMap.md;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1rem',
        padding: '2rem'
      }}
    >
      <div
        style={{
          ...dimensions,
          borderStyle: 'solid',
          borderColor: 'rgba(16, 185, 129, 0.2)',
          borderTopColor: '#10b981',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}
      />
      {text && (
        <p style={{ color: '#cbd5e1', fontWeight: '500' }}>
          {text}
        </p>
      )}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
