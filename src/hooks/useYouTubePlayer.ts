import { useCallback, useEffect, useRef, useState } from 'react';
import type { PlayerError, PlayerState } from '../types/video';

declare global {
  interface Window {
    YT: typeof YT;
    onYouTubeIframeAPIReady: () => void;
  }
}

// Minimal YT typings for the methods we use
declare namespace YT {
  class Player {
    constructor(elementId: string | HTMLElement, options: PlayerOptions);
    playVideo(): void;
    pauseVideo(): void;
    stopVideo(): void;
    seekTo(seconds: number, allowSeekAhead: boolean): void;
    getCurrentTime(): number;
    getDuration(): number;
    getVolume(): number;
    setVolume(volume: number): void;
    mute(): void;
    unMute(): void;
    isMuted(): boolean;
    setPlaybackRate(rate: number): void;
    getPlaybackRate(): number;
    getAvailablePlaybackRates(): number[];
    getPlayerState(): number;
    getVideoData(): { title?: string; video_id?: string };
    destroy(): void;
  }

  interface PlayerOptions {
    height?: string | number;
    width?: string | number;
    videoId?: string;
    playerVars?: Record<string, string | number | boolean>;
    events?: {
      onReady?: (event: { target: Player }) => void;
      onStateChange?: (event: { data: number; target: Player }) => void;
      onError?: (event: { data: number; target: Player }) => void;
      onPlaybackQualityChange?: (event: { data: string }) => void;
    };
  }

  const PlayerState: {
    UNSTARTED: number;
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

let apiLoadPromise: Promise<void> | null = null;

function loadYouTubeAPI(): Promise<void> {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'));
  if (window.YT && window.YT.Player) return Promise.resolve();

  if (apiLoadPromise) return apiLoadPromise;

  apiLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (existing) {
      const check = setInterval(() => {
        if (window.YT && window.YT.Player) {
          clearInterval(check);
          resolve();
        }
      }, 50);
      setTimeout(() => {
        clearInterval(check);
        if (!(window.YT && window.YT.Player)) {
          reject(new Error('YouTube API load timeout'));
        }
      }, 15000);
      return;
    }

    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    tag.onerror = () => reject(new Error('Failed to load YouTube IFrame API'));

    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof previous === 'function') previous();
      resolve();
    };

    document.head.appendChild(tag);
  });

  return apiLoadPromise;
}

const STATE_MAP: Record<number, PlayerState> = {
  [-1]: 'unstarted',
  [0]: 'ended',
  [1]: 'playing',
  [2]: 'paused',
  [3]: 'buffering',
  [5]: 'cued',
};

const ERROR_MESSAGES: Record<number, string> = {
  2: 'Invalid video ID.',
  5: 'HTML5 player error. Please try again.',
  100: 'This video is unavailable.',
  101: 'This video cannot be embedded by its owner.',
  150: 'This video cannot be embedded by its owner.',
};

export interface UseYouTubePlayerOptions {
  videoId: string | null;
  onTitle?: (title: string) => void;
}

