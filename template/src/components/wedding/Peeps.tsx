'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from 'framer-motion';
import { burst } from '@/lib/wedding/confetti';
import { CHEER, FIGURES, MOMENTS, type Spec } from '@/lib/wedding/peeps';
import Peep from './Peep';

const HOLD_MS = 4400;
const VISIBLE = 0.54; // share of the figure that stays on screen while peeking (the inward tilt swings the head back into view)

type Heart = { id: number; dx: number };

function PeekSlot({ side, spec, onTap }: { side: 'left' | 'right'; spec: Spec | null; onTap: (side: 'left' | 'right', el: HTMLElement | null) => void }) {
  const last = useRef<Spec | null>(null);
  if (spec) last.current = spec;
  const s = spec ?? last.current;
  const shown = !!spec;
  const controls = useAnimationControls();
  const box = useRef<HTMLDivElement>(null);
  const [hearts, setHearts] = useState<Heart[]>([]);
  if (!s) return null;
  const fig = FIGURES[s.figure];
  // look inward from whichever edge we peek out of
  const flip = (side === 'left' && fig.faces === 'left') || (side === 'right' && fig.faces === 'right');
  const hidden = side === 'left' ? '-108%' : '108%';
  const peek = side === 'left' ? `-${(1 - VISIBLE) * 100}%` : `${(1 - VISIBLE) * 100}%`;
  // lean toward the page while peeking (head tips inward), the other way while ducking out
  const leanIn = side === 'left' ? 14 : -14;
  const leanOut = side === 'left' ? -18 : 18;

  function tap() {
    if (!shown) return;
    controls.start({ y: [0, -18, 0], scaleY: [1, 1.05, 0.97, 1], transition: { duration: 0.55, ease: 'easeOut' } });
    navigator.vibrate?.(8);
    const id = Date.now();
    setHearts((h) => [...h, { id, dx: (Math.random() - 0.5) * 50 }]);
    setTimeout(() => setHearts((h) => h.filter((x) => x.id !== id)), 1000);
    onTap(side, box.current);
  }

  return (
    <motion.div
      aria-hidden
      className={`fixed bottom-36 z-[35] [--peep-s:0.72] md:[--peep-s:1] ${side === 'left' ? 'left-0' : 'right-0'}`}
      initial={{ x: hidden, rotate: leanOut }}
      animate={{ x: shown ? peek : hidden, rotate: shown ? leanIn : leanOut }}
      transition={{ type: 'spring', stiffness: 150, damping: shown ? 13 : 24 }}
      style={{ pointerEvents: shown ? 'auto' : 'none', touchAction: 'pan-y', transformOrigin: '50% 100%' }}
    >
      <div ref={box} className="relative" onPointerDown={tap}>
        <div style={{ maskImage: 'linear-gradient(to bottom, #000 74%, transparent)', WebkitMaskImage: 'linear-gradient(to bottom, #000 74%, transparent)' }}>
          <Peep fig={fig} flip={flip} controls={controls} />
        </div>

        {s.text && (
          <motion.div
            className={`absolute bottom-full mb-1 w-max max-w-[10.5rem] rounded-2xl border border-[#B99A60]/50 bg-[#FBF7F4] px-3 py-2 text-center font-display text-lg italic leading-snug text-[#572D3D] shadow-md ${side === 'left' ? 'left-[48%]' : 'right-[48%]'}`}
            initial={false}
            animate={{ opacity: shown ? 1 : 0, scale: shown ? 1 : 0.8, y: shown ? 0 : 6, rotate: shown ? -leanIn : 0 }} // counter-rotate so the text stays level
            transition={{ duration: 0.3, delay: shown ? 0.45 : 0 }}
          >
            {s.text}
            <span aria-hidden className={`absolute -bottom-1.5 h-3 w-3 rotate-45 border-b border-r border-[#B99A60]/50 bg-[#FBF7F4] ${side === 'left' ? 'left-6' : 'right-6'}`} />
          </motion.div>
        )}

        <AnimatePresence>
          {hearts.map((h) => (
            <motion.span
              key={h.id}
              className="pointer-events-none absolute left-1/2 top-4 text-xl text-[#C88D94]"
              initial={{ opacity: 1, y: 0, x: h.dx, scale: 0.6 }}
              animate={{ opacity: 0, y: -70, scale: 1.3 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            >
              ♥
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// Decides when the couple pops in: once per section as it scrolls into view, a cheer on RSVP, and a surprise for pokers.
export default function Peeps() {
  const reduce = useReducedMotion();
  const [armed, setArmed] = useState(false);
  const [active, setActive] = useState<Spec[]>([]);
  const [override, setOverride] = useState<Partial<Record<'left' | 'right', string>>>({});
  const busy = useRef(false);
  const queue = useRef<Spec[][]>([]);
  const taps = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const play = useCallback((specs: Spec[], hold = HOLD_MS) => {
    if (busy.current) {
      queue.current.push(specs);
      return;
    }
    busy.current = true;
    setOverride({});
    setActive(specs);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setActive([]);
      setTimeout(() => {
        busy.current = false;
        const next = queue.current.shift();
        if (next) play(next, hold);
      }, 1000);
    }, hold);
  }, []);

  // arm after the envelope has opened (the open event is a user gesture, so it also starts the music)
  useEffect(() => {
    if (reduce) return;
    let t: ReturnType<typeof setTimeout>;
    const open = () => {
      t = setTimeout(() => {
        setArmed(true);
        Object.values(FIGURES).forEach((f) => {
          new Image().src = f.src; // warm the cache so the first pop-in doesn't flicker
        });
      }, 2200);
    };
    window.addEventListener('wedding:open', open, { once: true });
    return () => {
      window.removeEventListener('wedding:open', open);
      clearTimeout(t);
    };
  }, [reduce]);

  useEffect(() => {
    if (!armed) return;
    const done = new Set<string>();
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const m = MOMENTS.find((x) => x.id === e.target.id);
          if (e.isIntersecting && m && !done.has(m.id)) {
            done.add(m.id);
            io.unobserve(e.target);
            play(m.specs);
          }
        }),
      { threshold: 0.4 },
    );
    MOMENTS.forEach((m) => {
      const el = document.getElementById(m.id);
      if (el) io.observe(el);
    });
    const cheer = () => {
      setActive([]);
      queue.current = [];
      busy.current = false;
      setTimeout(() => {
        play(CHEER, 3600);
        const l = window.innerWidth * 0.12, r = window.innerWidth * 0.88, y = window.innerHeight * 0.6;
        setTimeout(() => { burst(l, y, 60); burst(r, y, 60); }, 700);
      }, 350);
    };
    window.addEventListener('wedding:rsvp-yes', cheer);
    return () => {
      io.disconnect();
      window.removeEventListener('wedding:rsvp-yes', cheer);
    };
  }, [armed, play]);

  const onTap = useCallback((side: 'left' | 'right', el: HTMLElement | null) => {
    taps.current += 1;
    const spec = active.find((a) => a.side === side);
    const talks = !!spec?.text; // only the RSVP moments have dialogue
    if (taps.current % 5 === 0) {
      const r = el?.getBoundingClientRect();
      if (r) burst(r.left + r.width / 2, r.top + r.height / 3, 90);
      if (talks) setOverride((o) => ({ ...o, [side]: 'You found us! ♥' }));
    } else if (spec && talks) {
      const q = FIGURES[spec.figure].quips;
      setOverride((o) => ({ ...o, [side]: q[taps.current % q.length] }));
    }
  }, [active]);

  if (reduce) return null;
  const find = (side: 'left' | 'right') => {
    const s = active.find((a) => a.side === side);
    return s ? { ...s, text: s.text ? override[side] ?? s.text : undefined } : null;
  };
  return (
    <>
      <PeekSlot side="left" spec={find('left')} onTap={onTap} />
      <PeekSlot side="right" spec={find('right')} onTap={onTap} />
    </>
  );
}
