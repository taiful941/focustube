
export type PlayerState =
  | 'unstarted'
  | 'ended'
  | 'playing'
  | 'paused'
  | 'buffering'
  | 'cued'
  | 'unknown';

export interface PlayerError {
  code: number;
  message: string;
}

export interface RecentVideo {
  videoId: string;
  title: string;
  thumbnailUrl: string;
  addedAt: number;
}
