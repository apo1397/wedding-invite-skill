'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

// Fixed decorative layer: paisley wallpaper that drifts with scroll, soft glows, paper grain.
export default function Backdrop() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, (v) => `0px ${Math.round(v * -0.15)}px`);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div className="wallpaper-paisley absolute -inset-y-24 inset-x-0 opacity-[0.09]" style={reduce ? undefined : { backgroundPosition: drift }} />
      <div className="absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-[#C88D94] opacity-25 blur-3xl" />
      <div className="absolute -bottom-48 -right-40 h-[36rem] w-[36rem] rounded-full bg-[#B99A60] opacity-20 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#572D3D] opacity-[0.06] blur-3xl" />
      <div className="paper-grain absolute inset-0" />
    </div>
  );
}
