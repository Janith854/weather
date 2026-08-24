import { useTheme } from '../context/ThemeContext.jsx';
import { FiMoon, FiSun } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.08 }}
      className="flex h-8 w-8 sm:h-9 sm:w-9 min-w-[32px] min-h-[32px] sm:min-w-[36px] sm:min-h-[36px] shrink-0 items-center justify-center rounded-xl transition-colors cursor-pointer"
      style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      id="theme-toggle-btn"
    >
      <motion.span
        key={isDark ? 'moon' : 'sun'}
        initial={{ rotate: -30, opacity: 0, scale: 0.7 }}
        animate={{ rotate: 0,   opacity: 1, scale: 1 }}
        exit={{ rotate: 30, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="flex items-center justify-center"
        style={{ color: isDark ? '#fbbf24' : '#3b82f6' }}
      >
        {isDark ? <FiSun className="text-base sm:text-[17px]" /> : <FiMoon className="text-base sm:text-[17px]" />}
      </motion.span>
    </motion.button>
  );
}

