import { useWeatherTheme } from '../context/WeatherContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

/* ─── Particle configs ─────────────────────────────────── */
const RAIN_DROPS = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: `${Math.random() * 2}s`,
  duration: `${0.6 + Math.random() * 0.8}s`,
  opacity: 0.35 + Math.random() * 0.45,
}));

const SNOW_FLAKES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: `${Math.random() * 5}s`,
  duration: `${4 + Math.random() * 6}s`,
  size: `${4 + Math.random() * 6}px`,
  opacity: 0.4 + Math.random() * 0.5,
}));

const STARS = Array.from({ length: 70 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 60}%`,
  delay: `${Math.random() * 4}s`,
  duration: `${1.5 + Math.random() * 3}s`,
  size: `${1 + Math.random() * 2.5}px`,
}));

/* ─── Cloud SVG layer ─────────────────────────────────── */
function CloudLayer({ className = '', style = {}, opacity = 1, blur = 0 }) {
  return (
    <div
      className={className}
      style={{
        position: 'absolute',
        filter: blur ? `blur(${blur}px)` : undefined,
        opacity,
        ...style,
      }}
    >
      <svg viewBox="0 0 400 120" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        <ellipse cx="200" cy="80" rx="180" ry="50" fill="currentColor" />
        <ellipse cx="120" cy="65" rx="100" ry="45" fill="currentColor" />
        <ellipse cx="280" cy="70" rx="90" ry="38" fill="currentColor" />
        <ellipse cx="200" cy="55" rx="120" ry="40" fill="currentColor" />
      </svg>
    </div>
  );
}

/* ─── Sun element ─────────────────────────────────────── */
function SunElement() {
  return (
    <div style={{ position: 'absolute', top: '8%', right: '12%', width: 120, height: 120 }}>
      <div style={{
        position: 'absolute', inset: -20,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(251,191,36,0.4) 0%, transparent 70%)',
        animation: 'glowPulse 3s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', inset: 10,
        borderRadius: '50%',
        background: 'radial-gradient(circle, #fef08a 30%, #fbbf24 70%, #fb923c 100%)',
        boxShadow: '0 0 40px rgba(251,191,36,0.5)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        borderRadius: '50%',
        border: '3px dashed rgba(251,191,36,0.3)',
        animation: 'sunRotate 20s linear infinite',
      }} />
    </div>
  );
}

/* ─── Moon element ────────────────────────────────────── */
function MoonElement() {
  return (
    <div style={{ position: 'absolute', top: '8%', right: '14%', width: 80, height: 80 }}>
      <div style={{
        position: 'absolute', inset: -15,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(148,163,184,0.25) 0%, transparent 70%)',
        animation: 'glowPulse 4s ease-in-out infinite',
      }} />
      <div style={{
        width: 80, height: 80, borderRadius: '50%',
        background: 'radial-gradient(circle at 35% 35%, #f1f5f9, #94a3b8)',
        boxShadow: '0 0 30px rgba(148,163,184,0.4)',
        position: 'relative',
      }}>
        <div style={{ position: 'absolute', top: 18, left: 18, width: 12, height: 12, borderRadius: '50%', background: 'rgba(71,85,105,0.3)' }} />
        <div style={{ position: 'absolute', top: 42, left: 36, width: 8, height: 8, borderRadius: '50%', background: 'rgba(71,85,105,0.2)' }} />
      </div>
    </div>
  );
}

export default function WeatherBackground() {
  const { weatherTheme } = useWeatherTheme();
  const { isDark } = useTheme();

  const weather = weatherTheme || 'sunny';

  /* 
   * INDEPENDENT GRADIENT PALETTES
   * Light Mode ALWAYS maintains light, bright sky backgrounds.
   * Dark Mode ALWAYS maintains navy, dark slate backgrounds.
   */
  const lightGradients = {
    sunny:        'linear-gradient(170deg, #bae6fd 0%, #e0f2fe 45%, #fef9c3 100%)',
    cloudy:       'linear-gradient(170deg, #dbeafe 0%, #e2e8f0 50%, #f1f5f9 100%)',
    rainy:        'linear-gradient(170deg, #cbd5e1 0%, #dbeafe 50%, #e0f2fe 100%)',
    thunderstorm: 'linear-gradient(170deg, #94a3b8 0%, #cbd5e1 50%, #e2e8f0 100%)',
    snow:         'linear-gradient(170deg, #e0f2fe 0%, #f0f9ff 50%, #ffffff 100%)',
    night:        'linear-gradient(170deg, #7dd3fc 0%, #93c5fd 50%, #c084fc 100%)',
    mist:         'linear-gradient(170deg, #e2e8f0 0%, #f1f5f9 50%, #ffffff 100%)',
  };

  const darkGradients = {
    sunny:        'linear-gradient(170deg, #0f172a 0%, #1e293b 50%, #0c1a2e 100%)',
    cloudy:       'linear-gradient(170deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
    rainy:        'linear-gradient(170deg, #0f172a 0%, #1e3a5f 50%, #1e293b 100%)',
    thunderstorm: 'linear-gradient(170deg, #1e1b4b 0%, #312e81 40%, #0f172a 100%)',
    snow:         'linear-gradient(170deg, #0f172a 0%, #1e293b 50%, #1e3a5f 100%)',
    night:        'linear-gradient(170deg, #020617 0%, #0f172a 50%, #1e293b 100%)',
    mist:         'linear-gradient(170deg, #1e293b 0%, #0f172a 50%, #334155 100%)',
  };

  const backgroundGradient = isDark
    ? (darkGradients[weather] || darkGradients.sunny)
    : (lightGradients[weather] || lightGradients.sunny);

  const cloudColor = isDark
    ? 'rgba(30, 41, 59, 0.7)'
    : 'rgba(255, 255, 255, 0.85)';

  const rainColor = isDark
    ? 'rgba(148, 163, 184, 0.7)'
    : 'rgba(59, 130, 246, 0.6)';

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        overflow: 'hidden',
        background: backgroundGradient,
        transition: 'background 1.2s ease',
      }}
    >
      {/* ── SUNNY ─────────────────────────────────── */}
      {weather === 'sunny' && (
        <>
          <SunElement />
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} style={{
              position: 'absolute',
              left: `${10 + i * 8}%`,
              top: `${15 + (i % 4) * 15}%`,
              width: `${4 + (i % 3) * 3}px`,
              height: `${4 + (i % 3) * 3}px`,
              borderRadius: '50%',
              background: 'rgba(251,191,36,0.6)',
              animation: `pulse-soft ${1.5 + i * 0.3}s ease-in-out infinite`,
              animationDelay: `${i * 0.2}s`,
            }} />
          ))}
          <CloudLayer className="animate-cloud-left"  style={{ bottom: '20%', left: '-5%', width: '45%', height: 120, color: cloudColor }} opacity={0.85} />
          <CloudLayer className="animate-cloud-right" style={{ bottom: '8%', right: '-8%', width: '40%', height: 100, color: cloudColor }} opacity={0.7} blur={1} />
        </>
      )}

      {/* ── CLOUDY ─────────────────────────────────── */}
      {weather === 'cloudy' && (
        <>
          <CloudLayer className="animate-cloud-left"  style={{ top: '5%',  left: '-10%', width: '60%', height: 180, color: cloudColor }} opacity={0.85} />
          <CloudLayer className="animate-cloud-right" style={{ top: '15%', right: '-15%', width: '55%', height: 160, color: isDark ? 'rgba(51,65,85,0.7)' : 'rgba(203,213,225,0.8)' }} opacity={0.7} blur={1} />
          <CloudLayer className="animate-cloud-float" style={{ top: '35%', left: '10%', width: '50%', height: 140, color: cloudColor }} opacity={0.6} blur={2} />
        </>
      )}

      {/* ── RAINY ─────────────────────────────────── */}
      {weather === 'rainy' && (
        <>
          <CloudLayer style={{ top: '-5%', left: '-15%', width: '75%', height: 200, color: cloudColor }} opacity={0.9} />
          <CloudLayer style={{ top: '0%', right: '-20%', width: '65%', height: 180, color: isDark ? 'rgba(15,23,42,0.8)' : 'rgba(148,163,184,0.7)' }} opacity={0.8} blur={2} />
          {RAIN_DROPS.map((d) => (
            <div key={d.id} style={{
              position: 'absolute',
              left: d.left,
              top: 0,
              width: 1.8,
              height: 18,
              background: rainColor,
              borderRadius: 99,
              animation: `rainDrop ${d.duration} linear infinite`,
              animationDelay: d.delay,
              opacity: d.opacity,
            }} />
          ))}
        </>
      )}

      {/* ── THUNDERSTORM ─────────────────────────────── */}
      {weather === 'thunderstorm' && (
        <>
          <CloudLayer style={{ top: '-8%', left: '-20%', width: '80%', height: 220, color: cloudColor }} opacity={0.9} />
          <CloudLayer style={{ top: '5%',  right: '-25%', width: '70%', height: 200, color: isDark ? 'rgba(30,27,75,0.85)' : 'rgba(100,116,139,0.8)' }} opacity={0.85} blur={2} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'rgba(167,139,250,0.15)',
            animation: 'lightning 4s ease-in-out infinite',
          }} />
          {RAIN_DROPS.slice(0, 40).map((d) => (
            <div key={d.id} style={{
              position: 'absolute', left: d.left, top: 0,
              width: 1.8, height: 20,
              background: rainColor,
              borderRadius: 99,
              animation: `rainDrop ${parseFloat(d.duration) * 0.7}s linear infinite`,
              animationDelay: d.delay,
              opacity: d.opacity,
            }} />
          ))}
        </>
      )}

      {/* ── SNOW ─────────────────────────────────────── */}
      {weather === 'snow' && (
        <>
          <CloudLayer style={{ top: '-5%', left: '-10%', width: '65%', height: 180, color: cloudColor }} opacity={0.8} />
          {SNOW_FLAKES.map((f) => (
            <div key={f.id} style={{
              position: 'absolute',
              left: f.left,
              top: -20,
              width: f.size, height: f.size,
              borderRadius: '50%',
              background: isDark ? 'rgba(255,255,255,0.9)' : 'rgba(59,130,246,0.7)',
              boxShadow: '0 0 4px rgba(186,230,253,0.8)',
              animation: `snowFall ${f.duration} linear infinite`,
              animationDelay: f.delay,
              opacity: f.opacity,
            }} />
          ))}
        </>
      )}

      {/* ── NIGHT ─────────────────────────────────────── */}
      {weather === 'night' && (
        <>
          <MoonElement />
          {STARS.map((s) => (
            <div key={s.id} style={{
              position: 'absolute',
              left: s.left, top: s.top,
              width: s.size, height: s.size,
              borderRadius: '50%',
              background: isDark ? '#f1f5f9' : '#ffffff',
              animation: `twinkle ${s.duration} ease-in-out infinite`,
              animationDelay: s.delay,
            }} />
          ))}
          <CloudLayer style={{ bottom: '20%', left: '-5%', width: '40%', height: 120, color: cloudColor }} opacity={0.6} blur={2} />
        </>
      )}

      {/* ── MIST / FOG ─────────────────────────────────── */}
      {weather === 'mist' && (
        <>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{
              position: 'absolute',
              left: '-10%', right: '-10%',
              top: `${15 + i * 18}%`,
              height: '25%',
              background: isDark ? `rgba(148,163,184,${0.2 + i * 0.05})` : `rgba(203,213,225,${0.4 + i * 0.05})`,
              filter: `blur(${12 + i * 6}px)`,
              animation: `fogDrift ${8 + i * 3}s ease-in-out infinite`,
              animationDelay: `${i * 1.5}s`,
            }} />
          ))}
        </>
      )}

      {/* ── VIGNETTE ─────────────────────────────── */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.08) 100%)',
        pointerEvents: 'none',
      }} />
    </div>
  );
}
