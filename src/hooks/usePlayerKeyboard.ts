
import { useEffect } from 'react';

interface KeyboardOptions {
  onTogglePlay: () => void;
  onSkip: (seconds: number) => void;
  onToggleMute: () => void;
  onFullscreen: () => void;
}

export function usePlayerKeyboard({
  onTogglePlay,
  onSkip,
  onToggleMute,
  onFullscreen,
}: KeyboardOptions) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;

      // Preserve normal typing and button keyboard behavior.
      if (
        target?.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(target?.tagName ?? '')
      ) {
        return;
      }

      switch (event.key.toLowerCase()) {
        case ' ':
        case 'k':
          event.preventDefault();
          onTogglePlay();
          break;

        case 'arrowleft':
          event.preventDefault();
          onSkip(-5);
          break;

        case 'arrowright':
          event.preventDefault();
          onSkip(5);
          break;

        case 'j':
          event.preventDefault();
          onSkip(-10);
          break;

        case 'l':
          event.preventDefault();
          onSkip(10);
          break;

        case 'm':
          event.preventDefault();
          onToggleMute();
          break;

        case 'f':
          event.preventDefault();
          onFullscreen();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onTogglePlay, onSkip, onToggleMute, onFullscreen]);
}
