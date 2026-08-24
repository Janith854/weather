import { useTheme } from '../context/ThemeContext.jsx';
import { FiMoon, FiSun } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.06 }}
      className="btn-glass flex h-9 w-9 sm:h-10 sm:w-10 min-w-[36px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] shrink-0 items-center justify-center rounded-xl transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      id="theme-toggle-btn"
    >
      <motion.span
        key={isDark ? 'moon' : 'sun'}
        initial={{ rotate: -40, opacity: 0, scale: 0.6 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        exit={{ rotate: 40, opacity: 0, scale: 0.6 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="flex items-center justify-center"
        style={{ color: isDark ? '#fbbf24' : '#2563eb' }}
      >
        {isDark ? <FiSun className="text-base sm:text-lg drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" /> : <FiMoon className="text-base sm:text-lg" />}
      </motion.span>
    </motion.button>
  );
}

