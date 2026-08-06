import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SearchBar from '../components/SearchBar.jsx';
import WeatherCard from '../components/WeatherCard.jsx';
import ForecastCard, { containerVariants } from '../components/ForecastCard.jsx';
import HourlyForecast from '../components/HourlyForecast.jsx';
import RecentSearchList from '../components/RecentSearchList.jsx';
import AQICard from '../components/AQICard.jsx';
import ErrorCard from '../components/ErrorCard.jsx';
import { WeatherSkeleton, HourlySkeleton, ForecastSkeleton } from '../components/Skeleton.jsx';
import { useWeatherSearch } from '../hooks/useWeatherSearch.js';
import { useFavorites } from '../context/FavoritesContext.jsx';

/* ── Popular cities quick-select ─────────────────────── */
const POPULAR_CITIES = ['London', 'Tokyo', 'New York', 'Paris', 'Sydney', 'Dubai'];

/* ── Feature cards shown in empty state ──────────────── */
const FEATURES = [
  { emoji: '🌡️', title: 'Live Conditions',  desc: 'Real-time temperature, humidity, pressure & more' },
  { emoji: '📅', title: '5-Day Forecast',    desc: 'Daily high/low temps, wind, rain probability' },
  { emoji: '⏱️', title: 'Hourly Trends',     desc: 'Hour-by-hour forecast with rain chance' },
  { emoji: '⭐', title: 'Favorites',          desc: 'Save your most-visited cities for instant access' },
];

