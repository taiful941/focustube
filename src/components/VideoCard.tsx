import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import type { RecentVideo } from '../types/video';

interface VideoCardProps {
  video: RecentVideo;
  onRemove: (videoId: string) => void;
}

export function VideoCard({ video, onRemove }: VideoCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-[var(--radius-app)] border border-[var(--color-border)] bg-[var(--color-bg-card)] transition hover:border-[var(--color-accent)]/50">
      <Link to={`/watch/${video.videoId}`} className="block">
        <div className="aspect-video overflow-hidden bg-[var(--color-bg-secondary)]">
          <img
            src={video.thumbnailUrl}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition group-hover:scale-[1.02]"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`;
            }}
          />
        </div>
        <div className="p-3">
          <h3 className="line-clamp-2 text-sm font-medium text-[var(--color-text-primary)]">
            {video.title || video.videoId}
          </h3>
        </div>
      </Link>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onRemove(video.videoId);
        }}
        className="absolute right-2 top-2 rounded-full bg-black/70 p-1.5 text-white opacity-0 transition group-hover:opacity-100 hover:bg-black/90 focus:opacity-100"
        aria-label={`Remove ${video.title || video.videoId} from history`}
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </article>
  );
}
