'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { burst } from '@/lib/wedding/confetti';

// Canvas overlay scratched away with destination-out; the real text sits in the DOM underneath.
export default function ScratchCard({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const last = useRef<[number, number] | null>(null);
  const moves = useRef(0);
  const lastBuzz = useRef(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const paint = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width: w, height: h } = c.getBoundingClientRect();
      c.width = w * dpr;
      c.height = h * dpr;
      const ctx = c.getContext('2d')!;
      ctx.scale(dpr, dpr);
      // blush base
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#DDB0B6');
      g.addColorStop(1, '#C48590');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // fine diagonal gold hairlines
      ctx.strokeStyle = 'rgba(185,154,96,0.22)';
      ctx.lineWidth = 1;
      for (let x = -h; x < w + h; x += 14) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + h, h);
        ctx.stroke();
      }
      // heart outline
      const cx = w / 2, cy = h / 2 - 14, s = 26;
      ctx.beginPath();
      ctx.moveTo(cx, cy + s * 0.9);
      ctx.bezierCurveTo(cx - s * 1.6, cy - s * 0.2, cx - s * 0.9, cy - s * 1.3, cx, cy - s * 0.4);
      ctx.bezierCurveTo(cx + s * 0.9, cy - s * 1.3, cx + s * 1.6, cy - s * 0.2, cx, cy + s * 0.9);
      ctx.closePath();
      ctx.fillStyle = 'rgba(248,242,239,0.22)';
      ctx.fill();
      ctx.strokeStyle = '#F8F2EF';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // caption in the display face
      const fam = getComputedStyle(c).getPropertyValue('--font-display') || 'serif';
      ctx.fillStyle = '#F8F2EF';
      ctx.font = `italic 500 19px ${fam}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('scratch to reveal the date', cx, cy + s * 1.9);
    };
    if (document.fonts) document.fonts.ready.then(paint);
    else paint();
  }, []);

  // ponytail: Android-only haptics; iOS Safari has no vibrate API
  const buzz = (p: number | number[]) => navigator.vibrate?.(p);

  function reveal() {
    if (revealed) return;
    setRevealed(true);
    buzz([30, 40, 30]);
    const r = box.current?.getBoundingClientRect();
    if (r) burst(r.left + r.width / 2, r.top + r.height / 2);
  }

  function scratch(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    const c = e.currentTarget;
    const r = c.getBoundingClientRect();
    const ctx = c.getContext('2d')!;
    const x = e.clientX - r.left, y = e.clientY - r.top;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 44;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(...(last.current ?? [x, y])); // line from last point so fast swipes don't leave gaps
    ctx.lineTo(x, y);
    ctx.stroke();
    last.current = [x, y];
    if (Date.now() - lastBuzz.current > 90) {
      buzz(4);
      lastBuzz.current = Date.now();
    }
    if (++moves.current % 12 === 0) {
      // ponytail: sample every 16th pixel; good enough to know when ~55% is gone
      const { data } = ctx.getImageData(0, 0, c.width, c.height);
      let clear = 0, n = 0;
      for (let i = 3; i < data.length; i += 64) {
        n++;
        if (data[i] === 0) clear++;
      }
      if (clear / n > 0.55) reveal();
    }
  }

  const stop = () => {
    drawing.current = false;
    last.current = null;
  };

  return (
    <div className="mx-auto w-full max-w-sm">
      <div
        ref={box}
        className="relative overflow-hidden rounded-2xl border border-[#B99A60]/50 bg-[#FBF7F4] shadow-[0_24px_60px_-30px_rgba(87,45,61,0.45)]"
      >
        <div className="px-6 py-12 text-center">{children}</div>
        <AnimatePresence>
          {!revealed && (
            <motion.div key="cover" className="absolute inset-0" exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.5 }}>
              <canvas
                ref={canvas}
                aria-hidden
                className="absolute inset-0 h-full w-full cursor-pointer touch-none"
                onPointerDown={(e) => {
                  drawing.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  scratch(e);
                }}
                onPointerMove={scratch}
                onPointerUp={stop}
                onPointerCancel={stop}
              />
              <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="sheen h-full w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {!revealed && (
        <button type="button" onClick={reveal} className="mt-3 w-full p-2 font-display text-lg italic text-[#572D3D]/70">
          or just reveal it
        </button>
      )}
    </div>
  );
}
