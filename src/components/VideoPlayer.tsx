import { useCallback, useEffect, useState } from 'react';
import { useYouTubePlayer } from '../hooks/useYouTubePlayer';
import { PlayerControls } from './PlayerControls';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';
import { saveRecentVideo } from '../utils/storage';
import { getThumbnailUrl } from '../utils/youtubeParser';
import { usePlayerKeyboard } from '../hooks/usePlayerKeyboard';

interface VideoPlayerProps {
  videoId: string;
  onTitleChange?: (title: string) => void;
}

export function VideoPlayer({ videoId, onTitleChange }: VideoPlayerProps) {
  const [title, setTitle] = useState<string>('');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleTitle = useCallback(
    (t: string) => {
      setTitle(t);
      onTitleChange?.(t);
      // Persist to history once we have a title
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
    requestFullscreen,
  } = useYouTubePlayer({ videoId, onTitle: handleTitle });

  usePlayerKeyboard({
    onTogglePlay: togglePlay,
    onSkip: skip,
    onToggleMute: toggleMute,
    onFullscreen: requestFullscreen,
  });
  useEffect(() => {
    saveRecentVideo({
      videoId,
      title: title || videoId,
      thumbnailUrl: getThumbnailUrl(videoId),
    });
  }, [videoId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  return (
    <div className="w-full overflow-hidden rounded-[var(--radius-app)] border border-[var(--color-border)] bg-black">
      {/* 16:9 player area */}
      <div className="relative aspect-video w-full bg-black">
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
          onFullscreen={requestFullscreen}
        />
      )}
    </div>
  );
}
