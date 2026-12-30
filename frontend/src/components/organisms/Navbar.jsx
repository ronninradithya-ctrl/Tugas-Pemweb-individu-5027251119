import { Link, NavLink } from 'react-router';

const navLinkClass = ({ isActive }) =>
  `rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
    isActive
      ? 'bg-teal-700 text-white shadow-xs'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
  }`;

export default function Navbar({ productCount = 0 }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 text-slate-900">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-700 font-display text-base font-extrabold text-white">
            MP
          </span>
          <div>
            <p className="font-display text-base leading-tight font-extrabold">Manajemen Produk</p>
            <p className="text-xs text-slate-500">{productCount} produk terdaftar</p>
          </div>
        </Link>

        <nav className="flex items-center gap-1.5" aria-label="Navigasi utama">
          <NavLink to="/" end className={navLinkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/products" className={navLinkClass}>
            Produk
          </NavLink>
          <NavLink to="/settings" className={navLinkClass}>
            Settings
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
