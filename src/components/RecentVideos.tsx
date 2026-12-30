import { useCallback, useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import type { RecentVideo } from '../types/video';
import { getRecentVideos, removeRecentVideo, clearRecentVideos } from '../utils/storage';
import { VideoCard } from './VideoCard';

export function RecentVideos() {
  const [videos, setVideos] = useState<RecentVideo[]>([]);

  const refresh = useCallback(() => {
    setVideos(getRecentVideos());
  }, []);

  useEffect(() => {
    refresh();
    // Refresh when storage changes from other tabs
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'focustube_recent_videos') refresh();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [refresh]);

  // Also refresh on focus (in case same-tab navigation updated storage)
  useEffect(() => {
    const onFocus = () => refresh();
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [refresh]);

  function handleRemove(videoId: string) {
    setVideos(removeRecentVideo(videoId));
  }

  function handleClear() {
    clearRecentVideos();
    setVideos([]);
  }

  if (videos.length === 0) {
    return (
      <section id="recent" className="mt-12">
        <h2 className="mb-4 text-lg font-semibold text-[var(--color-text-primary)]">
          Recent videos
        </h2>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Videos you watch will appear here. History is stored only on this device.
        </p>
      </section>
    );
  }

  return (
    <section id="recent" className="mt-12">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">
          Recent videos
        </h2>
        <button
          type="button"
          onClick={handleClear}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] transition hover:bg-[var(--color-bg-card)] hover:text-[var(--color-text-primary)]"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Clear all
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {videos.map((video) => (
          <VideoCard key={video.videoId} video={video} onRemove={handleRemove} />
        ))}
      </div>
    </section>
  );
}
