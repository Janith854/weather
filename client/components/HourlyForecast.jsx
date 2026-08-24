import { motion } from 'framer-motion';
import { FiDroplet } from 'react-icons/fi';

const iconUrl = (icon) => `https://openweathermap.org/img/wn/${icon}@2x.png`;

export default function HourlyForecast({ hourly = [] }) {
  if (!hourly.length) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      className="glass-panel rounded-2xl sm:rounded-3xl p-3.5 sm:p-5"
      id="hourly-forecast"
    >
      <h3 className="mb-3 sm:mb-4 text-sm sm:text-base font-bold" style={{ color: 'var(--text-primary)' }}>
        Hourly Forecast
      </h3>

      {/* Scrollable row */}
      <div className="no-scrollbar flex gap-2 sm:gap-3 overflow-x-auto pb-1.5 pt-0.5 touch-pan-x" style={{ WebkitOverflowScrolling: 'touch' }}>
        {hourly.map((slot, idx) => {
          const timeLabel = new Date(slot.dt * 1000).toLocaleTimeString([], {
            hour: '2-digit', minute: '2-digit',
          });
          const pop = Math.round((slot.pop ?? 0) * 100);

          return (
            <motion.article
              key={slot.dt}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              whileHover={{ y: -6, scale: 1.04 }}
              style={{
                minWidth: 92,
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                borderRadius: 14,
                padding: '10px 8px',
                textAlign: 'center',
                cursor: 'default',
                flexShrink: 0,
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                transition: 'box-shadow 0.25s ease',
              }}
              onHoverStart={(e) => {
                e.target.style && (e.target.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)');
              }}
            >
              {/* Time */}
              <p className="text-[11px] sm:text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                {timeLabel}
              </p>

              {/* Icon */}
              <img
                src={iconUrl(slot.icon)}
                alt={slot.description}
                style={{ width: 42, height: 42, margin: '2px auto', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.2))' }}
              />

              {/* Temp */}
              <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                {Math.round(slot.temperature)}°
              </p>

              {/* Description */}
              <p className="mt-0.5 text-[10px] capitalize leading-tight" style={{ color: 'var(--text-muted)' }}>
                {slot.description}
              </p>

              {/* Rain */}
              {pop > 0 && (
                <div
                  className="mx-auto mt-2 flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
                  style={{ background: 'rgba(56,189,248,0.15)', color: '#38bdf8' }}
                >
                  <FiDroplet size={9} />
                  {pop}%
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </motion.section>
  );
}
