import { motion, AnimatePresence } from 'framer-motion';
import { FiClock } from 'react-icons/fi';

export default function RecentSearchList({ items, loading, onSelect }) {
  if (loading) {
    return (
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="skeleton-shimmer h-8 rounded-full"
            style={{ width: `${60 + i * 18}px` }}
          />
        ))}
      </div>
    );
  }

  if (!items.length) {
    return (
      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
        Recent searches will appear here after you search.
      </p>
    );
  }

  return (
    <ul className="flex flex-wrap gap-1.5 sm:gap-2" aria-label="Recent searches">
      <AnimatePresence initial={false}>
        {items.map((item, idx) => (
          <motion.li
            key={`${item.city}-${item.country}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2, delay: idx * 0.04 }}
            className="max-w-full"
          >
            <motion.button
              type="button"
              onClick={() => onSelect(item.city)}
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-3 py-1 sm:px-3.5 sm:py-1.5 text-xs sm:text-sm font-medium transition-all max-w-full cursor-pointer"
              style={{
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                color: 'var(--text-secondary)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <FiClock size={11} className="shrink-0" style={{ color: 'var(--text-accent)' }} />
              <span className="truncate">{item.city}</span>
              <span className="shrink-0" style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>{item.country}</span>
            </motion.button>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
