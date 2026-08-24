import { motion } from 'framer-motion';
import { FiWifiOff, FiSearch, FiAlertTriangle, FiRefreshCw } from 'react-icons/fi';

const VARIANTS = {
  'city-not-found': {
    icon: FiSearch,
    emoji: '🌍',
    title: 'City Not Found',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.12)',
    border: 'rgba(245,158,11,0.25)',
    subtitle: 'We couldn\'t find that city. Please check the spelling and try again.',
  },
  'network-error': {
    icon: FiWifiOff,
    emoji: '📡',
    title: 'No Connection',
    color: '#6366f1',
    bg: 'rgba(99,102,241,0.12)',
    border: 'rgba(99,102,241,0.25)',
    subtitle: 'You appear to be offline. Please check your internet connection and retry.',
  },
  'api-error': {
    icon: FiAlertTriangle,
    emoji: '⚠️',
    title: 'Something Went Wrong',
    color: '#ef4444',
    bg: 'rgba(239,68,68,0.12)',
    border: 'rgba(239,68,68,0.25)',
    subtitle: 'We ran into an issue fetching weather data. Please try again in a moment.',
  },
};

function detectVariant(message = '') {
  const m = message.toLowerCase();
  if (m.includes('offline') || m.includes('network') || m.includes('connect')) return 'network-error';
  if (m.includes('not found') || m.includes('city') || m.includes('404')) return 'city-not-found';
  return 'api-error';
}

export default function ErrorCard({ message = '', onRetry }) {
  const type = detectVariant(message);
  const v = VARIANTS[type];
  const Icon = v.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, type: 'spring', stiffness: 300, damping: 24 }}
      className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-center"
      style={{ border: `1px solid ${v.border}`, background: v.bg }}
      role="alert"
      id="error-card"
    >
      {/* Emoji */}
      <div
        className="mx-auto mb-3 sm:mb-4 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full text-2xl sm:text-3xl"
        style={{ background: v.bg, border: `2px solid ${v.border}` }}
      >
        {v.emoji}
      </div>

      {/* Icon + title */}
      <div className="mb-2 flex items-center justify-center gap-2">
        <Icon size={18} style={{ color: v.color }} />
        <h3 className="text-lg font-bold" style={{ color: v.color }}>
          {v.title}
        </h3>
      </div>

      {/* Message */}
      <p className="mb-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
        {v.subtitle}
      </p>
      {message && (
        <p className="mb-4 rounded-xl px-4 py-2 text-xs" style={{ background: 'var(--glass-bg)', color: 'var(--text-muted)' }}>
          {message}
        </p>
      )}

      {/* Retry */}
      {onRetry && (
        <motion.button
          type="button"
          onClick={onRetry}
          whileHover={{ scale: 1.04, y: -1 }}
          whileTap={{ scale: 0.96 }}
          className="btn-base px-6 py-2.5 text-sm font-bold text-white shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          style={{ background: `linear-gradient(135deg, ${v.color}, ${v.color}dd)`, boxShadow: `0 4px 16px ${v.color}50` }}
          id="error-retry-btn"
        >
          <FiRefreshCw size={15} className="mr-2" />
          Try Again
        </motion.button>
      )}
    </motion.div>
  );
}
