export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-emerald-400 mb-4">404</h1>
        <p className="text-2xl text-white mb-6">Page not found</p>
        <a
          href="/"
          className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-8 rounded-lg transition"
        >
          Go home
        </a>
      </div>
    </div>
  );
}
