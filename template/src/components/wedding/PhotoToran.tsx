'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { toranPhotos } from '@/lib/wedding/album';
import Lightbox from './Lightbox';

// Fixed "random" values (not Math.random) so server and client render the same thing
const TILT = [-3.2, 2.4, -1.6, 3.1, -2.6, 1.8, -2.9, 2.2];
const DROP = [10, 26, 4, 20, 14, 30, 8, 22]; // how far each photo hangs below the string
const MAX_W = 196;
const MAX_H = 250;
const PAD = 8;
const GAP = 26;

// Fit inside a box without ever changing the photo's aspect ratio
const fit = (p: { w: number; h: number }) => {
  const s = Math.min(MAX_W / p.w, MAX_H / p.h);
  return { w: Math.round(p.w * s), h: Math.round(p.h * s) };
};

// A toran of photos: scalloped gold string, marigold knots, polaroids that sway like they're really hanging.
export default function PhotoToran() {
  const reduce = useReducedMotion();
  const strip = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => setMounted(true), []);
  const close = useCallback(() => setOpen(null), []);
  const scroll = (d: number) => strip.current?.scrollBy({ left: d * 340, behavior: 'smooth' });
  const arrow = 'absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#B99A60]/50 bg-[#FBF7F4]/90 text-[#572D3D] md:flex';

  return (
    <div className="relative">
      <div
        ref={strip}
        className="overflow-x-auto px-6 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ maskImage: 'linear-gradient(to right, transparent, #000 22px, #000 calc(100% - 22px), transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, #000 22px, #000 calc(100% - 22px), transparent)' }}
      >
        <ul className="mx-auto flex w-max items-start">
          {toranPhotos.map((p, i) => {
            const d = fit(p);
            const cell = d.w + PAD * 2 + GAP;
            const tilt = TILT[i % TILT.length];
            const drop = DROP[i % DROP.length];
            return (
              <motion.li
                key={p.id}
                className="relative shrink-0"
                style={{ width: cell, paddingTop: 13 }}
                initial={reduce ? false : { opacity: 0, y: -26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ type: 'spring', stiffness: 120, damping: 14, delay: (i % 4) * 0.08 }}
              >
                {/* one swag of the string; neighbours meet at the edges, so the whole row scallops */}
                <svg aria-hidden className="absolute left-0 top-0" width={cell} height={28} viewBox={`0 0 ${cell} 28`}>
                  <path d={`M0 5 Q${cell / 2} 21 ${cell} 5`} fill="none" stroke="#B99A60" strokeWidth="1.4" />
                </svg>

                <motion.div
                  className="relative mx-auto flex w-fit flex-col items-center"
                  style={{ transformOrigin: '50% 0', rotate: tilt }}
                  animate={reduce ? undefined : { rotate: [tilt - 1.6, tilt + 1.6] }}
                  transition={{ duration: 3.6 + (i % 3) * 0.8, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
                >
                  <span aria-hidden className="block w-px bg-[#B99A60]/80" style={{ height: drop }} />
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-label={`Open photo ${i + 1} of ${toranPhotos.length}: ${p.alt}`}
                    className="block bg-[#FBF7F4] shadow-[0_14px_28px_-14px_rgba(87,45,61,0.55)] ring-1 ring-[#B99A60]/30 transition-transform duration-300 hover:scale-[1.04]"
                    style={{ padding: `${PAD}px ${PAD}px ${PAD * 3}px` }}
                  >
                    <Image
                      src={`/wedding/photos/${p.id}-thumb.webp`}
                      alt=""
                      width={p.w}
                      height={p.h}
                      loading="lazy"
                      draggable={false}
                      className="block select-none bg-[#E9DCD8]"
                      style={{ width: d.w, height: d.h }}
                    />
                  </button>
                </motion.div>

                {/* marigold knot where the thread meets the string */}
                <span
                  aria-hidden
                  className="absolute left-1/2 top-[13px] h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.25)]"
                  style={{ background: 'radial-gradient(circle at 40% 35%, #FFD26A, #F7A21B 55%, #C9631A)' }}
                />
              </motion.li>
            );
          })}
        </ul>
      </div>

      {toranPhotos.length > 3 && (
        <>
          <button type="button" onClick={() => scroll(-1)} aria-label="Scroll photos left" className={`${arrow} left-2`}>
            <ChevronLeft size={20} />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Scroll photos right" className={`${arrow} right-2`}>
            <ChevronRight size={20} />
          </button>
        </>
      )}

      {/* portal: the section's reveal animation uses a CSS filter, which would trap a fixed overlay inside it */}
      {mounted && createPortal(<AnimatePresence>{open !== null && <Lightbox photos={toranPhotos} start={open} onClose={close} />}</AnimatePresence>, document.body)}
    </div>
  );
}
