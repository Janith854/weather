import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import FavoriteList from '../components/FavoriteList.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';

export default function Favorites() {
  const navigate = useNavigate();
  const { favorites, loadingFavorites, removeFavorite } = useFavorites();

  return (
    <div className="space-y-6">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div
          className="mb-1 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
          style={{ background: 'var(--accent-glow)', color: 'var(--text-accent)', border: '1px solid var(--glass-border)' }}
        >
          ⭐ Saved Cities
        </div>
        <h1
          className="text-3xl font-black md:text-4xl"
          style={{ color: 'var(--text-primary)', letterSpacing: '-0.025em' }}
        >
          Favorite Cities
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
          Click any city to instantly load its weather dashboard.
        </p>
      </motion.div>

      {/* Favorites list */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
      >
        <FavoriteList
          favorites={favorites}
          loading={loadingFavorites}
          onRemove={removeFavorite}
          onSelect={(city) => navigate(`/?city=${encodeURIComponent(city)}`)}
        />
      </motion.div>
    </div>
  );
}
