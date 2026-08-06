import { createContext, useContext, useMemo, useState } from 'react';

const WeatherConditionContext = createContext(null);

/**
 * Maps OpenWeatherMap condition codes / main strings to our theme keys.
 */
export function getWeatherTheme(main = '', icon = '') {
  const m = main.toLowerCase();
  const isNight = icon?.endsWith('n');

  if (isNight) return 'night';
  if (m.includes('thunder')) return 'thunderstorm';
  if (m.includes('drizzle') || m.includes('rain')) return 'rainy';
  if (m.includes('snow') || m.includes('sleet')) return 'snow';
  if (m.includes('mist') || m.includes('fog') || m.includes('haze') || m.includes('smoke')) return 'mist';
  if (m.includes('cloud')) return 'cloudy';
  if (m.includes('clear')) return 'sunny';
  return 'cloudy';
}

export function WeatherProvider({ children }) {
  const [weatherTheme, setWeatherTheme] = useState('sunny');
  const [weatherMain, setWeatherMain] = useState('');

  const value = useMemo(
    () => ({ weatherTheme, setWeatherTheme, weatherMain, setWeatherMain }),
    [weatherTheme, setWeatherTheme, weatherMain, setWeatherMain]
  );

  return (
    <WeatherConditionContext.Provider value={value}>
      {children}
    </WeatherConditionContext.Provider>
  );
}

export const useWeatherTheme = () => {
  const ctx = useContext(WeatherConditionContext);
  if (!ctx) throw new Error('useWeatherTheme must be used within WeatherProvider');
  return ctx;
};
