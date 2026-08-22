import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiHome } from 'react-icons/fi';
import { WiDayCloudy } from 'react-icons/wi';
import ThemeToggle from './ThemeToggle.jsx';

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `navbar-nav-link relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 border ${
      isActive
        ? 'bg-blue-600 text-white border-blue-600 dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500 shadow-md shadow-blue-500/20 dark:shadow-sky-500/20'
        : 'bg-white/80 text-slate-900 border-slate-300 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 dark:bg-slate-800/80 dark:text-slate-100 dark:border-slate-700 dark:hover:bg-slate-700/90 dark:hover:text-sky-400'
    }`;

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="navbar-header glass-panel sticky top-0 z-40 rounded-2xl px-4 py-3 md:px-6"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        {/* Brand */}
        <NavLink
          to="/"
          className="flex items-center gap-2.5 group"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-400 shadow-md shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-shadow">
            <WiDayCloudy className="text-2xl text-white" aria-hidden />
          </div>
          <span
            className="navbar-brand-text text-lg font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Weather<span style={{ color: 'var(--text-accent)' }}>Sphere</span>
          </span>
        </NavLink>

        {/* Nav links */}
        <nav className="navbar-nav flex items-center gap-2" aria-label="Main navigation">
          <NavLink to="/" className={linkClass} end>
            <FiHome className="text-base" aria-hidden />
            <span className="nav-label">Home</span>
          </NavLink>
          <NavLink to="/favorites" className={linkClass}>
            <FiHeart className="text-base" aria-hidden />
            <span className="nav-label">Favorites</span>
          </NavLink>
          <div className="ml-1">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </motion.header>
  );
}

