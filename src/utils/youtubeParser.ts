/**
 * Extract a valid YouTube video ID from common URL formats.
 * Supports: watch, youtu.be, shorts, embed.
 * Rejects non-YouTube domains and malformed IDs.
 */
const YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'www.youtu.be',
]);

const VIDEO_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

export function extractVideoId(input: string): string | null {
  if (!input || typeof input !== 'string') return null;

  const trimmed = input.trim();
  if (!trimmed) return null;

  // Direct 11-char ID
  if (VIDEO_ID_REGEX.test(trimmed)) {
    return trimmed;
  }

  let url: URL;
  try {
    // Allow protocol-less input
    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    url = new URL(withProtocol);
  } catch {
    return null;
  }

  const host = url.hostname.toLowerCase();
  if (!YOUTUBE_HOSTS.has(host)) {
    return null;
  }

  // youtu.be/VIDEO_ID
  if (host === 'youtu.be' || host === 'www.youtu.be') {
    const id = url.pathname.slice(1).split('/')[0];
    return VIDEO_ID_REGEX.test(id) ? id : null;
  }

  // /watch?v=VIDEO_ID
  const v = url.searchParams.get('v');
  if (v && VIDEO_ID_REGEX.test(v)) {
    return v;
  }

  // /embed/VIDEO_ID or /shorts/VIDEO_ID or /v/VIDEO_ID
  const pathMatch = url.pathname.match(
    /\/(?:embed|shorts|v|live)\/([a-zA-Z0-9_-]{11})/
  );
  if (pathMatch && VIDEO_ID_REGEX.test(pathMatch[1])) {
    return pathMatch[1];
  }

  return null;
}

export function isValidYouTubeUrl(input: string): boolean {
  return extractVideoId(input) !== null;
}

export function getThumbnailUrl(videoId: string, quality: 'hq' | 'mq' | 'sd' | 'maxres' = 'hq'): string {
  const q = quality === 'hq' ? 'hqdefault' : quality === 'mq' ? 'mqdefault' : quality === 'sd' ? 'sddefault' : 'maxresdefault';
  return `https://i.ytimg.com/vi/${videoId}/${q}.jpg`;
}
