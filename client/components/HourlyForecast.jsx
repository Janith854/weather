const iconUrl = (icon) => `https://openweathermap.org/img/wn/${icon}@2x.png`;

export default function HourlyForecast({ hourly = [] }) {
  if (!hourly.length) return null;

  return (
    <section className="glass-panel animate-fade-in-up rounded-3xl p-5">
      <h3 className="mb-4 text-lg font-semibold text-white">Hourly Forecast</h3>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {hourly.map((slot) => {
          const timeLabel = new Date(slot.dt * 1000).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          });
          return (
            <article
              key={slot.dt}
              className="weather-card-hover min-w-[110px] rounded-2xl bg-white/10 p-3 text-center text-white"
            >
              <p className="text-xs text-white/75">{timeLabel}</p>
              <img
                src={iconUrl(slot.icon)}
                alt={slot.description}
                className="mx-auto my-1 h-12 w-12"
              />
              <p className="text-sm font-semibold">{Math.round(slot.temperature)}&deg;</p>
              <p className="text-xs capitalize text-white/70">{slot.description}</p>
              <p className="mt-1 text-[10px] text-white/60">
                Rain {Math.round((slot.pop ?? 0) * 100)}%
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
