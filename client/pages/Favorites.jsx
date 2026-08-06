import { useNavigate } from 'react-router-dom';
import FavoriteList from '../components/FavoriteList.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';

export default function Favorites() {
  const navigate = useNavigate();
  const { favorites, loadingFavorites, removeFavorite } = useFavorites();

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-3xl font-bold text-white">Favorite Cities</h1>
        <p className="text-white/80">Quick access to cities you saved.</p>
      </div>

      <FavoriteList
        favorites={favorites}
        loading={loadingFavorites}
        onRemove={removeFavorite}
        onSelect={(city) => navigate(`/?city=${encodeURIComponent(city)}`)}
      />
    </div>
  );
}
