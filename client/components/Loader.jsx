import { motion } from 'framer-motion';

export default function Loader({ fullScreen = false, message = 'Loading…' }) {
  const content = (
    <div className="flex flex-col items-center gap-4">
      {/* Animated cloud icon */}
      <div className="relative flex h-20 w-20 items-center justify-center">
        {/* Outer ring pulse */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ background: 'var(--accent-glow)' }}
          animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Inner circle */}
        <motion.div
          className="flex h-14 w-14 items-center justify-center rounded-full"
          style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))', boxShadow: '0 8px 24px var(--accent-glow)' }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        >
          {/* Cloud SVG */}
          <svg viewBox="0 0 24 24" fill="white" width="28" height="28" aria-hidden>
            <path d="M12 2a7 7 0 0 1 6.9 5.9A5 5 0 0 1 21 17H7a5 5 0 0 1-.9-9.9A7 7 0 0 1 12 2z" />
          </svg>
        </motion.div>
      </div>

      {/* Brand */}
      <div className="text-center">
        <p className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
          Weather<span style={{ color: 'var(--text-accent)' }}>Sphere</span>
        </p>
        <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>{message}</p>
      </div>

      {/* Dots */}
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' }}
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center"
        style={{ background: 'var(--bg-primary)', backdropFilter: 'blur(24px)' }}
        role="status"
        aria-live="polite"
      >
        {content}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-14" role="status" aria-live="polite">
      {content}
    </div>
  );
}
