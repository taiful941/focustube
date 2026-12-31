
import { useCallback, useEffect, useRef, useState } from 'react';
import { useYouTubePlayer } from '../hooks/useYouTubePlayer';
import { PlayerControls } from './PlayerControls';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';
import { saveRecentVideo } from '../utils/storage';
import { getThumbnailUrl } from '../utils/youtubeParser';

interface VideoPlayerProps {
  videoId: string;
  onTitleChange?: (title: string) => void;
}

export function VideoPlayer({ videoId, onTitleChange }: VideoPlayerProps) {
  const [title, setTitle] = useState<string>('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isFallbackFullscreen, setIsFallbackFullscreen] = useState(false);
  const playerShellRef = useRef<HTMLDivElement>(null);

  const handleTitle = useCallback(
    (t: string) => {
      setTitle(t);
      onTitleChange?.(t);
      saveRecentVideo({
        videoId,
        title: t || videoId,
        thumbnailUrl: getThumbnailUrl(videoId),
      });
    },
    [videoId, onTitleChange]
  );

  const {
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
  } = useYouTubePlayer({ videoId, onTitle: handleTitle });

  useEffect(() => {
    saveRecentVideo({
      videoId,
      title: title || videoId,
      thumbnailUrl: getThumbnailUrl(videoId),
    });
  }, [videoId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onFsChange = () => {
      const active = document.fullscreenElement === playerShellRef.current;
      setIsFullscreen(active || isFallbackFullscreen);
      if (!document.fullscreenElement) setIsFallbackFullscreen(false);
    };

    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, [isFallbackFullscreen]);

  const handleFullscreen = useCallback(async () => {
    const shell = playerShellRef.current;
    if (!shell) return;

    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen?.();
      } catch {
        setIsFallbackFullscreen(false);
        setIsFullscreen(false);
      }
      return;
    }

    if (isFallbackFullscreen) {
      setIsFallbackFullscreen(false);
      setIsFullscreen(false);
      return;
    }

    if (shell.requestFullscreen) {
      try {
        await shell.requestFullscreen();
        setIsFullscreen(true);
        return;
      } catch {
        // Use CSS fullscreen if native fullscreen is unavailable.
      }
    }

    setIsFallbackFullscreen(true);
    setIsFullscreen(true);
  }, [isFallbackFullscreen]);

  return (
    <div
      ref={playerShellRef}
      className={
        isFallbackFullscreen
          ? 'fixed inset-0 z-[9999] flex h-[100dvh] w-screen flex-col overflow-hidden bg-black'
          : 'flex w-full flex-col overflow-hidden rounded-[var(--radius-app)] border border-[var(--color-border)] bg-black'
      }
      style={
        isFallbackFullscreen
          ? {
              paddingTop: 'env(safe-area-inset-top)',
              paddingBottom: 'env(safe-area-inset-bottom)',
            }
          : undefined
      }
    >
      <div
        className={
          isFallbackFullscreen
            ? 'relative min-h-0 flex-1 w-full bg-black'
            : 'relative aspect-video w-full bg-black'
        }
      >
        <div ref={containerRef} className="absolute inset-0 h-full w-full" />

        {(isLoading || !isReady) && !error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60">
            <LoadingSpinner label="Loading video…" />
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 p-4">
            <div className="max-w-md">
              <ErrorMessage message={error.message} />
            </div>
          </div>
        )}
      </div>

      {isReady && !error && (
        <PlayerControls
          playerState={playerState}
          currentTime={currentTime}
          duration={duration}
          volume={volume}
          isMuted={isMuted}
          playbackRate={playbackRate}
          availableRates={availableRates}
          isFullscreen={isFullscreen}
          onPlay={play}
          onPause={pause}
          onTogglePlay={togglePlay}
          onReplay={replay}
          onSeek={seekTo}
          onSkip={skip}
          onVolumeChange={setVolumeLevel}
          onToggleMute={toggleMute}
          onRateChange={setRate}
          onFullscreen={handleFullscreen}
        />
      )}
    </div>
  );
}
