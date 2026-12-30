import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Loader2 } from 'lucide-react';
import { extractVideoId } from '../utils/youtubeParser';
import { ErrorMessage } from './ErrorMessage';

interface UrlInputProps {
  initialValue?: string;
  autoFocus?: boolean;
}

export function UrlInput({ initialValue = '', autoFocus = false }: UrlInputProps) {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const trimmed = value.trim();
    if (!trimmed) {
      setError('Please enter a YouTube video URL.');
      return;
    }

    const videoId = extractVideoId(trimmed);
    if (!videoId) {
      // Distinguish domain vs format errors lightly
      try {
        const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
        const url = new URL(withProto);
        const host = url.hostname.toLowerCase();
        if (
          !host.includes('youtube.com') &&
          !host.includes('youtu.be')
        ) {
          setError('Only YouTube video links are supported.');
          return;
        }
      } catch {
        // fall through
      }
      setError('Invalid YouTube URL. Please check your link.');
      return;
    }

    setIsSubmitting(true);
    // Brief delay so the loading state is visible
    setTimeout(() => {
      navigate(`/watch/${videoId}`);
      setIsSubmitting(false);
    }, 150);
  }

  function handleClear() {
    setValue('');
    setError(null);
  }

  return (
    <div className="w-full max-w-2xl">
      <form onSubmit={handleSubmit} className="relative flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="relative flex-1">
          <label htmlFor="youtube-url" className="sr-only">
            YouTube video URL
          </label>
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
            <Search className="h-5 w-5 text-[var(--color-text-secondary)]" aria-hidden="true" />
          </div>
          <input
            id="youtube-url"
            type="url"
            inputMode="url"
            autoComplete="off"
            spellCheck={false}
            autoFocus={autoFocus}
            placeholder="Paste a YouTube URL…"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (error) setError(null);
            }}
            className="w-full rounded-[var(--radius-app)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] py-3.5 pl-11 pr-11 text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] transition focus:border-[var(--color-accent)] focus:outline-none focus:ring-1 focus:ring-[var(--color-accent)]"
            aria-invalid={!!error}
            aria-describedby={error ? 'url-error' : undefined}
          />
          {value && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              aria-label="Clear input"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-[52px] items-center justify-center gap-2 rounded-[var(--radius-app)] bg-[var(--color-accent)] px-6 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-hover)] disabled:opacity-60 sm:shrink-0"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Loading…
            </>
          ) : (
            'Watch'
          )}
        </button>
      </form>

      {error && (
        <div id="url-error" className="mt-3">
          <ErrorMessage message={error} onDismiss={() => setError(null)} />
        </div>
      )}
    </div>
  );
}
