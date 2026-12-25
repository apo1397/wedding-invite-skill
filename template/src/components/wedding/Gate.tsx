'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { inviteData } from '@/lib/wedding/inviteData';

type State = 'idle' | 'loading' | 'challenge' | 'blocked' | 'error' | 'timeout';
const TIMEOUT_MS = 5_000;
const input = 'w-full rounded-lg border border-[#C88D94]/60 bg-white px-4 py-3 text-base outline-none focus:border-[#572D3D]';
const button = 'w-full rounded-full bg-[#572D3D] px-6 py-3 text-sm font-medium text-[#F8F2EF] disabled:opacity-60';

// A head peeking over the top edge of the card, bobbing gently
function PeekHead({ src, side, delay }: { src: string; side: 'left' | 'right'; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.img
      src={src}
      alt=""
      aria-hidden
      draggable={false}
      className={`pointer-events-none absolute -top-[2.9rem] h-[4.4rem] w-auto select-none ${side === 'left' ? 'left-7' : 'right-7'}`}
      style={{ clipPath: 'inset(0 0 34% 0)' }}
      initial={reduce ? false : { opacity: 0 }}
      animate={reduce ? undefined : { opacity: 1, y: [0, -3, 0] }}
      transition={{ opacity: { duration: 0.5, delay: 0.3 + delay }, y: { duration: 3 + delay, repeat: Infinity, ease: 'easeInOut', delay } }}
    />
  );
}

export default function Gate({ initialQuery = '' }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [state, setState] = useState<State>(initialQuery ? 'loading' : 'idle');
  const [challenge, setChallenge] = useState<{ token: string; hint: string; wrong: boolean } | null>(null);
  const [last4, setLast4] = useState('');
  const digits = useRef<HTMLInputElement>(null);
  const whatsapp = process.env.NEXT_PUBLIC_WEDDING_WHATSAPP;

  async function post(body: object) {
    setState('loading');
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
    try {
      const res = await fetch('/api/wedding/verify', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
        signal: ctl.signal,
      });
      const data = await res.json();
      if (data.ok) {
        // ponytail: full reload instead of router.replace + refresh — the two raced from a ?g= URL and left the gate stuck
        window.location.replace('/wedding');
      } else if (data.challenge) {
        setChallenge((c) => ({ token: data.challenge.token, hint: data.hint ?? c?.hint ?? '', wrong: !!data.wrong }));
        setLast4('');
        setState('challenge');
      } else {
        setState('blocked');
      }
    } catch (e) {
      setState((e as Error).name === 'AbortError' ? 'timeout' : 'error');
    } finally {
      clearTimeout(timer);
    }
  }

  // auto-submit when the link carried a name/phone
  useEffect(() => {
    if (initialQuery) post({ query: initialQuery, via: 'link' }); // the shared link itself is the proof
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (state === 'challenge') digits.current?.focus();
  }, [state]);

  const reset = () => {
    setQuery('');
    setChallenge(null);
    setState('idle');
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="relative w-full max-w-sm rounded-2xl border border-[#B99A60]/40 bg-[#FBF7F4]/85 p-8 text-center shadow-[0_20px_60px_-30px_rgba(87,45,61,0.45)] backdrop-blur">
        <PeekHead src="/wedding/peeps/groom-head-2.svg" side="left" delay={0} />
        <PeekHead src="/wedding/peeps/bride-head-2.svg" side="right" delay={0.6} />
        <p className="font-display text-lg italic text-[#7A6236]">{/^[aeiou]/i.test(inviteData.occasion.name) ? 'An' : 'A'} {inviteData.occasion.name} in {inviteData.city}</p>
        <h1 className="mt-3 font-script text-5xl text-[#572D3D]">You&rsquo;re invited</h1>

        {state === 'blocked' ? (
          <div className="mt-6 space-y-4">
            <p className="text-[15px] leading-relaxed">
              {challenge
                ? `Those digits didn't match the number we have. If that's you, ping ${inviteData.contact} and we'll sort it out.`
                : `We couldn't find you on our list. If you think that's a mistake, ping ${inviteData.contact} and we'll sort it out.`}
            </p>
            {whatsapp && (
              <a
                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hi ${inviteData.contact}, I couldn't open the ${inviteData.occasion.name} invite (I entered "${query}").`)}`}
                className="block rounded-full bg-[#572D3D] px-6 py-3 text-sm font-medium text-[#F8F2EF]"
              >
                Message {inviteData.contact} on WhatsApp
              </a>
            )}
            <button onClick={reset} className="text-sm text-[#572D3D] underline underline-offset-4">
              Try again
            </button>
          </div>
        ) : challenge && (state === 'challenge' || state === 'loading') ? (
          <form onSubmit={(e) => { e.preventDefault(); post({ token: challenge.token, last4 }); }} className="mt-6 space-y-4">
            <p className="text-[15px] leading-relaxed">
              {challenge.hint
                ? 'Just to be sure it\u2019s you — finish the WhatsApp number we sent your invitation to.'
                : 'Just to be sure it\u2019s you — enter the last four digits of the WhatsApp number this invitation was sent to.'}
            </p>
            <div className="flex items-center justify-center gap-2 font-display text-2xl tabular-nums text-[#572D3D]">
              {challenge.hint && <span aria-hidden>{challenge.hint.replace(/•+$/, '')}</span>}
              <label className="sr-only" htmlFor="last4">Last four digits of your WhatsApp number</label>
              <input
                id="last4"
                ref={digits}
                value={last4}
                onChange={(e) => setLast4(e.target.value.replace(/\D/g, '').slice(0, 4))}
                inputMode="numeric"
                readOnly={state === 'loading'}
                autoComplete="one-time-code"
                pattern="\d{4}"
                required
                placeholder="••••"
                className="w-24 rounded-lg border border-[#C88D94]/60 bg-white px-2 py-1 text-center text-2xl tracking-[0.3em] outline-none focus:border-[#572D3D]"
              />
            </div>
            {challenge.wrong && <p className="text-sm text-red-700">That didn&rsquo;t match — try once more.</p>}
            <button type="submit" disabled={last4.length !== 4 || state === 'loading'} className={button}>
              {state === 'loading' ? 'Checking…' : 'Open my invitation'}
            </button>
            <button type="button" onClick={reset} className="text-sm text-[#572D3D] underline underline-offset-4">
              Not you? Start over
            </button>
          </form>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); post({ query }); }} className="mt-6 space-y-4">
            <label htmlFor="q" className="block text-[15px] leading-relaxed">
              Enter your name or phone number to open your invitation.
            </label>
            <input
              id="q"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
              required
              maxLength={100}
              readOnly={state === 'loading'}
              aria-busy={state === 'loading'}
              className={`${input} read-only:opacity-70`}
              placeholder="e.g. Riya Sharma or 98765 43210"
            />
            <button type="submit" disabled={state === 'loading'} className={button}>
              {state === 'loading' ? 'Checking…' : 'Open my invitation'}
            </button>
            {state === 'loading' && <p className="text-sm text-[#29242A]/60">Checking the guest list…</p>}
            {state === 'error' && <p className="text-sm text-red-700">Something went wrong — please try again.</p>}
            {state === 'timeout' && <p className="text-sm text-red-700">That took too long — check your connection and try again.</p>}
          </form>
        )}
      </div>
    </main>
  );
}
