'use client';

/**
 * HazardBadge Component
 * Displays hazard warnings with color coding
 */
export default function HazardBadge({ hazard, severity = 'medium' }) {
  const severityColors = {
    low: 'bg-green-900/40 text-green-300 border-green-500/50',
    medium: 'bg-yellow-900/40 text-yellow-300 border-yellow-500/50',
    high: 'bg-red-900/40 text-red-300 border-red-500/50',
  };

  return (
    <span
      className={`inline-block px-4 py-2 rounded-full text-sm font-semibold border-2 ${severityColors[severity]}`}
    >
      ⚠️ {hazard}
    </span>
  );
}
