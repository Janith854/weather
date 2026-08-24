import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiHome, FiHeart } from 'react-icons/fi';
import { WiDayCloudy } from 'react-icons/wi';
import { NavLink } from 'react-router-dom';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="mt-8 sm:mt-12 glass-panel rounded-2xl sm:rounded-3xl px-4 py-6 sm:px-6 sm:py-8"
    >
      <div className="footer-grid mx-auto grid max-w-6xl gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {/* Brand */}
        <div>
          <div className="mb-3 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-sky-500 shadow-lg shadow-blue-500/20">
              <WiDayCloudy className="text-2xl text-white" />
            </div>
            <span className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              Weather<span style={{ color: 'var(--text-accent)' }}>Sphere</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            A premium real-time weather platform with live conditions, 5-day forecasts, and beautiful dynamic backgrounds.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            Quick Links
          </h4>
          <ul className="space-y-2">
            {[
              { to: '/',          icon: FiHome,  label: 'Home' },
              { to: '/favorites', icon: FiHeart, label: 'Favorites' },
            ].map(({ to, icon: Icon, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className="flex items-center gap-2 text-sm transition-colors hover:text-blue-400"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <Icon size={13} />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Links */}
        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            Resources
          </h4>
          <ul className="space-y-2">
            {[
              { href: 'https://github.com',        icon: FiGithub,      label: 'GitHub' },
              { href: 'https://openweathermap.org', icon: FiExternalLink, label: 'OpenWeatherMap' },
            ].map(({ href, icon: Icon, label }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm transition-colors hover:text-blue-400"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <Icon size={13} />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="footer-bottom mt-8 flex flex-col items-center justify-between gap-2 border-t pt-5 text-center text-xs sm:flex-row sm:text-left"
        style={{ borderColor: 'var(--glass-border)', color: 'var(--text-muted)' }}
      >
        <p>© {new Date().getFullYear()} WeatherSphere. All rights reserved.</p>
        <p>
          Powered by{' '}
          <a
            href="https://openweathermap.org"
            target="_blank"
            rel="noreferrer"
            className="font-medium underline underline-offset-2 transition-colors hover:text-blue-400"
            style={{ color: 'var(--text-accent)' }}
          >
            OpenWeatherMap
          </a>
        </p>
      </div>
    </motion.footer>
  );
}
