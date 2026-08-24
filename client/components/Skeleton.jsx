/* Base shimmer skeleton block */
export default function Skeleton({ className = '', style = {} }) {
  return (
    <div
      className={`skeleton-shimmer rounded-2xl ${className}`}
      aria-hidden="true"
      style={style}
    />
  );
}

/* ── Weather Card Skeleton ── */
export function WeatherSkeleton() {
  return (
    <div className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6">
      {/* Top row */}
      <div className="flex flex-col-reverse sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-6">
        <div className="flex-1 space-y-3">
          <Skeleton className="h-5 w-40 max-w-full" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-16 sm:h-20 w-36 sm:w-44 rounded-xl" />
          <Skeleton className="h-9 sm:h-10 w-32 sm:w-36 rounded-xl" />
        </div>
        <Skeleton className="h-24 w-24 sm:h-32 sm:w-32 md:h-36 md:w-36 rounded-full shrink-0 mx-auto sm:mx-0" />
      </div>
      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <Skeleton key={i} className="h-14 sm:h-16 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

/* ── Hourly Forecast Skeleton ── */
export function HourlySkeleton() {
  return (
    <div className="glass-panel rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 space-y-3 sm:space-y-4">
      <Skeleton className="h-5 w-36" />
      <div className="flex gap-2 sm:gap-3 overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="min-w-[88px] sm:min-w-[96px] h-28 sm:h-32 rounded-2xl shrink-0" />
        ))}
      </div>
    </div>
  );
}

/* ── 5-Day Forecast Skeleton ── */
export function ForecastSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-5 w-28" />
      <div className="grid gap-2.5 sm:gap-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-40 sm:h-44 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

/* ── Search Skeleton ── */
export function SearchSkeleton() {
  return <Skeleton style={{ height: 56, borderRadius: 16, width: '100%' }} />;
}