/* ── Floating cloud SVG used in hero ─────────────────── */
function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-xs select-none" aria-hidden="true">
      {/* Sun */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute', top: 10, right: 20,
          width: 70, height: 70,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #fef08a 30%, #fbbf24 70%)',
          boxShadow: '0 0 36px rgba(251,191,36,0.5)',
        }}
      />

      {/* Large cloud */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ position: 'relative', zIndex: 2 }}
      >
        <svg viewBox="0 0 300 140" xmlns="http://www.w3.org/2000/svg" width="100%">
          <ellipse cx="150" cy="100" rx="140" ry="50" fill="white" fillOpacity="0.9" />
          <ellipse cx="90"  cy="80"  rx="80"  ry="55" fill="white" fillOpacity="0.95" />
          <ellipse cx="200" cy="85"  rx="70"  ry="48" fill="white" fillOpacity="0.9" />
          <ellipse cx="150" cy="65"  rx="90"  ry="50" fill="white" fillOpacity="0.95" />
        </svg>
      </motion.div>

      {/* Small trailing cloud */}
      <motion.div
        animate={{ x: [0, 14, 0], y: [0, -6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{
          position: 'absolute', bottom: -10, left: 0,
          width: '55%', opacity: 0.65,
        }}
      >
        <svg viewBox="0 0 200 80" xmlns="http://www.w3.org/2000/svg" width="100%">
          <ellipse cx="100" cy="55" rx="90" ry="30" fill="white" fillOpacity="0.8" />
          <ellipse cx="70"  cy="42" rx="55" ry="32" fill="white" fillOpacity="0.85" />
          <ellipse cx="130" cy="45" rx="50" ry="28" fill="white" fillOpacity="0.8" />
        </svg>
      </motion.div>

      {/* Rain drops */}
      {[40, 90, 150, 200].map((x, i) => (
        <motion.div
          key={x}
          style={{
            position: 'absolute', bottom: -20 - i * 8, left: `${(x / 300) * 100}%`,
            width: 2.5, height: 18, borderRadius: 99,
            background: 'rgba(56,189,248,0.7)',
          }}
          animate={{ y: [0, 30], opacity: [0.8, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.25, ease: 'easeIn' }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    query, setQuery, loading, error, current, forecast, search, online,
  } = useWeatherSearch();

  const {
    recentSearches, loadingRecent, isFavorite, getFavoriteId, addFavorite, removeFavorite,
  } = useFavorites();

  const [favoriteLoading, setFavoriteLoading] = useState(false);

  // Handle ?city= from URL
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
        await addFavorite({ city: current.city, country: current.country, lat: current.lat, lon: current.lon });
      }
    } finally {
      setFavoriteLoading(false);
    }
  };

  const handleSearch = useCallback((city) => {
    if (city) { setQuery(city); search(city); }
    else search();
  }, [search, setQuery]);

  const hasWeather = Boolean(current && !loading);

  return (
    <div className="space-y-6">

      {/* ── HERO SECTION (shown when no weather loaded yet) ───── */}
      <AnimatePresence>
        {!current && !loading && (
          <motion.section
            key="hero"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <div
                className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold"
                style={{ background: 'var(--accent-glow)', color: 'var(--text-accent)', border: '1px solid var(--glass-border)' }}
              >
                🌐 Live · Global · Free
              </div>
              <h1
                className="text-4xl font-black leading-tight md:text-6xl"
                style={{ color: 'var(--text-primary)', letterSpacing: '-0.03em' }}
              >
                Real-Time{' '}
                <span style={{ color: 'var(--text-accent)' }}>Weather</span>
                <br />Dashboard
              </h1>
              <p className="mx-auto mt-4 max-w-md text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Search any city worldwide for live conditions, 5-day forecasts, hourly trends, and air quality — beautifully presented.
              </p>
            </motion.div>

            {/* Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6, type: 'spring' }}
              className="my-8"
            >
              <HeroIllustration />
            </motion.div>

            {/* Popular cities */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="mb-8"
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                🌍 Popular Cities
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {POPULAR_CITIES.map((city, i) => (
                  <motion.button
                    key={city}
                    type="button"
                    onClick={() => handleSearch(city)}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.06, duration: 0.3 }}
                    whileHover={{ scale: 1.08, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-full px-4 py-2 text-sm font-medium transition-all"
                    style={{
                      background: 'var(--glass-bg)',
                      border: '1px solid var(--glass-border)',
                      color: 'var(--text-secondary)',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    {city}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Feature cards */}
            <motion.div
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              {FEATURES.map((f, i) => (
                <motion.div
                  key={f.title}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 22 }}
                  className="glass-panel rounded-2xl p-4 text-left"
                >
                  <div className="mb-2 text-3xl">{f.emoji}</div>
                  <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{f.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ── SEARCH BAR ───────────────────────────────────────── */}
      <section id="search-section">
        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmit={handleSearch}
          loading={loading}
          disabled={!online}
        />
        {!online && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-2 flex items-center gap-2 text-sm"
            style={{ color: '#f59e0b' }}
          >
            ⚠️ You appear to be offline. Weather data requires an internet connection.
          </motion.p>
        )}
      </section>

      {/* ── RECENT SEARCHES ──────────────────────────────────── */}
      <AnimatePresence>
        {(recentSearches.length > 0 || loadingRecent) && (
          <motion.section
            key="recent"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="glass-panel rounded-2xl p-4"
          >
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              🕐 Recent Searches
            </h2>
            <RecentSearchList
              items={recentSearches}
              loading={loadingRecent}
              onSelect={(city) => { setQuery(city); search(city); }}
            />
          </motion.section>
        )}
      </AnimatePresence>

      {/* ── LOADING SKELETONS ─────────────────────────────────── */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-5"
          >
            <WeatherSkeleton />
            <HourlySkeleton />
            <ForecastSkeleton />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── ERROR ─────────────────────────────────────────────── */}
      <AnimatePresence>
        {error && !loading && (
          <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <ErrorCard message={error} onRetry={() => search()} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── WEATHER RESULTS ───────────────────────────────────── */}
      <AnimatePresence>
        {hasWeather && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-5"
          >
            {/* Main weather card */}
            <WeatherCard
              weather={current}
              isFavorite={isFavorite(current.city, current.country)}
              onToggleFavorite={handleToggleFavorite}
              favoriteLoading={favoriteLoading}
            />

            {/* AQI card (shown if data present) */}
            <AQICard aqi={current.aqi} />

            {/* Hourly forecast */}
            {forecast?.hourly?.length > 0 && (
              <HourlyForecast hourly={forecast.hourly} />
            )}

            {/* 5-Day forecast */}
            {forecast?.daily?.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                id="five-day-forecast"
              >
                <h3
                  className="mb-3 text-base font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  📅 5-Day Forecast
                </h3>
                <motion.div
                  className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                >
                  {forecast.daily.map((day) => (
                    <ForecastCard key={day.date} day={day} />
                  ))}
                </motion.div>
              </motion.section>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
