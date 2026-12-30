import type { RecentVideo } from '../types/video';

const STORAGE_KEY = 'focustube_recent_videos';
const MAX_ENTRIES = 20;

function isStorageAvailable(): boolean {
  try {
    const test = '__focustube_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

export function getRecentVideos(): RecentVideo[] {
  if (!isStorageAvailable()) return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is RecentVideo =>
        item &&
        typeof item === 'object' &&
        typeof item.videoId === 'string' &&
        typeof item.addedAt === 'number'
    );
  } catch {
    return [];
  }
}

export function saveRecentVideo(video: Omit<RecentVideo, 'addedAt'> & { addedAt?: number }): RecentVideo[] {
  if (!isStorageAvailable()) return [];
  try {
    const list = getRecentVideos();
    const filtered = list.filter((v) => v.videoId !== video.videoId);
    const entry: RecentVideo = {
      videoId: video.videoId,
      title: video.title || video.videoId,
      thumbnailUrl: video.thumbnailUrl || `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`,
      addedAt: video.addedAt ?? Date.now(),
    };
    const updated = [entry, ...filtered].slice(0, MAX_ENTRIES);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return getRecentVideos();
  }
}

export function removeRecentVideo(videoId: string): RecentVideo[] {
  if (!isStorageAvailable()) return [];
  try {
    const updated = getRecentVideos().filter((v) => v.videoId !== videoId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return getRecentVideos();
  }
}

export function clearRecentVideos(): void {
  if (!isStorageAvailable()) return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
