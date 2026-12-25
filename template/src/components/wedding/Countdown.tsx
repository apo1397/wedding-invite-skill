'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { intervalToDuration } from 'date-fns';

// Departures-board flip whenever a value changes
function Flip({ value }: { value: number }) {
  return (
    <span className="relative inline-block h-[1.1em] overflow-hidden" style={{ perspective: 400 }}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          className="inline-block tabular-nums"
          initial={{ rotateX: -90, y: '-40%', opacity: 0 }}
          animate={{ rotateX: 0, y: 0, opacity: 1 }}
          exit={{ rotateX: 90, y: '40%', opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: '50% 50%' }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Countdown({ target }: { target: string }) {
  const [now, setNow] = useState<number | null>(null); // null on server → no hydration mismatch

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 15_000);
    return () => clearInterval(id);
  }, []);

  if (now === null) return <div className="h-24" aria-hidden />;

  const diff = new Date(target).getTime() - now;
  if (diff < -6 * 3600_000) return <p className="font-display text-2xl text-[#572D3D]">Thank you for celebrating with us.</p>;
  if (diff <= 0) return <p className="font-display text-3xl text-[#572D3D]">It&rsquo;s today — see you there!</p>;

  const d = intervalToDuration({ start: now, end: new Date(target) });
  const parts: [string, number][] = [
    ['months', (d.years ?? 0) * 12 + (d.months ?? 0)],
    ['days', d.days ?? 0],
    ['hours', d.hours ?? 0],
    ['minutes', d.minutes ?? 0],
  ];
  return (
    <dl className="flex justify-center gap-6 md:gap-10">
      {parts.map(([label, value], i) => (
        <motion.div
          key={label}
          className="text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <dd className="font-display text-5xl text-[#572D3D] md:text-6xl">
            <Flip value={value} />
          </dd>
          <dt className="mt-1 font-display text-lg italic text-[#7A6236]">{label}</dt>
        </motion.div>
      ))}
    </dl>
  );
}
