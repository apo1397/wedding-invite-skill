// ponytail: ~30-line confetti instead of a dependency; one burst from (x, y) in viewport px.
const COLORS = ['#C88D94', '#B99A60', '#572D3D', '#F8F2EF', '#E6D3A0'];

export function burst(x: number, y: number, count = 110) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas');
  Object.assign(c.style, { position: 'fixed', inset: '0', pointerEvents: 'none', zIndex: '60' });
  c.width = innerWidth;
  c.height = innerHeight;
  document.body.appendChild(c);
  const ctx = c.getContext('2d')!;
  const ps = Array.from({ length: count }, () => {
    const a = Math.random() * Math.PI * 2, s = 5 + Math.random() * 10;
    return {
      x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 7,
      w: 5 + Math.random() * 5, h: 7 + Math.random() * 8,
      r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
    };
  });
  let t = 0;
  const step = () => {
    ctx.clearRect(0, 0, c.width, c.height);
    for (const p of ps) {
      p.vy += 0.28; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.globalAlpha = Math.max(0, 1 - t / 160);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (++t < 160) requestAnimationFrame(step);
    else c.remove();
  };
  requestAnimationFrame(step);
}
