import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiHome } from 'react-icons/fi';
import { WiDayCloudy } from 'react-icons/wi';
import ThemeToggle from './ThemeToggle.jsx';

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `navbar-nav-link relative flex shrink-0 items-center justify-center gap-1.5 rounded-xl h-9 w-9 sm:h-10 sm:w-10 md:w-auto md:px-4 md:py-2 text-xs sm:text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
      isActive
        ? 'btn-primary shadow-md shadow-blue-500/25 dark:shadow-sky-500/25'
        : 'btn-glass text-slate-700 dark:text-slate-200 hover:border-blue-400 dark:hover:border-sky-400 hover:text-blue-600 dark:hover:text-sky-300'
    }`;

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="navbar-header glass-panel sticky top-2 sm:top-4 z-40 w-full rounded-2xl px-2.5 py-2 sm:px-4 sm:py-2.5 md:px-6 shadow-lg shadow-slate-900/5 dark:shadow-black/20"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 sm:gap-4">
        {/* Brand */}
        <NavLink
          to="/"
          className="flex min-w-0 shrink items-center gap-1.5 sm:gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl p-0.5"
          aria-label="WeatherSphere Home"
        >
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-blue-500 to-sky-400 shadow-md shadow-blue-500/30 group-hover:shadow-blue-500/50 group-hover:scale-105 transition-all duration-300">
            <WiDayCloudy className="text-xl sm:text-2xl text-white" aria-hidden />
          </div>
          <span
            className="navbar-brand-text text-sm sm:text-base md:text-lg font-extrabold tracking-tight truncate group-hover:opacity-90 transition-opacity"
            style={{ color: 'var(--text-primary)' }}
          >
            Weather<span style={{ color: 'var(--text-accent)' }}>Sphere</span>
          </span>
        </NavLink>

        {/* Nav links & Theme toggle */}
        <nav className="navbar-nav flex shrink-0 items-center gap-1.5 sm:gap-2 ml-auto" aria-label="Main navigation">
          <NavLink to="/" className={linkClass} end title="Home" aria-label="Home">
            <FiHome className="text-base shrink-0" aria-hidden />
            <span className="nav-btn-text">Home</span>
          </NavLink>
          <NavLink to="/favorites" className={linkClass} title="Favorites" aria-label="Favorites">
            <FiHeart className="text-base shrink-0" aria-hidden />
            <span className="nav-btn-text">Favorites</span>
          </NavLink>
          <ThemeToggle />
        </nav>
      </div>
    </motion.header>
  );
}




