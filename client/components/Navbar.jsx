import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiHome } from 'react-icons/fi';
import { WiDayCloudy } from 'react-icons/wi';
import ThemeToggle from './ThemeToggle.jsx';

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `navbar-nav-link relative flex shrink-0 items-center justify-center gap-1 sm:gap-1.5 md:gap-2 rounded-xl px-2 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm font-semibold transition-all duration-200 border min-w-[34px] min-h-[34px] sm:min-w-[38px] sm:min-h-[38px] ${
      isActive
        ? 'bg-blue-600 text-white border-blue-600 dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500 shadow-md shadow-blue-500/20 dark:shadow-sky-500/20'
        : 'bg-white/80 text-slate-900 border-slate-300 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 dark:bg-slate-800/80 dark:text-slate-100 dark:border-slate-700 dark:hover:bg-slate-700/90 dark:hover:text-sky-400'
    }`;

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="navbar-header glass-panel sticky top-0 z-40 w-full rounded-2xl px-2.5 py-2 sm:px-4 sm:py-3 md:px-6"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-1.5 sm:gap-3 md:gap-4">
        {/* Brand */}
        <NavLink
          to="/"
          className="flex min-w-0 shrink items-center gap-1.5 sm:gap-2.5 group overflow-hidden"
          aria-label="WeatherSphere Home"
        >
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-400 shadow-md shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-shadow">
            <WiDayCloudy className="text-xl sm:text-2xl text-white" aria-hidden />
          </div>
          <span
            className="navbar-brand-text text-sm sm:text-base md:text-lg font-bold tracking-tight truncate"
            style={{ color: 'var(--text-primary)' }}
          >
            Weather<span style={{ color: 'var(--text-accent)' }}>Sphere</span>
          </span>
        </NavLink>

        {/* Nav links & Theme toggle */}
        <nav className="navbar-nav flex shrink-0 items-center gap-1 sm:gap-2" aria-label="Main navigation">
          <NavLink to="/" className={linkClass} end title="Home" aria-label="Home">
            <FiHome className="text-sm sm:text-base shrink-0" aria-hidden />
            <span className="nav-label hidden sm:inline">Home</span>
          </NavLink>
          <NavLink to="/favorites" className={linkClass} title="Favorites" aria-label="Favorites">
            <FiHeart className="text-sm sm:text-base shrink-0" aria-hidden />
            <span className="nav-label hidden sm:inline">Favorites</span>
          </NavLink>
          <div className="flex shrink-0 items-center pl-0.5 sm:pl-1">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </motion.header>
  );
}


