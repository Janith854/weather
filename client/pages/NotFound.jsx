import { Link } from 'react-router-dom';
import { FiCloudOff } from 'react-icons/fi';

export default function NotFound() {
  return (
    <section className="glass-panel mx-auto max-w-lg animate-fade-in-up rounded-3xl p-8 text-center text-white">
      <FiCloudOff className="mx-auto mb-4 text-5xl" aria-hidden />
      <h1 className="text-3xl font-bold">404</h1>
      <p className="mt-2 text-white/80">The page you are looking for does not exist.</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-xl bg-white/20 px-5 py-2 font-semibold hover:bg-white/30"
      >
        Back to Home
      </Link>
    </section>
  );
}
