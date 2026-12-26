import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
        Error 404
      </p>
      <h1 className="mt-3 font-display text-6xl sm:text-7xl font-bold gradient-text">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm sm:text-base text-slate-600 dark:text-slate-400">
        The page you are looking for might have been moved or doesn&apos;t exist.
      </p>
      <Link to="/" className="btn-primary mt-8">
        <Home className="h-4 w-4" />
        Back to Home
      </Link>
    </main>
  );
}
