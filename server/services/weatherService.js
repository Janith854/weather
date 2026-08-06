import {
  fetchCurrentWeather,
  fetchForecast,
} from './openWeatherService.js';

const formatTime = (unix, timezoneOffset) => {
  const date = new Date((unix + timezoneOffset) * 1000);
  return date.toISOString();
};

const normalizeCurrent = (data) => ({
  city: data.name,
  country: data.sys.country,
  lat: data.coord.lat,
  lon: data.coord.lon,
  timezone: data.timezone,
  temperature: data.main.temp,
  feelsLike: data.main.feels_like,
  humidity: data.main.humidity,
  pressure: data.main.pressure,
  windSpeed: data.wind.speed,
  visibility: data.visibility,
  clouds: data.clouds.all,
  description: data.weather[0]?.description ?? '',
  icon: data.weather[0]?.icon ?? '01d',
  sunrise: data.sys.sunrise,
  sunset: data.sys.sunset,
  sunriseISO: formatTime(data.sys.sunrise, data.timezone),
  sunsetISO: formatTime(data.sys.sunset, data.timezone),
});

const pickDailyForecast = (list, timezoneOffset) => {
  const byDay = new Map();

  for (const item of list) {
    const localDate = new Date((item.dt + timezoneOffset) * 1000);
    const dayKey = localDate.toISOString().slice(0, 10);

    if (!byDay.has(dayKey)) {
      byDay.set(dayKey, {
        date: dayKey,
        dt: item.dt,
        tempMin: item.main.temp_min,
        tempMax: item.main.temp_max,
        humidity: item.main.humidity,
        description: item.weather[0]?.description ?? '',
        icon: item.weather[0]?.icon ?? '01d',
      });
    } else {
      const existing = byDay.get(dayKey);
      existing.tempMin = Math.min(existing.tempMin, item.main.temp_min);
      existing.tempMax = Math.max(existing.tempMax, item.main.temp_max);
    }
  }

  return Array.from(byDay.values()).slice(0, 5);
};

const normalizeHourly = (list) =>
  list.slice(0, 8).map((item) => ({
    dt: item.dt,
    time: new Date(item.dt * 1000).toISOString(),
    temperature: item.main.temp,
    description: item.weather[0]?.description ?? '',
    icon: item.weather[0]?.icon ?? '01d',
    pop: item.pop ?? 0,
  }));

export const getCurrentWeather = async (city) => {
  const raw = await fetchCurrentWeather(city);
  return normalizeCurrent(raw);
};

export const getForecast = async (city) => {
  const raw = await fetchForecast(city);
  const timezone = raw.city.timezone;

  return {
    city: raw.city.name,
    country: raw.city.country,
    lat: raw.city.coord.lat,
    lon: raw.city.coord.lon,
    timezone,
    daily: pickDailyForecast(raw.list, timezone),
    hourly: normalizeHourly(raw.list),
    list: raw.list.map((item) => ({
      dt: item.dt,
      temp: item.main.temp,
      tempMin: item.main.temp_min,
      tempMax: item.main.temp_max,
      description: item.weather[0]?.description,
      icon: item.weather[0]?.icon,
    })),
  };
};
