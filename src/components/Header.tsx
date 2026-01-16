import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { clsx } from 'clsx';

const links = [
  { to: '/', label: 'Discover' },
  { to: '/search', label: 'Search' },
  { to: '/category/Beaches', label: 'Categories' },
  { to: '/profile', label: 'My Profile' },
];

export const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur shadow-sm border-b border-slate-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4" role="navigation" aria-label="Main navigation">
          <Link to="/" className="flex items-center gap-2 focus-outline" aria-label="EcoTravel home">
            <div className="h-10 w-10 rounded-xl bg-primary-600 text-white grid place-items-center font-semibold">ET</div>
            <div>
              <p className="text-sm uppercase tracking-wide text-primary-700 font-semibold">EcoTravel</p>
              <p className="text-xs text-slate-500">Reviews for responsible journeys</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  clsx(
                    'text-sm font-medium text-slate-700 hover:text-primary-700 transition focus-outline rounded-full px-3 py-2',
                    isActive && 'bg-primary-50 text-primary-700'
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/profile"
              className="hidden lg:inline-flex items-center gap-2 rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary-200 hover:bg-primary-700 transition focus-outline"
            >
              Join the green loop
            </Link>
          </nav>

          <button
            className="md:hidden rounded-full p-2 focus-outline border border-slate-200"
            aria-label="Toggle navigation"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4 animate-fade-in">
            <div className="grid gap-2 rounded-2xl border border-slate-100 bg-white p-3 shadow-card">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    clsx(
                      'block rounded-xl px-3 py-2 text-sm font-medium focus-outline',
                      isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-700 hover:bg-slate-50'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/profile"
                onClick={() => setOpen(false)}
                className="rounded-xl bg-primary-600 px-3 py-2 text-sm font-semibold text-white text-center shadow hover:bg-primary-700 focus-outline"
              >
                Join the green loop
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
