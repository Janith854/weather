import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import * as favoritesApi from '../services/favoritesApi.js';
import { useToast } from './ToastContext.jsx';

const FavoritesContext = createContext(null);

const RECENT_STORAGE_KEY = 'weathersphere_recent_searches';
const MAX_RECENT = 10;

function readRecentFromStorage() {
  try {
    const raw = localStorage.getItem(RECENT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeRecentToStorage(items) {
  try {
    localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // localStorage full or unavailable — silently ignore
  }
}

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

  const refreshRecent = useCallback(() => {
    setLoadingRecent(true);
    try {
      const data = readRecentFromStorage();
      setRecentSearches(data);
    } catch {
      setRecentSearches([]);
    } finally {
      setLoadingRecent(false);
    }
  }, []);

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
    ({ city, country }) => {
      try {
        const existing = readRecentFromStorage();
        // Remove duplicate if present (case-insensitive match)
        const filtered = existing.filter(
          (item) =>
            !(item.city.toLowerCase() === city.toLowerCase() &&
              item.country.toUpperCase() === country.toUpperCase())
        );
        const updated = [{ city, country, searchedAt: new Date().toISOString() }, ...filtered].slice(0, MAX_RECENT);
        writeRecentToStorage(updated);
        setRecentSearches(updated);
      } catch {
        // Non-blocking: weather UI still works if recent save fails
      }
    },
    []
  );

  const clearRecentSearches = useCallback(() => {
    writeRecentToStorage([]);
    setRecentSearches([]);
  }, []);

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
      clearRecentSearches,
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
      clearRecentSearches,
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
