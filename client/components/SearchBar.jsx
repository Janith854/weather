import { FiSearch } from 'react-icons/fi';

export default function SearchBar({ value, onChange, onSubmit, loading, disabled }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="search-glow glass-panel animate-fade-in-up flex w-full items-center gap-3 rounded-2xl px-4 py-3 transition"
    >
      <FiSearch className="shrink-0 text-xl text-white/80" aria-hidden />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search any city in the world..."
        className="w-full bg-transparent text-white placeholder:text-white/60 outline-none"
        aria-label="City search"
        disabled={disabled || loading}
      />
      <button
        type="submit"
        disabled={disabled || loading}
        className="rounded-xl bg-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}
