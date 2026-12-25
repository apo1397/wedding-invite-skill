'use client';

import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { inviteData, mainEvent } from '@/lib/wedding/inviteData';

// "February 2027" under the city, from the wedding's own date
const monthYear = new Date(mainEvent.start).toLocaleDateString('en-IN', { month: 'long', year: 'numeric', timeZone: inviteData.timeZone });

type Props = { guestName: string; team?: string; first: string; second: string; city: string };

// Deterministic petal set (no Math.random → no hydration mismatch)
const PETALS = [
  { left: '6%', dur: '13s', delay: '0s', drift: '40px', size: 14 },
  { left: '18%', dur: '16s', delay: '-4s', drift: '-30px', size: 10 },
  { left: '31%', dur: '12s', delay: '-8s', drift: '60px', size: 12 },
  { left: '47%', dur: '18s', delay: '-2s', drift: '-50px', size: 9 },
  { left: '58%', dur: '14s', delay: '-11s', drift: '35px', size: 13 },
  { left: '71%', dur: '17s', delay: '-6s', drift: '-40px', size: 11 },
  { left: '84%', dur: '15s', delay: '-9s', drift: '45px', size: 10 },
  { left: '93%', dur: '13s', delay: '-3s', drift: '-25px', size: 12 },
];

// Marigold positions along a hanging curve (quadratic Bézier, sag ≈ 55% of the strip height)
const GARLAND = Array.from({ length: 13 }, (_, i) => {
  const t = i / 12;
  return { left: `${t * 100}%`, top: `${2 * (1 - t) * t * 55 + 6}%`, size: 18 + (i % 3) * 4, i };
});

function Vine({ className, delay = 0 }: { className?: string; delay?: number }) {
  const leaf = { initial: { opacity: 0, scale: 0 }, animate: { opacity: 1, scale: 1 } };
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke="#B99A60" strokeWidth="1.4" aria-hidden>
      <motion.path
        d="M0 10 C 60 20, 110 60, 120 130 S 160 200, 200 200"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.2, delay, ease: 'easeInOut' }}
      />
      {[
        'M40 22 c 10 -14, 26 -14, 30 2 c -14 6, -26 4, -30 -2z',
        'M78 46 c 14 -8, 28 -2, 26 14 c -14 2, -24 -4, -26 -14z',
        'M112 96 c 16 -4, 26 8, 20 22 c -14 -2, -22 -10, -20 -22z',
        'M128 150 c 16 -2, 24 12, 16 24 c -12 -4, -18 -12, -16 -24z',
      ].map((d, i) => (
        <motion.path key={d} d={d} fill="#B99A60" fillOpacity=".5" {...leaf} transition={{ delay: delay + 0.6 + i * 0.4, duration: 0.5 }} />
      ))}
      {[[60, 40], [100, 72], [122, 124]].map(([cx, cy], i) => (
        <motion.circle key={cx} cx={cx} cy={cy} r="2.6" fill="#C88D94" {...leaf} transition={{ delay: delay + 1 + i * 0.4, duration: 0.4 }} />
      ))}
    </svg>
  );
}

// Toran: a marigold garland strung across the top. The string is a stretched SVG line; the flowers are
// fixed-size HTML circles placed in percentages, so they stay round at any viewport width.
function Toran() {
  return (
    <div className="sway absolute inset-x-0 top-0 h-24 md:h-28" aria-hidden>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M0 6 Q 50 116 100 6" fill="none" stroke="#B99A60" strokeWidth="0.35" vectorEffect="non-scaling-stroke" opacity=".8" />
      </svg>
      {GARLAND.map(({ left, top, size, i }) => (
        <motion.div
          key={i}
          className="absolute flex -translate-x-1/2 flex-col items-center"
          style={{ left, top }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.2 + Math.abs(i - 6) * 0.12, duration: 0.5, ease: 'backOut' }}
        >
          <span className="h-3 w-px bg-[#B99A60]" />
          <span className="relative" style={{ width: size, height: size }}>
            <span className="absolute -left-2 top-0 h-2 w-3 rotate-[-30deg] rounded-full bg-[#5C7A3B]" />
            <span className="absolute -right-2 top-0 h-2 w-3 rotate-[30deg] rounded-full bg-[#5C7A3B]" />
            <span
              className="absolute inset-0 rounded-full shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
              style={{ background: 'radial-gradient(circle at 40% 35%, #FFD26A, #F7A21B 55%, #C9631A)' }}
            />
            <span className="absolute inset-[30%] rounded-full bg-[#E0730F]/70" />
          </span>
        </motion.div>
      ))}
    </div>
  );
}

