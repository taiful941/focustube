
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { Header } from '../components/Header';
import { VideoPlayer } from '../components/VideoPlayer';
import { BreakTimer } from '../components/BreakTimer';
import { extractVideoId } from '../utils/youtubeParser';
import { ErrorMessage } from '../components/ErrorMessage';

export function Watch() {
  const { videoId: paramId } = useParams<{ videoId: string }>();
  const [title, setTitle] = useState('');

  const videoId = paramId && extractVideoId(paramId) ? paramId : null;

  if (!videoId) {
    return (
      <div className="min-h-screen bg-[var(--color-bg-primary)]">
        <Header />
        <main className="mx-auto max-w-3xl px-4 py-16">
          <ErrorMessage message="Invalid video ID. Please go back and enter a valid YouTube URL." />
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 text-sm text-[var(--color-accent)] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-4 flex items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-[var(--color-text-secondary)] transition hover:bg-[var(--color-bg-card)] hover:text-[var(--color-text-primary)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Home
          </Link>
        </div>

        <VideoPlayer videoId={videoId} onTitleChange={setTitle} />

        {title ? (
          <h1 className="mt-4 text-lg font-semibold text-[var(--color-text-primary)] sm:text-xl">
            {title}
          </h1>
        ) : (
          <p className="mt-4 text-sm text-[var(--color-text-secondary)]">
            Video ID: {videoId}
          </p>
        )}

        <BreakTimer />
      </main>
    </div>
  );
}
