import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiActivity } from 'react-icons/fi';

/* AQI level config */
const AQI_LEVELS = [
  { max: 50,  label: 'Good',            color: '#22c55e', bg: 'rgba(34,197,94,0.15)',   recommendation: 'Air quality is satisfactory. Outdoor activities are safe for everyone.' },
  { max: 100, label: 'Moderate',        color: '#eab308', bg: 'rgba(234,179,8,0.15)',    recommendation: 'Acceptable air quality. Unusually sensitive people may experience minor symptoms.' },
  { max: 150, label: 'Unhealthy (Sensitive)',color:'#f97316',bg:'rgba(249,115,22,0.15)',  recommendation: 'Sensitive groups may experience symptoms. General public is less likely to be affected.' },
  { max: 200, label: 'Unhealthy',       color: '#ef4444', bg: 'rgba(239,68,68,0.15)',    recommendation: 'Everyone may begin to experience health effects. Sensitive groups should avoid outdoor exertion.' },
  { max: 300, label: 'Very Unhealthy',  color: '#8b5cf6', bg: 'rgba(139,92,246,0.15)',   recommendation: 'Health alert: everyone may experience more serious health effects.' },
  { max: 500, label: 'Hazardous',       color: '#7f1d1d', bg: 'rgba(127,29,29,0.15)',    recommendation: 'Health warnings of emergency conditions. Everyone should avoid all outdoor activity.' },
];

function getAqiLevel(aqi) {
  return AQI_LEVELS.find((l) => aqi <= l.max) ?? AQI_LEVELS[AQI_LEVELS.length - 1];
}

export default function AQICard({ aqi }) {
  const [barWidth, setBarWidth] = useState(0);
  if (aqi == null) return null;

  const level = getAqiLevel(aqi);
  const pct = Math.min((aqi / 500) * 100, 100);

  // Animate bar after mount
  useEffect(() => {
    const t = setTimeout(() => setBarWidth(pct), 150);
    return () => clearTimeout(t);
  }, [pct]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="glass-panel rounded-3xl p-5 md:p-6"
      id="aqi-card"
    >
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl"
            style={{ background: level.bg, color: level.color }}
          >
            <FiActivity size={18} />
          </div>
          <div>
            <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
              Air Quality Index
            </h3>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Current conditions</p>
          </div>
        </div>

        {/* AQI value badge */}
        <div
          className="flex flex-col items-center rounded-2xl px-4 py-2"
          style={{ background: level.bg, border: `1px solid ${level.color}40` }}
        >
          <span className="text-2xl font-black leading-none" style={{ color: level.color }}>
            {aqi}
          </span>
          <span className="text-xs font-semibold" style={{ color: level.color }}>
            {level.label}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="aqi-bar mb-3">
        <div
          className="aqi-fill"
          style={{
            width: `${barWidth}%`,
            background: `linear-gradient(90deg, #22c55e, #eab308, #f97316, ${level.color})`,
          }}
        />
      </div>

      {/* Scale labels */}
      <div className="mb-4 flex justify-between text-[10px] font-medium" style={{ color: 'var(--text-muted)' }}>
        <span>Good</span>
        <span>Moderate</span>
        <span>Unhealthy</span>
        <span>Hazardous</span>
      </div>

      {/* Recommendation */}
      <div
        className="rounded-xl p-3"
        style={{ background: level.bg, border: `1px solid ${level.color}30` }}
      >
        <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          💡 {level.recommendation}
        </p>
      </div>
    </motion.section>
  );
}
