'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import Image from 'next/image';
import { Camera } from 'lucide-react';
import { resolvePhotos } from '@/lib/wedding/album';
import Lightbox from './Lightbox';

// photos = file names from photos-src/; they hang from a toran in the card and open in a swipeable viewer
export type Moment = { year: string; title: string; lines: readonly string[]; photos?: readonly string[]; tint: string };

const CARD_W = 280; // inner width of a story card (19rem less padding)
const MAX_PHOTO_H = 380;
// The photo's display width: full card width, unless it would be taller than MAX_PHOTO_H, then narrower. The shape never changes.
const photoWidth = (p: { w: number; h: number }) => Math.round(p.w * Math.min(CARD_W / p.w, MAX_PHOTO_H / p.h));

// Horizontal, snap-scrolled strip of moments; the gold line underneath tracks how far you've scrolled.
export default function Story({ moments }: { moments: readonly Moment[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({ container: ref });
  const scaleX = useSpring(scrollXProgress, { stiffness: 80, damping: 20 });
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => setMounted(true), []);
  const close = useCallback(() => setOpen(null), []);

  // one album across all chapters, in story order, so the viewer can swipe through everything
  const cards = moments.map((m) => resolvePhotos(m.photos));
  const album = cards.flat();

  return (
    <div>
      <div ref={ref} className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 pt-2 [scrollbar-width:none] md:px-[max(1.5rem,calc(50vw-42rem))] [&::-webkit-scrollbar]:hidden">
        {moments.map((m, i) => (
          <figure
            key={m.title}
            className="flex w-[19rem] shrink-0 snap-center flex-col rounded-2xl border border-[#B99A60]/40 bg-[#FBF7F4]/85 p-3 shadow-[0_24px_60px_-30px_rgba(87,45,61,0.45)] backdrop-blur"
          >
            <p className="mb-2 px-1">
              <span className="inline-block rounded-full bg-[#F3E6E4] px-3 py-1 font-display text-sm italic text-[#572D3D]">{m.year}</span>
            </p>
            {cards[i].length ? (
              // the photo uses the full card width at its own shape; only very tall photos are held to 380px
              <div className={`flex justify-center overflow-hidden rounded-xl bg-gradient-to-br ${m.tint}`}>
                {cards[i].map((p) => (
                  <button key={p.id} type="button" onClick={() => setOpen(album.findIndex((x) => x.id === p.id))} aria-label={`Open photo: ${p.alt}`} className="block">
                    <Image
                      src={`/wedding/photos/${p.id}-md.webp`}
                      alt=""
                      width={p.w}
                      height={p.h}
                      loading="lazy"
                      draggable={false}
                      className="block select-none"
                      style={{ width: photoWidth(p), maxWidth: '100%', height: 'auto', aspectRatio: `${p.w} / ${p.h}` }}
                    />
                  </button>
                ))}
              </div>
            ) : (
              <div className={`flex h-[15.5rem] items-center justify-center rounded-xl bg-gradient-to-br ${m.tint}`}>
                <Camera size={28} className="text-[#F8F2EF]/60" aria-label="Photo coming soon" />
              </div>
            )}
            <figcaption className="px-1 pb-1 pt-3">
              <p className="font-display text-2xl text-[#572D3D]">{m.title}</p>
              {m.lines.map((l) => (
                <p key={l} className="mt-1.5 text-sm leading-relaxed text-[#29242A]/80">{l}</p>
              ))}
            </figcaption>
          </figure>
        ))}
      </div>
      <div aria-hidden className="mx-auto mt-2 h-px w-40 bg-[#B99A60]/25">
        <motion.div style={{ scaleX }} className="h-full origin-left bg-[#B99A60]" />
      </div>
      {album.length > 0 && <p className="mt-3 text-center font-display text-base italic text-[#29242A]/60">Tap a photo to see it bigger.</p>}

      {/* portal: a section's reveal animation uses a CSS filter, which would trap a fixed overlay inside it */}
      {mounted && createPortal(<AnimatePresence>{open !== null && <Lightbox photos={album} start={open} onClose={close} />}</AnimatePresence>, document.body)}
    </div>
  );
}
