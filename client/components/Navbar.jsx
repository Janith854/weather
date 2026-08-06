import { NavLink } from 'react-router-dom';
import { FiCloud, FiHeart, FiHome } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle.jsx';

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-white/20 text-white'
        : 'text-white/85 hover:bg-white/10 hover:text-white'
    }`;

  return (
    <header className="glass-panel sticky top-0 z-40 rounded-2xl px-4 py-3 md:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <NavLink to="/" className="flex items-center gap-2 text-white">
          <FiCloud className="text-2xl" aria-hidden />
          <span className="text-lg font-bold tracking-tight">WeatherSphere</span>
        </NavLink>

        <nav className="flex items-center gap-2" aria-label="Main navigation">
          <NavLink to="/" className={linkClass} end>
            <FiHome aria-hidden />
            <span className="hidden sm:inline">Home</span>
          </NavLink>
          <NavLink to="/favorites" className={linkClass}>
            <FiHeart aria-hidden />
            <span className="hidden sm:inline">Favorites</span>
          </NavLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