export default function Hero({ guestName, team, first, second, city }: Props) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const vineY = useTransform(scrollY, [0, 600], [0, 110]);
  const contentY = useTransform(scrollY, [0, 600], [0, -50]);
  const fade = useTransform(scrollY, [0, 500], [1, 0.15]);

  // depth: phone tilt (Android / desktop mouse) nudges three planes by different amounts
  const tiltX = useMotionValue(0), tiltY = useMotionValue(0);
  const sx = useSpring(tiltX, { stiffness: 60, damping: 18 }), sy = useSpring(tiltY, { stiffness: 60, damping: 18 });
  const backX = useTransform(sx, (v) => v * -18), backY = useTransform(sy, (v) => v * -12);
  const midX = useTransform(sx, (v) => v * -8), midY = useTransform(sy, (v) => v * -5);
  const frontX = useTransform(sx, (v) => v * 10), frontY = useTransform(sy, (v) => v * 6);
  useEffect(() => {
    if (reduce) return;
    const onMouse = (e: MouseEvent) => {
      tiltX.set(e.clientX / innerWidth - 0.5);
      tiltY.set(e.clientY / innerHeight - 0.5);
    };
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      tiltX.set(Math.max(-0.5, Math.min(0.5, e.gamma / 60)));
      tiltY.set(Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 60)));
    };
    window.addEventListener('mousemove', onMouse);
    window.addEventListener('deviceorientation', onTilt); // ponytail: iOS needs a permission prompt; it just falls back to scroll parallax there
    return () => {
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('deviceorientation', onTilt);
    };
  }, [reduce, tiltX, tiltY]);

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.18, delayChildren: reduce ? 0 : 1.1 } },
  };
  const line = {
    hidden: { opacity: 0, y: 14, filter: 'blur(6px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section className="relative overflow-hidden bg-[#5A6B50] px-6 pb-24 pt-36 text-center text-[#F8F2EF] md:pt-40">
      {/* jaali lattice + soft light behind the arch */}
      <div aria-hidden className="wallpaper-jaali absolute inset-0 opacity-[0.09]" />
      <div aria-hidden className="absolute left-1/2 top-24 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-[#F3C6C9] opacity-[0.22] blur-3xl" />

      {/* petals */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {PETALS.map((p, i) => (
          <svg
            key={i}
            className="petal"
            style={{ left: p.left, width: p.size, '--dur': p.dur, '--delay': p.delay, '--drift': p.drift } as React.CSSProperties}
            viewBox="0 0 20 20"
          >
            <path d="M10 1 C 16 5, 18 12, 10 19 C 2 12, 4 5, 10 1z" fill="#F3C6C9" fillOpacity="0.8" />
          </svg>
        ))}
      </div>

      {/* back plane: vines */}
      <motion.div style={reduce ? undefined : { y: vineY, x: backX, translateY: backY }} className="absolute inset-x-0 top-0">
        <Vine className="absolute -left-6 top-16 w-44 opacity-90 md:w-64" />
        <Vine className="absolute -right-6 top-16 w-44 -scale-x-100 opacity-90 md:w-64" delay={0.3} />
      </motion.div>

      {/* mid plane: garland */}
      <motion.div style={reduce ? undefined : { x: midX, y: midY }} className="absolute inset-x-0 top-0 h-24 md:h-28">
        <Toran />
      </motion.div>

      {/* front plane: the arch */}
      <motion.div style={reduce ? undefined : { y: contentY, opacity: fade, x: frontX, translateY: frontY }} className="relative mx-auto max-w-sm">
        <div className="rounded-t-full border border-[#F3C6C9]/70 p-2">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="rounded-t-full border border-[#F3C6C9]/30 bg-gradient-to-b from-[#4F5E46]/90 to-[#5A6B50]/30 px-6 pb-12 pt-24"
          >
            <motion.p variants={line} className="font-names text-2xl text-[#F3C6C9]">
              Welcome {guestName},
            </motion.p>
            {team && (
              <motion.p variants={line} className="mt-1 font-display text-base italic tracking-wide text-[#F8F2EF]/75">
                {team}
              </motion.p>
            )}
            <motion.p variants={line} className="mt-6 font-display text-lg italic text-[#F8F2EF]/80">
              together with our families
            </motion.p>
            <motion.h1 variants={line} className="mt-2 font-script text-6xl leading-[1.1]">
              {first} <span className="text-[#F3C6C9]">&amp;</span> {second}
            </motion.h1>
            <motion.p variants={line} className="mt-3 font-display text-lg italic text-[#F8F2EF]/80">
              {inviteData.occasion.inviteLine}
            </motion.p>
            <motion.p variants={line} className="mt-10 font-display text-2xl">
              {city}
            </motion.p>
            <motion.p variants={line} className="mt-1 font-display text-lg italic text-[#F3C6C9]">
              {monthYear}
            </motion.p>
          </motion.div>
        </div>
      </motion.div>

      <a href="#welcome" aria-label="Scroll to invitation" className="nudge mt-12 inline-flex p-3 text-[#F8F2EF]/70">
        <ChevronDown size={22} />
      </a>
    </section>
  );
}
