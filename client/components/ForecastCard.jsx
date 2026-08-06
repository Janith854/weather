const iconUrl = (icon) => `https://openweathermap.org/img/wn/${icon}@2x.png`;

export default function ForecastCard({ day }) {
  const dateLabel = new Date(`${day.date}T12:00:00`).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <article className="weather-card-hover glass-panel animate-fade-in-up rounded-2xl p-4 text-center text-white">
      <p className="text-sm font-medium text-white/85">{dateLabel}</p>
      <img
        src={iconUrl(day.icon)}
        alt={day.description}
        className="mx-auto my-2 h-16 w-16"
      />
      <p className="capitalize text-xs text-white/75">{day.description}</p>
      <p className="mt-2 text-lg font-bold">
        {Math.round(day.tempMax)}&deg;
        <span className="text-sm font-normal text-white/70">
          {' '}
          / {Math.round(day.tempMin)}&deg;
        </span>
      </p>
      <p className="mt-1 text-xs text-white/65">Humidity {day.humidity}%</p>
    </article>
  );
}
