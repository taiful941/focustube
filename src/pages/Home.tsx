import { Header } from '../components/Header';
import { UrlInput } from '../components/UrlInput';
import { RecentVideos } from '../components/RecentVideos';

export function Home() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
        <div className="flex flex-col items-center text-center">
          <h1 className="max-w-xl text-3xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
            Watch YouTube without the noise
          </h1>
          <p className="mt-3 max-w-lg text-[var(--color-text-secondary)]">
            Paste a link, hit Watch, and focus on the video. No recommendations, no comments, no autoplay next.
          </p>

          <div className="mt-8 w-full flex justify-center">
            <UrlInput autoFocus />
          </div>
        </div>

        <RecentVideos />
      </main>
    </div>
  );
}
