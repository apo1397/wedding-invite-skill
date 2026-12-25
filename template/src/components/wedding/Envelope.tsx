'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PenLine } from 'lucide-react';

type Phase = 'closed' | 'opening' | 'inside' | 'done';

// Fixed overlay: flap flips → seal cracks → we push "through" the card into the invite.
export default function Envelope({ monogram, guestName }: { monogram: string; guestName?: string }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('closed');
  const nameRef = useRef<HTMLSpanElement>(null);
  const [nameWidth, setNameWidth] = useState(0);

  useEffect(() => {
    if (reduce) setPhase('done');
  }, [reduce]);

  useEffect(() => {
    document.body.style.overflow = phase === 'done' ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  useEffect(() => {
    if (nameRef.current) setNameWidth(nameRef.current.getBoundingClientRect().width);
  }, [guestName]);

  const open = () => {
    if (phase !== 'closed') return;
    window.dispatchEvent(new Event('wedding:open')); // user gesture → music may start
    setPhase('opening');
    setTimeout(() => setPhase('inside'), 650);
    setTimeout(() => setPhase('done'), 1500);
  };
  const skip = () => {
    window.dispatchEvent(new Event('wedding:open'));
    setPhase('done');
  };

  const opening = phase !== 'closed';
  const inside = phase === 'inside';

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="cover"
          className="paper-grain fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#F8F2EF] px-6"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          {/* handwritten "For …": clip-path wipe with a pen nib riding the edge */}
          <div className="relative mb-8">
            <motion.span
              ref={nameRef}
              className="inline-block font-names text-2xl text-[#572D3D]"
              initial={{ clipPath: 'inset(-20% 100% -20% 0)' }}
              animate={{ clipPath: 'inset(-20% 0% -20% 0)' }}
              transition={{ duration: 1.6, delay: 0.3, ease: 'easeInOut' }}
            >
              {guestName ? `For ${guestName}` : 'From Sunita & Rakesh Sharma'}
            </motion.span>
            {nameWidth > 0 && (
              <motion.span
                aria-hidden
                className="absolute -top-1 left-0 text-[#7A6236]"
                initial={{ x: 0, opacity: 0 }}
                animate={{ x: [0, nameWidth, nameWidth], opacity: [1, 1, 0] }}
                transition={{ duration: 2, delay: 0.3, times: [0, 0.8, 1], ease: 'easeInOut' }}
              >
                <PenLine size={18} />
              </motion.span>
            )}
          </div>

          {/* the whole envelope scales toward the viewer once the flap is open */}
          <motion.div
            className="relative aspect-[4/3] w-full max-w-sm"
            style={{ perspective: 1000 }}
            animate={inside ? { scale: 7, y: 120, opacity: 0 } : { scale: 1, y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.7, 0, 0.3, 1] }}
          >
            {/* envelope back */}
            <div className="absolute inset-0 rounded-lg bg-[#D9AEB4] shadow-[0_30px_60px_-25px_rgba(87,45,61,0.5)]" />
            {/* card inside — the thing we "enter" */}
            <motion.div
              className="absolute inset-x-5 bottom-3 top-3 flex items-center justify-center rounded-md bg-[#FBF7F4]"
              animate={inside ? { y: -60 } : opening ? { y: -22 } : { y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <span className="font-script text-2xl text-[#C88D94]">{monogram}</span>
            </motion.div>
            {/* front pocket */}
            <div
              className="absolute inset-0 rounded-lg bg-[#CF9DA4]"
              style={{ clipPath: 'polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%)' }}
            />
            {/* flap */}
            <motion.div
              className="absolute inset-x-0 top-0 h-[58%] origin-top rounded-t-lg bg-[#C88D94]"
              style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
              animate={{ rotateX: opening ? -180 : 0 }}
              transition={{ duration: 0.65, ease: 'easeInOut' }}
            />
            {/* wax seal: a button while closed, two falling halves once opening */}
            {!opening ? (
              <motion.button
                type="button"
                onClick={open}
                aria-label="Open invitation"
                className="absolute left-1/2 top-[58%] flex h-20 w-20 items-center justify-center rounded-full font-display text-2xl text-[#F8F2EF] shadow-lg"
                style={{ x: '-50%', y: '-50%', background: 'radial-gradient(circle at 35% 30%, #E6D3A0, #B99A60 55%, #8A7140)' }}
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                {monogram}
              </motion.button>
            ) : (
              [-1, 1].map((side) => (
                <motion.div
                  key={side}
                  aria-hidden
                  className="absolute left-1/2 top-[58%] flex h-20 w-20 items-center justify-center rounded-full font-display text-2xl text-[#F8F2EF]"
                  style={{
                    x: '-50%',
                    y: '-50%',
                    background: 'radial-gradient(circle at 35% 30%, #E6D3A0, #B99A60 55%, #8A7140)',
                    clipPath: side < 0 ? 'inset(0 50% 0 0)' : 'inset(0 0 0 50%)',
                  }}
                  initial={{ x: '-50%', y: '-50%', rotate: 0, opacity: 1 }}
                  animate={{ x: `calc(-50% + ${side * 34}px)`, y: 'calc(-50% + 70px)', rotate: side * -28, opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.4, 0, 1, 1] }}
                >
                  {monogram}
                </motion.div>
              ))
            )}
          </motion.div>

          {/* light bloom at the moment we pass through */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: 'radial-gradient(circle at 50% 45%, #FFF6F0 0%, #F8F2EF 35%, transparent 70%)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: inside ? 1 : 0 }}
            transition={{ duration: 0.5, delay: inside ? 0.35 : 0 }}
          />

          <motion.div className="flex flex-col items-center" animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: 0.3 }}>
            <button
              type="button"
              onClick={open}
              className="mt-12 rounded-full bg-[#572D3D] px-8 py-3 text-sm font-medium tracking-wide text-[#F8F2EF]"
            >
              Open invitation
            </button>
            <button type="button" onClick={skip} className="mt-4 p-2 font-display text-lg italic text-[#572D3D]/70">
              Skip
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
