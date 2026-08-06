import { FiHeart, FiTrash2 } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function FavoriteList({
  favorites,
  loading,
  onRemove,
  onSelect,
  showRemove = true,
}) {
  if (loading) {
    return <p className="text-white/80">Loading favorites...</p>;
  }

  if (!favorites.length) {
    return (
      <div className="glass-panel rounded-2xl p-6 text-center text-white/85">
        <FiHeart className="mx-auto mb-2 text-3xl" />
        <p>No favorite cities yet.</p>
        <Link to="/" className="mt-2 inline-block text-sm underline">
          Search a city on Home
        </Link>
      </div>
    );
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {favorites.map((fav) => (
        <li
          key={fav._id}
          className="weather-card-hover glass-panel flex items-center justify-between rounded-2xl p-4 text-white"
        >
          <button
            type="button"
            onClick={() => onSelect?.(fav.city)}
            className="text-left"
          >
            <p className="font-semibold">{fav.city}</p>
            <p className="text-sm text-white/75">{fav.country}</p>
          </button>
          {showRemove && (
            <button
              type="button"
              onClick={() => onRemove(fav._id)}
              className="rounded-lg bg-white/15 p-2 hover:bg-rose-500/70"
              aria-label={`Remove ${fav.city} from favorites`}
            >
              <FiTrash2 />
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
