import { useCallback, useState } from 'react';
import { fetchCurrentWeather, fetchForecast } from '../services/weatherApi.js';
import { useFavorites } from '../context/FavoritesContext.jsx';
import { useOnlineStatus } from './useOnlineStatus.js';
import { useToast } from '../context/ToastContext.jsx';
import { useWeatherTheme, getWeatherTheme } from '../context/WeatherContext.jsx';

export function useWeatherSearch() {
  const online = useOnlineStatus();
  const toast = useToast();
  const { recordRecentSearch } = useFavorites();
  const { setWeatherTheme } = useWeatherTheme();

  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState(null);

  const search = useCallback(
    async (cityInput) => {
      const city = (cityInput ?? query).trim();
      if (!city) {
        setError('Please enter a city name');
        return;
      }

      if (!online) {
        const msg = 'You are offline. Check your connection and try again.';
        setError(msg);
        toast.error(msg);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const [weatherData, forecastData] = await Promise.all([
          fetchCurrentWeather(city),
          fetchForecast(city),
        ]);

        setCurrent(weatherData);
        setForecast(forecastData);
        setQuery(weatherData.city);

        // Update the animated background theme
        const theme = getWeatherTheme(weatherData.weatherMain ?? weatherData.description, weatherData.icon);
        setWeatherTheme(theme);

        await recordRecentSearch({
          city: weatherData.city,
          country: weatherData.country,
        });
      } catch (err) {
        setCurrent(null);
        setForecast(null);
        setError(err.message);
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    },
    [query, online, recordRecentSearch, toast, setWeatherTheme]
  );

  return {
    query,
    setQuery,
    loading,
    error,
    current,
    forecast,
    search,
    online,
  };
}
