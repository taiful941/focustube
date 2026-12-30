import { Link, useLocation } from 'react-router-dom';
import { PlayCircle } from 'lucide-react';

export function Header() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight text-[var(--color-text-primary)] transition hover:opacity-90"
        >
          <PlayCircle className="h-6 w-6 text-[var(--color-accent)]" aria-hidden="true" />
          <span>FocusTube</span>
        </Link>

        <nav className="flex items-center gap-1" aria-label="Main">
          <Link
            to="/"
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              isHome
                ? 'bg-[var(--color-bg-card)] text-[var(--color-text-primary)]'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            Home
          </Link>
          <a
            href="#recent"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-[var(--color-text-secondary)] transition hover:text-[var(--color-text-primary)]"
            onClick={(e) => {
              if (!isHome) return;
              e.preventDefault();
              document.getElementById('recent')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            History
          </a>
        </nav>
      </div>
    </header>
  );
}
