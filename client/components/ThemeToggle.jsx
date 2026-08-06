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
      className="flex h-9 w-9 items-center justify-center rounded-xl transition-colors"
      style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
    >
      <motion.span
        key={isDark ? 'moon' : 'sun'}
        initial={{ rotate: -30, opacity: 0, scale: 0.7 }}
        animate={{ rotate: 0,   opacity: 1, scale: 1 }}
        exit={{ rotate: 30, opacity: 0 }}
        transition={{ duration: 0.25 }}
        style={{ display: 'flex', color: isDark ? '#fbbf24' : '#3b82f6' }}
      >
        {isDark ? <FiSun size={17} /> : <FiMoon size={17} />}
      </motion.span>
    </motion.button>
  );
}
