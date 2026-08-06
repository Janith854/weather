import { motion } from 'framer-motion';
import { FiHome, FiSearch } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, type: 'spring' }}
      className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center"
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="text-7xl"
      >
        🌪️
      </motion.div>

      <div>
        <h1
          className="text-5xl font-black"
          style={{ color: 'var(--text-primary)', letterSpacing: '-0.04em' }}
        >
          404
        </h1>
        <h2 className="mt-2 text-xl font-semibold" style={{ color: 'var(--text-secondary)' }}>
          Page Not Found
        </h2>
        <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
          Looks like this page got swept away by the wind. Let's get you back on track.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/">
          <motion.span
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
            style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))', boxShadow: '0 4px 14px var(--accent-glow)', display: 'inline-flex' }}
          >
            <FiHome size={14} />
            Back to Home
          </motion.span>
        </Link>
      </div>
    </motion.div>
  );
}
