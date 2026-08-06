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
    <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-6">
      {/* Top row */}
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex-1 space-y-3">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-24" />
          <Skeleton style={{ height: 80, width: 180, borderRadius: 12 }} />
          <Skeleton className="h-10 w-36" />
        </div>
        <Skeleton style={{ width: 160, height: 160, borderRadius: '50%', flexShrink: 0 }} />
      </div>
      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <Skeleton key={i} style={{ height: 68, borderRadius: 14 }} />
        ))}
      </div>
    </div>
  );
}

/* ── Hourly Forecast Skeleton ── */
export function HourlySkeleton() {
  return (
    <div className="glass-panel rounded-3xl p-5 space-y-4">
      <Skeleton className="h-5 w-36" />
      <div className="flex gap-3 overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} style={{ minWidth: 100, height: 128, borderRadius: 16, flexShrink: 0 }} />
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
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} style={{ height: 180, borderRadius: 16 }} />
        ))}
      </div>
    </div>
  );
}

/* ── Search Skeleton ── */
export function SearchSkeleton() {
  return <Skeleton style={{ height: 56, borderRadius: 16, width: '100%' }} />;
}
