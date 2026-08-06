import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import * as favoritesApi from '../services/favoritesApi.js';
import * as recentApi from '../services/recentApi.js';
import { useToast } from './ToastContext.jsx';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const toast = useToast();
  const [favorites, setFavorites] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [loadingFavorites, setLoadingFavorites] = useState(true);
  const [loadingRecent, setLoadingRecent] = useState(true);

  const refreshFavorites = useCallback(async () => {
    setLoadingFavorites(true);
    try {
      const data = await favoritesApi.getFavorites();
      setFavorites(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoadingFavorites(false);
    }
  }, [toast]);

  const refreshRecent = useCallback(async () => {
    setLoadingRecent(true);
    try {
      const data = await recentApi.getRecentSearches();
      setRecentSearches(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoadingRecent(false);
    }
  }, [toast]);

  useEffect(() => {
    refreshFavorites();
    refreshRecent();
  }, [refreshFavorites, refreshRecent]);

  const addFavorite = useCallback(
    async (payload) => {
      try {
        const created = await favoritesApi.addFavorite(payload);
        await refreshFavorites();
        toast.success(`${created.city} added to favorites`);
        return created;
      } catch (error) {
        toast.error(error.message);
        throw error;
      }
    },
    [refreshFavorites, toast]
  );

  const removeFavorite = useCallback(
    async (id) => {
      try {
        const removed = await favoritesApi.removeFavorite(id);
        setFavorites((prev) => prev.filter((f) => f._id !== id));
        toast.success(`${removed.city} removed from favorites`);
        return removed;
      } catch (error) {
        toast.error(error.message);
        throw error;
      }
    },
    [toast]
  );

  const recordRecentSearch = useCallback(
    async ({ city, country }) => {
      try {
        const updated = await recentApi.saveRecentSearch({ city, country });
        setRecentSearches(updated);
      } catch {
        // Non-blocking: weather UI still works if recent save fails
      }
    },
    []
  );

  const isFavorite = useCallback(
    (city, country) =>
      favorites.some(
        (f) =>
          f.city.toLowerCase() === city.toLowerCase() &&
          f.country.toUpperCase() === country.toUpperCase()
      ),
    [favorites]
  );

  const getFavoriteId = useCallback(
    (city, country) => {
      const match = favorites.find(
        (f) =>
          f.city.toLowerCase() === city.toLowerCase() &&
          f.country.toUpperCase() === country.toUpperCase()
      );
      return match?._id ?? null;
    },
    [favorites]
  );

  const value = useMemo(
    () => ({
      favorites,
      recentSearches,
      loadingFavorites,
      loadingRecent,
      refreshFavorites,
      refreshRecent,
      addFavorite,
      removeFavorite,
      recordRecentSearch,
      isFavorite,
      getFavoriteId,
    }),
    [
      favorites,
      recentSearches,
      loadingFavorites,
      loadingRecent,
      refreshFavorites,
      refreshRecent,
      addFavorite,
      removeFavorite,
      recordRecentSearch,
      isFavorite,
      getFavoriteId,
    ]
  );

  return (
    <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
  );
}

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return ctx;
};
