import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart, FiTrash2, FiMapPin } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const WEATHER_EMOJIS = {
  Clear: '☀️', Clouds: '⛅', Rain: '🌧️', Drizzle: '🌦️',
  Thunderstorm: '⛈️', Snow: '❄️', Mist: '🌫️', Haze: '🌫️',
};

function FavoritesSkeleton() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="skeleton-shimmer h-24 rounded-2xl" />
      ))}
    </div>
  );
}

export default function FavoriteList({ favorites, loading, onRemove, onSelect, showRemove = true }) {
  if (loading) return <FavoritesSkeleton />;

  if (!favorites.length) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel flex flex-col items-center gap-3 rounded-3xl py-12 text-center"
      >
        <div
          className="flex h-16 w-16 items-center justify-center rounded-full text-3xl"
          style={{ background: 'var(--glass-bg)', border: '2px solid var(--glass-border)' }}
        >
          🤍
        </div>
        <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
          No favorites yet
        </h3>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Search for a city and tap "Add to Favorites" to save it here.
        </p>
        <Link to="/">
          <motion.span
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="btn-base btn-primary mt-2 px-6 py-2.5 text-sm font-bold shadow-lg shadow-blue-500/25"
          >
            Search Cities
          </motion.span>
        </Link>
      </motion.div>
    );
  }

  return (
    <ul className="grid gap-2.5 sm:gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" aria-label="Favorite cities">
      <AnimatePresence>
        {favorites.map((fav, idx) => (
          <motion.li
            key={fav._id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.3, delay: idx * 0.06 }}
          >
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 350, damping: 22 }}
              className="glass-panel flex items-center justify-between rounded-2xl p-3.5 sm:p-4 gap-2.5 transition-all hover:border-blue-300 dark:hover:border-sky-500/40"
            >
              {/* City info button */}
              <button
                type="button"
                onClick={() => onSelect?.(fav.city)}
                className="flex flex-1 items-center gap-2.5 sm:gap-3 text-left min-w-0 overflow-hidden cursor-pointer rounded-xl p-1 -m-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {/* Emoji icon */}
                <div
                  className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl text-xl sm:text-2xl shadow-sm"
                  style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
                >
                  {WEATHER_EMOJIS[fav.weatherMain] ?? '🌡️'}
                </div>
                <div className="min-w-0 flex-1 overflow-hidden">
                  <p className="font-bold leading-tight truncate text-sm sm:text-base group-hover:text-blue-500" style={{ color: 'var(--text-primary)' }}>
                    {fav.city}
                  </p>
                  <div className="mt-0.5 flex items-center gap-1 text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                    <FiMapPin size={10} className="shrink-0" />
                    <span className="truncate">{fav.country}</span>
                  </div>
                </div>
              </button>

              {/* Remove button */}
              {showRemove && (
                <motion.button
                  type="button"
                  onClick={() => onRemove(fav._id)}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  className="btn-danger-glass flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                  aria-label={`Remove ${fav.city} from favorites`}
                  title={`Remove ${fav.city} from favorites`}
                >
                  <FiTrash2 size={15} />
                </motion.button>
              )}
            </motion.div>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
