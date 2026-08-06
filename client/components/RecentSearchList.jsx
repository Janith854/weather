import { FiClock } from 'react-icons/fi';

export default function RecentSearchList({ items, loading, onSelect }) {
  if (loading) {
    return <p className="text-sm text-white/75">Loading recent searches...</p>;
  }

  if (!items.length) {
    return (
      <p className="text-sm text-white/75">Recent searches will appear here after you search.</p>
    );
  }

  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={`${item.city}-${item.country}`}>
          <button
            type="button"
            onClick={() => onSelect(item.city)}
            className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-sm text-white transition hover:bg-white/25"
          >
            <FiClock className="text-xs opacity-80" aria-hidden />
            {item.city}, {item.country}
          </button>
        </li>
      ))}
    </ul>
  );
}
