import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar.jsx';
import WeatherCard from '../components/WeatherCard.jsx';
import ForecastCard from '../components/ForecastCard.jsx';
import HourlyForecast from '../components/HourlyForecast.jsx';
import RecentSearchList from '../components/RecentSearchList.jsx';
import { WeatherSkeleton } from '../components/Skeleton.jsx';
import { useWeatherSearch } from '../hooks/useWeatherSearch.js';
import { useFavorites } from '../context/FavoritesContext.jsx';

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    query,
    setQuery,
    loading,
    error,
    current,
    forecast,
    search,
    online,
  } = useWeatherSearch();

  const {
    recentSearches,
    loadingRecent,
    isFavorite,
    getFavoriteId,
    addFavorite,
    removeFavorite,
  } = useFavorites();

  const [favoriteLoading, setFavoriteLoading] = useState(false);

  useEffect(() => {
    const cityFromUrl = searchParams.get('city');
    if (!cityFromUrl) return;
    setQuery(cityFromUrl);
    search(cityFromUrl);
    setSearchParams({}, { replace: true });
  }, [searchParams, setSearchParams, search, setQuery]);

  const handleToggleFavorite = async () => {
    if (!current) return;
    setFavoriteLoading(true);
    try {
      if (isFavorite(current.city, current.country)) {
        const id = getFavoriteId(current.city, current.country);
        if (id) await removeFavorite(id);
      } else {
        await addFavorite({
          city: current.city,
          country: current.country,
          lat: current.lat,
          lon: current.lon,
        });
      }
    } finally {
      setFavoriteLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <section>
        <h1 className="mb-2 text-3xl font-bold text-white md:text-4xl">
          Weather Dashboard
        </h1>
        <p className="mb-4 max-w-2xl text-white/85">
          Search any city worldwide for live conditions, a 5-day outlook, and hourly trends.
        </p>
        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmit={() => search()}
          loading={loading}
          disabled={!online}
        />
        {!online && (
          <p className="mt-2 text-sm text-amber-200">
            You appear to be offline. Weather data requires an internet connection.
          </p>
        )}
      </section>

      <section className="glass-panel rounded-2xl p-4">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-white/80">
          Recent Searches
        </h2>
        <RecentSearchList
          items={recentSearches}
          loading={loadingRecent}
          onSelect={(city) => {
            setQuery(city);
            search(city);
          }}
        />
      </section>

      {loading && <WeatherSkeleton />}

      {error && !loading && (
        <div className="glass-panel rounded-2xl border border-rose-300/30 p-4 text-rose-100">
          {error}
        </div>
      )}

      {current && !loading && (
        <WeatherCard
          weather={current}
          isFavorite={isFavorite(current.city, current.country)}
          onToggleFavorite={handleToggleFavorite}
          favoriteLoading={favoriteLoading}
        />
      )}

      {forecast?.hourly?.length > 0 && !loading && (
        <HourlyForecast hourly={forecast.hourly} />
      )}

      {forecast?.daily?.length > 0 && !loading && (
        <section>
          <h3 className="mb-3 text-lg font-semibold text-white">5-Day Forecast</h3>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {forecast.daily.map((day) => (
              <ForecastCard key={day.date} day={day} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
