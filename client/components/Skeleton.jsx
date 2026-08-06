export default function Skeleton({ className = '' }) {
  return (
    <div
      className={`skeleton-shimmer glass-panel rounded-2xl ${className}`}
      aria-hidden
    />
  );
}

export function WeatherSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-64 w-full" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-36" />
        ))}
      </div>
    </div>
  );
}
