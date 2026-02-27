'use client';

/**
 * RecyclingMap Component
 * Displays embedded Google Map with recycling centers
 */
export default function RecyclingMap({ latitude, longitude, centers = [] }) {
  if (!latitude || !longitude) {
    return (
      <div className="card">
        <p className="text-gray-300 text-center py-8">
          📍 Enable location services to see nearby recycling centers
        </p>
      </div>
    );
  }

  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&q=${latitude},${longitude}`;

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span>📍</span> Nearby Recycling Centers
      </h3>

      {/* Map Embed */}
      <div className="mb-6 rounded-lg overflow-hidden shadow-lg border-2 border-emerald-500/20" style={{ height: '350px' }}>
        <iframe
          title="Recycling Centers Map"
          width="100%"
          height="100%"
          frameBorder="0"
          src={mapUrl}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* Centers List */}
      {centers && centers.length > 0 ? (
        <div className="space-y-3">
          <h4 className="font-semibold text-emerald-300 mb-3">Found {centers.length} centers:</h4>
          {centers.map((center, idx) => (
            <div key={idx} className="p-3 bg-slate-700/50 rounded-lg border-2 border-emerald-500/30 hover:border-emerald-500/60 transition">
              <p className="font-semibold text-white">{center.name}</p>
              <p className="text-sm text-gray-300">{center.address}</p>
              {center.rating && <p className="text-sm text-yellow-400">⭐ {center.rating}</p>}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-400 text-center py-4">
          No recycling centers found in your area. Try expanding your search.
        </p>
      )}
    </div>
  );
}
