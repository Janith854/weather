import { motion } from 'framer-motion';
import { FiDroplet, FiWind } from 'react-icons/fi';

const iconUrl = (icon) => `https://openweathermap.org/img/wn/${icon}@2x.png`;

const containerVariants = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

export default function ForecastCard({ day }) {
  const dateLabel = new Date(`${day.date}T12:00:00`).toLocaleDateString(undefined, {
    weekday: 'short', month: 'short', day: 'numeric',
  });

  const popPercent = Math.round((day.pop ?? 0) * 100);

  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -6, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 350, damping: 22 }}
      className="glass-panel rounded-2xl p-4 text-center"
      id={`forecast-card-${day.date}`}
    >
      {/* Date */}
      <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
        {dateLabel}
      </p>

      {/* Icon */}
      <img
        src={iconUrl(day.icon)}
        alt={day.description}
        className="mx-auto my-2 h-14 w-14 drop-shadow-lg"
      />

      {/* Description */}
      <p className="capitalize text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
        {day.description}
      </p>

      {/* Temperature */}
      <p className="mt-2 text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
        {Math.round(day.tempMax)}°
        <span className="text-sm font-normal" style={{ color: 'var(--text-muted)' }}>
          {' '}/ {Math.round(day.tempMin)}°
        </span>
      </p>

      {/* Divider */}
      <div className="my-2 h-px" style={{ background: 'var(--glass-border)' }} />

      {/* Humidity + Wind + Rain */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
          <FiDroplet size={11} />
          <span>{day.humidity}% humidity</span>
        </div>
        {day.windSpeed != null && (
          <div className="flex items-center justify-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
            <FiWind size={11} />
            <span>{day.windSpeed} m/s</span>
          </div>
        )}
        {popPercent > 0 && (
          <div
            className="mx-auto mt-1 rounded-full px-2.5 py-0.5 text-xs font-semibold"
            style={{ background: 'rgba(56,189,248,0.18)', color: '#38bdf8', border: '1px solid rgba(56,189,248,0.3)' }}
          >
            🌧 {popPercent}%
          </div>
        )}
      </div>
    </motion.article>
  );
}

export { containerVariants };
