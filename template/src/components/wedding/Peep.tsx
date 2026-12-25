'use client';

import { motion, useReducedMotion, type LegacyAnimationControls } from 'framer-motion';
import type { Figure } from '@/lib/wedding/peeps';

// One body figure, drawn twice from the same SVG: the body below the neck line and the head above it.
// Body breathes and sways from its feet; head nods and tilts from the neck. Both are plain transforms,
// so the flattened Figma export needs no re-drawing.
export default function Peep({ fig, flip, controls }: { fig: Figure; flip: boolean; controls?: LegacyAnimationControls }) {
  const reduce = useReducedMotion();
  const ny = fig.neck.y * 100;
  // the head layer overlaps the body by a hair so the tilt never opens a gap at the neck
  const bodyClip = `inset(${ny}% 0 0 0)`;
  const headClip = `inset(0 0 ${100 - ny - 1.4}% 0)`;
  const img = 'pointer-events-none absolute inset-0 h-full w-full select-none';

  return (
    <div style={{ transform: flip ? 'scaleX(-1)' : undefined }}>
      <motion.div
        animate={controls}
        className="relative"
        style={{ height: `calc(var(--peep-s, 1) * ${fig.height}px)`, aspectRatio: `${fig.w} / ${fig.h}`, transformOrigin: '50% 100%' }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ transformOrigin: '50% 100%' }}
          animate={reduce ? undefined : { rotate: [-0.9, 0.9, -0.9], scaleY: [1, 1.012, 1] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={fig.src} alt="" draggable={false} className={img} style={{ clipPath: bodyClip }} />
          <motion.div
            className="absolute inset-0"
            style={{ transformOrigin: `${fig.neck.x * 100}% ${ny}%` }}
            animate={reduce ? undefined : { rotate: [-1.7, 1.7, -1.7], y: [0, 1.5, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={fig.src} alt="" draggable={false} className={img} style={{ clipPath: headClip }} />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
