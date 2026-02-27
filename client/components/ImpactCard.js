'use client';

/**
 * ImpactCard Component
 * Displays environmental impact metrics
 */
export default function ImpactCard({ impact }) {
  if (!impact) return null;

  return (
    <div className="card-primary">
      <h3 className="text-xl font-bold text-emerald-300 mb-4 flex items-center gap-2">
        <span>🌍</span> Environmental Impact
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-700/50 p-4 rounded-lg border-2 border-emerald-500/30">
          <p className="text-gray-300 text-sm font-semibold mb-2">CO₂ Saved</p>
          <p className="text-3xl font-bold text-emerald-400">
            {impact.CO2_saved_kg || 0} kg
          </p>
          <p className="text-xs text-gray-400 mt-1">Carbon footprint reduction</p>
        </div>

        <div className="bg-slate-700/50 p-4 rounded-lg border-2 border-emerald-500/30">
          <p className="text-gray-300 text-sm font-semibold mb-2">Materials Recovered</p>
          <p className="text-lg font-bold text-emerald-400">{impact.materials_recovered || 'N/A'}</p>
          <p className="text-xs text-gray-400 mt-1">Recyclable materials</p>
        </div>
      </div>

      <div className="mt-4 p-3 bg-emerald-900/30 rounded-lg border-2 border-emerald-500/30">
        <p className="text-sm text-emerald-300">
          ✅ By recycling this device properly, you're helping protect our planet!
        </p>
      </div>
    </div>
  );
}
