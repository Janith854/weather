export default function Footer() {
  return (
    <footer className="mt-10 pb-6 text-center text-sm text-white/80">
      <p>
        WeatherSphere &mdash; Powered by{' '}
        <a
          href="https://openweathermap.org"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2 hover:text-white"
        >
          OpenWeatherMap
        </a>
      </p>
      <p className="mt-1 text-white/60">&copy; {new Date().getFullYear()} WeatherSphere</p>
    </footer>
  );
}
