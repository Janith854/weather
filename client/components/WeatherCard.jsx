import { motion } from 'framer-motion';
import {
  FiHeart, FiMapPin, FiWind, FiEye, FiThermometer,
  FiSunrise, FiSunset, FiCloud, FiNavigation, FiGlobe, FiActivity,
} from 'react-icons/fi';
import { WiBarometer, WiHumidity } from 'react-icons/wi';

const iconUrl = (icon) => `https://openweathermap.org/img/wn/${icon}@4x.png`;

const formatTime = (unixSeconds, timezoneOffset) => {
  const d = new Date((unixSeconds + timezoneOffset) * 1000);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });
};

const formatTimezone = (offset) => {
  const h = Math.abs(Math.floor(offset / 3600));
  const m = Math.abs((offset % 3600) / 60);
  const sign = offset >= 0 ? '+' : '-';
  return `UTC${sign}${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
};

function StatCard({ icon: Icon, label, value, accent = false }) {
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className="stat-card flex items-start gap-1.5 sm:gap-2.5 md:gap-3 min-w-0 overflow-hidden"
    >
      <div
        className="mt-0.5 flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg"
        style={{ background: accent ? 'var(--accent-glow)' : 'var(--glass-bg)', color: accent ? 'var(--accent)' : 'var(--text-muted)' }}
      >
        <Icon className="text-xs sm:text-sm md:text-base shrink-0" />
      </div>
      <div className="min-w-0 flex-1 overflow-hidden">
        <p className="text-[10px] sm:text-xs font-medium truncate" style={{ color: 'var(--text-muted)' }}>{label}</p>
        <p className="mt-0.5 text-xs sm:text-sm font-semibold leading-tight truncate sm:break-words" style={{ color: 'var(--text-primary)' }}>{value}</p>
      </div>
    </motion.div>
  );
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export default function WeatherCard({ weather, isFavorite, onToggleFavorite, favoriteLoading }) {
  if (!weather) return null;

  const {
    city, country, description, icon,
    temperature, feelsLike, humidity, pressure,
    windSpeed, visibility, clouds, lat, lon,
    timezone, sunrise, sunset,
  } = weather;

  const stats = [
    { icon: FiThermometer,  label: 'Feels Like',  value: `${Math.round(feelsLike)}°C`,                    accent: true },
    { icon: WiHumidity,     label: 'Humidity',    value: `${humidity}%` },
    { icon: WiBarometer,    label: 'Pressure',    value: `${pressure} hPa` },
    { icon: FiWind,         label: 'Wind Speed',  value: `${windSpeed} m/s` },
    { icon: FiEye,          label: 'Visibility',  value: `${(visibility / 1000).toFixed(1)} km` },
    { icon: FiCloud,        label: 'Cloud Cover', value: `${clouds}%` },
    { icon: FiSunrise,      label: 'Sunrise',     value: formatTime(sunrise, timezone) },
    { icon: FiSunset,       label: 'Sunset',      value: formatTime(sunset,  timezone) },
    { icon: FiGlobe,        label: 'Timezone',    value: formatTimezone(timezone) },
    { icon: FiNavigation,   label: 'Latitude',    value: `${lat.toFixed(3)}°` },
    { icon: FiNavigation,   label: 'Longitude',   value: `${lon.toFixed(3)}°` },
    { icon: FiActivity,     label: 'Country',     value: country },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
      className="glass-panel rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 md:p-8"
      id="weather-card"
    >
      {/* ── Top row: location + icon ── */}
      <div className="flex flex-col-reverse sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-6">
        {/* Left: city info + temp */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <FiMapPin size={16} className="shrink-0" style={{ color: 'var(--text-accent)' }} />
            <h2 className="text-base sm:text-xl font-bold truncate" style={{ color: 'var(--text-primary)' }}>
              {city}
              <span className="ml-1.5 sm:ml-2 text-xs sm:text-base font-medium" style={{ color: 'var(--text-muted)' }}>
                {country}
              </span>
            </h2>
          </div>

          <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm capitalize font-medium" style={{ color: 'var(--text-muted)' }}>
            {description}
          </p>

          {/* Big temperature */}
          <motion.p
            className="mt-2 sm:mt-5 font-black leading-none"
            style={{
              fontSize: 'clamp(2.75rem, 8vw, 6rem)',
              color: 'var(--text-primary)',
              letterSpacing: '-0.04em',
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {Math.round(temperature)}
            <span
              className="text-xl sm:text-3xl font-semibold"
              style={{ color: 'var(--text-muted)', verticalAlign: 'super', fontSize: 'clamp(1.25rem, 3.5vw, 2rem)' }}
            >
              °C
            </span>
          </motion.p>

          {/* Favorite button */}
          <motion.button
            type="button"
            onClick={onToggleFavorite}
            disabled={favoriteLoading}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.96 }}
            className={`mt-3.5 sm:mt-5 btn-base px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-bold gap-2 min-h-[38px] sm:min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
              isFavorite
                ? 'bg-gradient-to-r from-rose-500 via-rose-600 to-pink-600 text-white shadow-lg shadow-rose-500/30 border border-rose-400/40 focus-visible:ring-rose-500'
                : 'btn-glass text-slate-700 dark:text-slate-200 hover:border-rose-400 hover:text-rose-500 dark:hover:text-rose-400 focus-visible:ring-blue-500'
            }`}
            id="favorite-toggle-btn"
          >
            <motion.span
              animate={isFavorite ? { scale: [1, 1.35, 1] } : { scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-center"
            >
              <FiHeart className={isFavorite ? 'fill-current text-white' : ''} size={15} />
            </motion.span>
            <span>{isFavorite ? 'Remove Favorite' : 'Add to Favorites'}</span>
          </motion.button>
        </div>

        {/* Right: weather icon */}
        <motion.div
          className="flex flex-col items-center sm:items-end gap-1.5 sm:gap-2 shrink-0"
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
        >
          <img
            src={iconUrl(icon)}
            alt={description}
            className="h-28 w-28 sm:h-36 sm:w-36 md:h-44 md:w-44 drop-shadow-2xl object-contain"
            style={{ filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.25))' }}
          />
          <span
            className="rounded-full px-2.5 py-0.5 sm:px-3 sm:py-1 text-[11px] sm:text-xs font-semibold capitalize text-center"
            style={{ background: 'var(--accent-glow)', color: 'var(--text-accent)', border: '1px solid var(--glass-border)' }}
          >
            {description}
          </span>
        </motion.div>
      </div>

      {/* ── Divider ── */}
      <div className="my-4 sm:my-6 h-px" style={{ background: 'var(--glass-border)' }} />

      {/* ── Stats grid ── */}
      <motion.div
        className="grid grid-cols-2 gap-2 sm:gap-3 sm:grid-cols-3 lg:grid-cols-4"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {stats.map((s) => (
          <motion.div key={`${s.label}-${s.value}`} variants={itemVariants} className="min-w-0">
            <StatCard {...s} />
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
