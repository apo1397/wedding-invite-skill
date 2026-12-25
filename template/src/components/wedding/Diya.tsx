// A clay lamp with a flickering flame (CSS), used as a section divider.
export function Diya({ className = 'w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 44" className={className} aria-hidden>
      <defs>
        <radialGradient id="diya-flame" cx="50%" cy="70%" r="60%">
          <stop offset="0%" stopColor="#FFF4C2" />
          <stop offset="45%" stopColor="#F7B733" />
          <stop offset="100%" stopColor="#E0730F" stopOpacity="0.9" />
        </radialGradient>
        <radialGradient id="diya-glow">
          <stop offset="0%" stopColor="#F7B733" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F7B733" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="flame-glow" cx="20" cy="16" r="13" fill="url(#diya-glow)" />
      <path className="flame" d="M20 4c5 6 6 12 0 18-6-6-5-12 0-18z" fill="url(#diya-flame)" />
      <path d="M5 26c3 8 9 12 15 12s12-4 15-12l-3-2H8z" fill="#8A4B2E" />
      <ellipse cx="20" cy="25" rx="14" ry="3.5" fill="#B0623A" />
      <ellipse cx="20" cy="24.5" rx="9" ry="1.8" fill="#5E2E1A" opacity=".6" />
    </svg>
  );
}

export function DiyaDivider() {
  return (
    <div aria-hidden className="mx-auto flex max-w-md items-center gap-4 px-6">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B99A60]/60" />
      <Diya className="w-8" />
      <Diya className="w-10" />
      <Diya className="w-8" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B99A60]/60" />
    </div>
  );
}