export function useYouTubePlayer({ videoId, onTitle }: UseYouTubePlayerOptions) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YT.Player | null>(null);
  const timeUpdateRef = useRef<number | null>(null);

  const [isReady, setIsReady] = useState(false);
  const [playerState, setPlayerState] = useState<PlayerState>('unstarted');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(100);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [availableRates, setAvailableRates] = useState<number[]>([0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2]);
  const [error, setError] = useState<PlayerError | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const clearTimeUpdate = useCallback(() => {
    if (timeUpdateRef.current !== null) {
      cancelAnimationFrame(timeUpdateRef.current);
      timeUpdateRef.current = null;
    }
  }, []);

  const startTimeUpdate = useCallback(() => {
    clearTimeUpdate();
    const tick = () => {
      if (playerRef.current) {
        try {
          setCurrentTime(playerRef.current.getCurrentTime() || 0);
          setDuration(playerRef.current.getDuration() || 0);
        } catch {
          // player may be destroyed
        }
      }
      timeUpdateRef.current = requestAnimationFrame(tick);
    };
    timeUpdateRef.current = requestAnimationFrame(tick);
  }, [clearTimeUpdate]);

  // Destroy previous player
  const destroyPlayer = useCallback(() => {
    clearTimeUpdate();
    if (playerRef.current) {
      try {
        playerRef.current.destroy();
      } catch {
        // ignore
      }
      playerRef.current = null;
    }
    setIsReady(false);
    setPlayerState('unstarted');
    setCurrentTime(0);
    setDuration(0);
    setError(null);
  }, [clearTimeUpdate]);

  // Initialize / change video
  useEffect(() => {
    if (!videoId || !containerRef.current) {
      destroyPlayer();
      return;
    }

    let cancelled = false;
    setIsLoading(true);
    setError(null);

    loadYouTubeAPI()
      .then(() => {
        if (cancelled || !containerRef.current) return;

        destroyPlayer();

        // Create a fresh div for the player (YT replaces the element)
        const playerDiv = document.createElement('div');
        playerDiv.id = `yt-player-${videoId}-${Date.now()}`;
        containerRef.current.innerHTML = '';
        containerRef.current.appendChild(playerDiv);

        playerRef.current = new window.YT.Player(playerDiv, {
          height: '100%',
          width: '100%',
          videoId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            enablejsapi: 1,
            fs: 1,
            iv_load_policy: 3,
            cc_load_policy: 0,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              setIsReady(true);
              setIsLoading(false);
              try {
                const vol = event.target.getVolume();
                setVolume(vol);
                setIsMuted(event.target.isMuted());
                const rates = event.target.getAvailablePlaybackRates();
                if (rates?.length) setAvailableRates(rates);
                setPlaybackRate(event.target.getPlaybackRate());
                setDuration(event.target.getDuration() || 0);
                const data = event.target.getVideoData();
                if (data?.title && onTitle) onTitle(data.title);
              } catch {
                // ignore
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              const state = STATE_MAP[event.data] ?? 'unknown';
              setPlayerState(state);
              if (state === 'playing') {
                startTimeUpdate();
              } else {
                clearTimeUpdate();
                try {
                  setCurrentTime(event.target.getCurrentTime() || 0);
                } catch {
                  // ignore
                }
              }
              if (state === 'playing' || state === 'paused' || state === 'cued') {
                try {
                  setDuration(event.target.getDuration() || 0);
                } catch {
                  // ignore
                }
              }
            },
            onError: (event) => {
              if (cancelled) return;
              const code = event.data;
              setError({
                code,
                message: ERROR_MESSAGES[code] || 'Something went wrong while loading the video player.',
              });
              setIsLoading(false);
              setIsReady(false);
            },
          },
        });
      })
      .catch((err) => {
        if (cancelled) return;
        setError({
          code: -1,
          message: err?.message || 'Unable to load the video. Please check your internet connection.',
        });
        setIsLoading(false);
      });

    return () => {
      cancelled = true;
      destroyPlayer();
    };
  }, [videoId, destroyPlayer, startTimeUpdate, clearTimeUpdate, onTitle]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      destroyPlayer();
    };
  }, [destroyPlayer]);

  const play = useCallback(() => {
    playerRef.current?.playVideo();
  }, []);

  const pause = useCallback(() => {
    playerRef.current?.pauseVideo();
  }, []);

  const togglePlay = useCallback(() => {
    if (playerState === 'playing') {
      pause();
    } else {
      play();
    }
  }, [playerState, play, pause]);

  const replay = useCallback(() => {
    if (!playerRef.current) return;
    playerRef.current.seekTo(0, true);
    playerRef.current.playVideo();
  }, []);

  const seekTo = useCallback((seconds: number) => {
    playerRef.current?.seekTo(seconds, true);
    setCurrentTime(seconds);
  }, []);

  const skip = useCallback((delta: number) => {
    if (!playerRef.current) return;
    const next = Math.max(0, Math.min((playerRef.current.getCurrentTime() || 0) + delta, playerRef.current.getDuration() || 0));
    playerRef.current.seekTo(next, true);
    setCurrentTime(next);
  }, []);

  const setVolumeLevel = useCallback((level: number) => {
    const clamped = Math.max(0, Math.min(100, level));
    playerRef.current?.setVolume(clamped);
    setVolume(clamped);
    if (clamped > 0 && playerRef.current?.isMuted()) {
      playerRef.current.unMute();
      setIsMuted(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (!playerRef.current) return;
    if (playerRef.current.isMuted()) {
      playerRef.current.unMute();
      setIsMuted(false);
    } else {
      playerRef.current.mute();
      setIsMuted(true);
    }
  }, []);

  const setRate = useCallback((rate: number) => {
    playerRef.current?.setPlaybackRate(rate);
    setPlaybackRate(rate);
  }, []);

  const requestFullscreen = useCallback(() => {
    const el = containerRef.current?.parentElement ?? containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else {
      el.requestFullscreen?.().catch(() => {
        // browser rejected
      });
    }
  }, []);

  return {
    containerRef,
    isReady,
    isLoading,
    playerState,
    currentTime,
    duration,
    volume,
    isMuted,
    playbackRate,
    availableRates,
    error,
    play,
    pause,
    togglePlay,
    replay,
    seekTo,
    skip,
    setVolumeLevel,
    toggleMute,
    setRate,
    requestFullscreen,
  };
}
