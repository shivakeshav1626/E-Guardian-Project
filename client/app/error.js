'use client';

export default function Error({ error, reset }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 flex items-center justify-center px-4">
      <div className="bg-slate-800/50 backdrop-blur-md border border-emerald-500/30 rounded-xl p-8 max-w-md text-center">
        <h2 className="text-2xl font-bold text-red-400 mb-4">⚠️ Something went wrong!</h2>
        <p className="text-gray-300 mb-6">{error?.message || 'An error occurred'}</p>
        <button
          onClick={() => reset()}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-6 rounded-lg transition"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
