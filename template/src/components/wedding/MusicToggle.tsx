'use client';

import { useEffect, useRef, useState } from 'react';
import { Music, VolumeX } from 'lucide-react';

// Plays /wedding/music.mp3 (drop the file in public/wedding/). On by default: tries on load, and browsers that block
// autoplay get it on the guest's first tap/key (or the envelope's open). Hides itself if the file is missing.
// `solo`: nothing else sits in the bottom-right corner (the invite has an RSVP pill there, save-the-date doesn't).
export default function MusicToggle({ solo = false }: { solo?: boolean }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  const [available, setAvailable] = useState(true);
  const paused = useRef(false); // the guest turned it off — don't restart it

  async function set(next: boolean) {
    const a = audio.current;
    if (!a) return;
    try {
      if (next) await a.play();
      else a.pause();
      setOn(next);
    } catch {
      // autoplay blocked: stay available, a later gesture retries (a missing file is handled by <audio onError>)
    }
  }

  useEffect(() => {
    const start = (e?: Event) => {
      if (paused.current || (e?.target as Element | null)?.closest?.('[data-music]')) return;
      set(true);
    };
    const gestures = ['pointerdown', 'keydown'] as const;
    start();
    window.addEventListener('wedding:open', start);
    gestures.forEach((g) => window.addEventListener(g, start));
    return () => {
      window.removeEventListener('wedding:open', start);
      gestures.forEach((g) => window.removeEventListener(g, start));
    };
  }, []);

  if (!available) return null;
  return (
    <>
      <audio ref={audio} src="/wedding/music.mp3" loop preload="none" onError={() => setAvailable(false)} />
      <button
        type="button"
        data-music
        onClick={() => {
          paused.current = on;
          set(!on);
        }}
        aria-pressed={on}
        aria-label={on ? 'Pause music' : 'Play music'}
        className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] ${solo ? 'right-4' : 'right-[5.75rem]'} z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-[#B99A60]/50 bg-[#FBF7F4]/90 text-[#572D3D] shadow-md backdrop-blur`}
      >
        {on ? <Music size={18} /> : <VolumeX size={18} />}
      </button>
    </>
  );
}
