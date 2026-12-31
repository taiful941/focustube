
import { useCallback, useEffect, useRef, useState } from 'react';
import { Bell, Coffee, RotateCcw, X } from 'lucide-react';

const PRESETS = [5, 10, 15, 20, 30];

export function BreakTimer() {
  const [minutes, setMinutes] = useState(5);
  const [customMinutes, setCustomMinutes] = useState('5');
  const [endAt, setEndAt] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(0);
  const [alarmOn, setAlarmOn] = useState(false);

  const audioRef = useRef<AudioContext | null>(null);

  const beep = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || audio.state !== 'running') return;

    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = 880;
    gain.gain.setValueAtTime(0.25, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.5);

    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + 0.5);
  }, []);

  useEffect(() => {
    if (endAt === null) return;

    const update = () => {
      const left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      setRemaining(left);

      if (left <= 0) {
        setEndAt(null);
        setAlarmOn(true);
      }
    };

    update();
    const interval = window.setInterval(update, 250);
    return () => window.clearInterval(interval);
  }, [endAt]);

  useEffect(() => {
    if (!alarmOn) return;

    beep();
    const interval = window.setInterval(beep, 900);
    return () => window.clearInterval(interval);
  }, [alarmOn, beep]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        void audioRef.current.close();
      }
    };
  }, []);

  const startTimer = async () => {
    const duration = minutes * 60;

    try {
      if (!audioRef.current || audioRef.current.state === 'closed') {
        audioRef.current = new AudioContext();
      }
      await audioRef.current.resume();
    } catch {
      // Timer can still run if audio is unavailable.
    }

    setAlarmOn(false);
    setRemaining(duration);
    setEndAt(Date.now() + duration * 1000);
  };

  const cancelTimer = () => {
    setEndAt(null);
    setRemaining(0);
    setAlarmOn(false);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <section className="mt-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5">
      <div className="flex items-center gap-2">
        <Coffee className="h-5 w-5 text-[var(--color-accent)]" />
        <h2 className="font-semibold text-[var(--color-text-primary)]">
          Break Timer
        </h2>
      </div>

      <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
        Take a short break. We'll let you know when it's over.
      </p>

      <div className="my-6 text-center">
        <div className="text-5xl font-bold tabular-nums text-[var(--color-text-primary)]">
          {formatTime(remaining)}
        </div>
        <p className="mt-2 text-xs text-[var(--color-text-secondary)]">
          {alarmOn ? 'Break is over!' : endAt ? 'Time remaining' : 'Ready for a break?'}
        </p>
      </div>

      {alarmOn ? (
        <button
          type="button"
          onClick={() => setAlarmOn(false)}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] px-4 py-3 font-medium text-white"
        >
          <Bell className="h-4 w-4" />
          Stop alarm
        </button>
      ) : endAt !== null ? (
        <button
          type="button"
          onClick={cancelTimer}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--color-border)] px-4 py-3 text-sm text-[var(--color-text-primary)]"
        >
          <X className="h-4 w-4" />
          Cancel timer
        </button>
      ) : (
        <>
          <div className="flex flex-wrap justify-center gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setMinutes(preset);
                  setCustomMinutes(String(preset));
                }}
                className={`rounded-lg border px-3 py-2 text-sm ${
                  minutes === preset
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
                    : 'border-[var(--color-border)] text-[var(--color-text-secondary)]'
                }`}
              >
                {preset} min
              </button>
            ))}
          </div>

          <div className="mt-4 flex gap-2">
            <input
              type="number"
              min="1"
              max="180"
              value={customMinutes}
              onChange={(e) => {
                setCustomMinutes(e.target.value);
                const value = Number(e.target.value);
                if (Number.isInteger(value) && value >= 1 && value <= 180) {
                  setMinutes(value);
                }
              }}
              className="min-w-0 flex-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 py-3 text-sm text-[var(--color-text-primary)]"
              aria-label="Custom break duration in minutes"
            />
            <button
              type="button"
              onClick={startTimer}
              disabled={!Number.isInteger(minutes) || minutes < 1 || minutes > 180}
              className="rounded-lg bg-[var(--color-accent)] px-5 py-3 text-sm font-medium text-white disabled:opacity-50"
            >
              Start break
            </button>
          </div>
        </>
      )}
    </section>
  );
}
