import { FiHeart, FiMapPin } from 'react-icons/fi';

const iconUrl = (icon) => `https://openweathermap.org/img/wn/${icon}@4x.png`;

const formatTime = (unixSeconds, timezoneOffset) => {
  const date = new Date((unixSeconds + timezoneOffset) * 1000);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const Stat = ({ label, value }) => (
  <div className="rounded-xl bg-white/10 px-3 py-2">
    <p className="text-xs text-white/70">{label}</p>
    <p className="text-sm font-semibold text-white">{value}</p>
  </div>
);

export default function WeatherCard({
  weather,
  isFavorite,
  onToggleFavorite,
  favoriteLoading,
}) {
  if (!weather) return null;

  const {
    city,
    country,
    description,
    icon,
    temperature,
    feelsLike,
    humidity,
    pressure,
    windSpeed,
    visibility,
    clouds,
    lat,
    lon,
    timezone,
    sunrise,
    sunset,
  } = weather;

  return (
    <section className="weather-card-hover glass-panel animate-fade-in-up rounded-3xl p-6 md:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-white/90">
            <FiMapPin aria-hidden />
            <h2 className="text-2xl font-bold text-white">
              {city}, {country}
            </h2>
          </div>
          <p className="mt-1 capitalize text-white/80">{description}</p>
          <p className="mt-4 text-5xl font-bold text-white md:text-6xl">
            {Math.round(temperature)}&deg;C
          </p>
          <p className="mt-1 text-white/80">Feels like {Math.round(feelsLike)}&deg;C</p>
          <button
            type="button"
            onClick={onToggleFavorite}
            disabled={favoriteLoading}
            className={`mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              isFavorite
                ? 'bg-rose-500/80 text-white hover:bg-rose-500'
                : 'bg-white/15 text-white hover:bg-white/25'
            } disabled:opacity-60`}
          >
            <FiHeart className={isFavorite ? 'fill-current' : ''} />
            {isFavorite ? 'Remove Favorite' : 'Add to Favorites'}
          </button>
        </div>

        <div className="flex flex-col items-center">
          <img
            src={iconUrl(icon)}
            alt={description}
            className="h-32 w-32 drop-shadow-lg md:h-40 md:w-40"
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <Stat label="Humidity" value={`${humidity}%`} />
        <Stat label="Pressure" value={`${pressure} hPa`} />
        <Stat label="Wind" value={`${windSpeed} m/s`} />
        <Stat label="Visibility" value={`${(visibility / 1000).toFixed(1)} km`} />
        <Stat label="Clouds" value={`${clouds}%`} />
        <Stat label="Timezone" value={`UTC${timezone >= 0 ? '+' : ''}${timezone / 3600}`} />
        <Stat label="Latitude" value={lat.toFixed(2)} />
        <Stat label="Longitude" value={lon.toFixed(2)} />
        <Stat label="Sunrise" value={formatTime(sunrise, timezone)} />
        <Stat label="Sunset" value={formatTime(sunset, timezone)} />
      </div>
    </section>
  );
}
