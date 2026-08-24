import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiX } from 'react-icons/fi';

const POPULAR_CITIES = [
  'London', 'Tokyo', 'New York', 'Paris', 'Sydney',
  'Dubai', 'Singapore', 'Toronto', 'Berlin', 'Mumbai',
];

export default function SearchBar({ value, onChange, onSubmit, loading, disabled }) {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
    setFocused(false);
    inputRef.current?.blur();
  };

  const handleClear = () => {
    onChange('');
    inputRef.current?.focus();
  };

  const handleCityClick = (city) => {
    onChange(city);
    onSubmit(city);
    setFocused(false);
    inputRef.current?.blur();
  };

  // close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setFocused(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className="relative w-full">
      {/* Main search bar */}
      <motion.form
        onSubmit={handleSubmit}
        initial={false}
        animate={focused ? { scale: 1.005 } : { scale: 1 }}
        transition={{ duration: 0.2 }}
        className="search-bar-form search-glow glass-panel flex w-full items-center gap-2 sm:gap-3 rounded-2xl px-3.5 py-3 sm:px-5 sm:py-4 transition-all"
        style={{ border: focused ? '1px solid var(--accent)' : '1px solid var(--glass-border)' }}
      >
        {/* Search icon / spinner */}
        <div style={{ color: focused ? 'var(--accent)' : 'var(--text-muted)', flexShrink: 0, transition: 'color 0.2s' }}>
          {loading
            ? <div className="animate-spin" style={{ width: 18, height: 18, border: '2.5px solid var(--glass-border)', borderTopColor: 'var(--accent)', borderRadius: '50%' }} />
            : <FiSearch className="text-lg sm:text-xl" />
          }
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          placeholder="Search any city worldwide…"
          className="search-bar-input min-w-0 flex-1 bg-transparent text-sm sm:text-base font-medium outline-none placeholder:font-normal placeholder:text-xs sm:placeholder:text-sm md:placeholder:text-base"
          style={{ color: 'var(--text-primary)', caretColor: 'var(--accent)' }}
          aria-label="City search"
          disabled={disabled || loading}
          id="city-search-input"
        />

        {/* Clear button */}
        <AnimatePresence>
          {value && (
            <motion.button
              type="button"
              onClick={handleClear}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.15 }}
              className="shrink-0 rounded-full p-1 transition-colors"
              style={{ color: 'var(--text-muted)' }}
              aria-label="Clear search"
            >
              <FiX className="text-sm sm:text-base" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Submit */}
        <motion.button
          type="submit"
          disabled={disabled || loading}
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.04 }}
          className="search-submit-btn shrink-0 rounded-xl px-3.5 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-60"
          style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))', boxShadow: '0 4px 14px var(--accent-glow)' }}
          id="search-submit-btn"
        >
          {loading ? 'Searching…' : 'Search'}
        </motion.button>
      </motion.form>

      {/* Popular cities dropdown */}
      <AnimatePresence>
        {focused && !value && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="glass-panel absolute left-0 right-0 top-full z-50 mt-2 max-h-60 overflow-y-auto rounded-2xl p-3 sm:p-4 shadow-xl"
            id="popular-cities-dropdown"
          >
            <p className="mb-2 sm:mb-3 text-[11px] sm:text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              🌍 Popular Cities
            </p>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {POPULAR_CITIES.map((city) => (
                <motion.button
                  key={city}
                  type="button"
                  onClick={() => handleCityClick(city)}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-full px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-medium transition-all"
                  style={{
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {city}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
