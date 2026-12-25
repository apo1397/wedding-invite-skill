'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

import type { AlbumPhoto } from '@/lib/wedding/album';
export type { AlbumPhoto };

// Full-screen, swipeable viewer. Each photo keeps its own aspect ratio (object-contain, never cropped).
export default function Lightbox({ photos, start, onClose }: { photos: AlbumPhoto[]; start: number; onClose: () => void }) {
  const track = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(start);

  const go = useCallback((d: number) => {
    const el = track.current;
    if (el) el.scrollBy({ left: d * el.clientWidth, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (el) el.scrollTo({ left: start * el.clientWidth, behavior: 'instant' as ScrollBehavior });
    document.body.style.overflow = 'hidden';
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('keydown', key);
      document.body.style.overflow = '';
    };
  }, [start, onClose, go]);

  const arrow = 'absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FBF7F4]/85 text-[#572D3D] md:flex';
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[80] bg-[#1c1418]/90 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div
        ref={track}
        onScroll={(e) => setCur(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        onClick={onClose}
        className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p, i) => (
          <div key={p.id} className="flex h-full w-screen shrink-0 snap-center items-center justify-center p-4">
            <Image
              src={`/wedding/photos/${p.id}.webp`}
              alt={p.alt}
              width={p.w}
              height={p.h}
              loading={Math.abs(i - start) < 2 ? 'eager' : 'lazy'}
              draggable={false}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[84vh] max-w-[92vw] select-none rounded-sm object-contain shadow-2xl"
              style={{ width: 'auto', height: 'auto' }}
            />
          </div>
        ))}
      </div>

      <button type="button" onClick={onClose} aria-label="Close" autoFocus className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#FBF7F4]/90 text-[#572D3D]">
        <X size={20} />
      </button>
      <p className="pointer-events-none absolute inset-x-0 bottom-5 text-center font-display text-lg italic text-[#F8F2EF]/80">
        {cur + 1} / {photos.length}
      </p>
      <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={`${arrow} left-3`}>
        <ChevronLeft size={20} />
      </button>
      <button type="button" onClick={() => go(1)} aria-label="Next photo" className={`${arrow} right-3`}>
        <ChevronRight size={20} />
      </button>
    </motion.div>
  );
}
