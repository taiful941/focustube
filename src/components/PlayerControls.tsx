import {
  Play,
  Pause,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
} from 'lucide-react';
import type { PlayerState } from '../types/video';

interface PlayerControlsProps {
  playerState: PlayerState;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  playbackRate: number;
  availableRates: number[];
  isFullscreen?: boolean;
  onPlay: () => void;
  onPause: () => void;
  onTogglePlay: () => void;
  onReplay: () => void;
  onSeek: (seconds: number) => void;
  onSkip: (delta: number) => void;
  onVolumeChange: (level: number) => void;
  onToggleMute: () => void;
  onRateChange: (rate: number) => void;
  onFullscreen: () => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) {
    return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function PlayerControls({
  playerState,
  currentTime,
  duration,
  volume,
  isMuted,
  playbackRate,
  availableRates,
  isFullscreen = false,
  onTogglePlay,
  onReplay,
  onSeek,
  onSkip,
  onVolumeChange,
  onToggleMute,
  onRateChange,
  onFullscreen,
}: PlayerControlsProps) {
  const isPlaying = playerState === 'playing' || playerState === 'buffering';
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="flex flex-col gap-3 rounded-b-[var(--radius-app)] bg-[var(--color-bg-card)] px-3 py-3 sm:px-4">
      {/* Seek bar */}
      <div className="flex items-center gap-3">
        <span className="min-w-[40px] text-xs tabular-nums text-[var(--color-text-secondary)]">
          {formatTime(currentTime)}
        </span>
        <label className="sr-only" htmlFor="seek-bar">
          Seek
        </label>
        <input
          id="seek-bar"
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={currentTime}
          onChange={(e) => onSeek(Number(e.target.value))}
          className="h-1.5 flex-1"
          style={{
            background: `linear-gradient(to right, var(--color-accent) ${progress}%, var(--color-border) ${progress}%)`,
          }}
          aria-valuemin={0}
          aria-valuemax={duration || 0}
          aria-valuenow={currentTime}
          aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
        />
        <span className="min-w-[40px] text-right text-xs tabular-nums text-[var(--color-text-secondary)]">
          {formatTime(duration)}
        </span>
      </div>

      {/* Buttons row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onReplay}
            className="rounded-lg p-2 text-[var(--color-text-secondary)] transition hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]"
            aria-label="Replay from beginning"
            title="Replay"
          >
            <RotateCcw className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => onSkip(-10)}
            className="rounded-lg p-2 text-[var(--color-text-secondary)] transition hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]"
            aria-label="Skip backward 10 seconds"
            title="-10s"
          >
            <SkipBack className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            className="rounded-lg bg-[var(--color-accent)] p-2.5 text-white transition hover:bg-[var(--color-accent-hover)]"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={() => onSkip(10)}
            className="rounded-lg p-2 text-[var(--color-text-secondary)] transition hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]"
            aria-label="Skip forward 10 seconds"
            title="+10s"
          >
            <SkipForward className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          {/* Volume */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onToggleMute}
              className="rounded-lg p-2 text-[var(--color-text-secondary)] transition hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-5 w-5" />
              ) : (
                <Volume2 className="h-5 w-5" />
              )}
            </button>
            <label className="sr-only" htmlFor="volume-slider">
              Volume
            </label>
            <input
              id="volume-slider"
              type="range"
              min={0}
              max={100}
              value={isMuted ? 0 : volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              className="hidden w-20 sm:block"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={isMuted ? 0 : volume}
            />
          </div>

          {/* Speed */}
          <label className="sr-only" htmlFor="playback-rate">
            Playback speed
          </label>
          <select
            id="playback-rate"
            value={playbackRate}
            onChange={(e) => onRateChange(Number(e.target.value))}
            className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-2 py-1.5 text-xs text-[var(--color-text-primary)] focus:border-[var(--color-accent)] focus:outline-none"
            aria-label="Playback speed"
          >
            {availableRates.map((rate) => (
              <option key={rate} value={rate}>
                {rate}x
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onFullscreen}
            className="rounded-lg p-2 text-[var(--color-text-secondary)] transition hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]"
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
