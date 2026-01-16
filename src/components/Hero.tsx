import { Link } from 'react-router-dom';

export const Hero = () => (
  <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-900 via-primary-700 to-primary-500 text-white shadow-card">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_30%)]" aria-hidden />
    <div className="relative mx-auto max-w-6xl px-6 py-12 md:py-16 flex flex-col md:flex-row items-start md:items-center gap-8">
      <div className="md:w-3/5 space-y-4">
        <p className="text-sm uppercase tracking-[0.2em] text-primary-100">Eco-first travel</p>
        <h1 className="text-3xl md:text-4xl font-semibold leading-tight">Discover destinations that protect the planet and its people.</h1>
        <p className="text-base md:text-lg text-primary-50">
          Read transparent reviews from conscious travelers, find low-impact stays, and share your own field notes to help others tread lightly.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/search"
            className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary-700 shadow focus-outline"
          >
            Start exploring
          </Link>
          <Link
            to="/profile"
            className="inline-flex items-center justify-center rounded-full border border-white/70 px-4 py-2.5 text-sm font-semibold text-white focus-outline"
          >
            Share a review
          </Link>
        </div>
      </div>
      <div className="md:w-2/5 grid gap-4">
        <div className="card-surface text-slate-900 p-4 rounded-2xl animate-fade-in">
          <p className="text-xs font-semibold text-primary-700">LATEST FIELD NOTE</p>
          <p className="mt-2 text-sm text-slate-700">
            "Electric ferries kept the fjord silent and seals swam close. Respectful distances enforced and refill taps everywhere." — Maja N.
          </p>
        </div>
        <div className="card-surface text-slate-900 p-4 rounded-2xl animate-fade-in" style={{ animationDelay: '0.05s' }}>
          <p className="text-xs font-semibold text-primary-700">PLASTIC-FREE BEACHES</p>
          <p className="mt-2 text-sm text-slate-700">Community cleanups run weekly at Pacific Turtle Isles. Visitors are invited to join.</p>
        </div>
      </div>
    </div>
  </section>
);
