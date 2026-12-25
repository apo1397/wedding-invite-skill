'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { burst } from '@/lib/wedding/confetti';
import { inviteData } from '@/lib/wedding/inviteData';

type Saved = { attending: boolean; guests: number };
const PLUS = [1, 2, 3, 4, 5];

const KEY = 'wedding_rsvp';

export default function Rsvp() {
  const [attending, setAttending] = useState<boolean | null>(null);
  const [bringing, setBringing] = useState<boolean | null>(null);
  const [extra, setExtra] = useState(1);
  const [plusOnes, setPlusOnes] = useState('');
  const [message, setMessage] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'error'>('idle');
  const [saved, setSaved] = useState<Saved | null>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const s = localStorage.getItem(KEY);
      if (s) setSaved(JSON.parse(s));
    } catch {}
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (attending === null || (attending && bringing === null)) return;
    const guests = attending && bringing ? 1 + extra : 1;
    setState('sending');
    try {
      const res = await fetch('/api/wedding/rsvp', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ attending, guests, plusOnes: attending && bringing ? plusOnes : '', message }),
      });
      if (!res.ok) throw new Error();
      const s = { attending, guests };
      try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
      setSaved(s);
      setState('idle');
      if (attending) {
        navigator.vibrate?.([20, 30, 20]);
        window.dispatchEvent(new Event('wedding:rsvp-yes')); // the couple cheers
        const r = card.current?.getBoundingClientRect();
        if (r) burst(r.left + r.width / 2, r.top + 60);
      }
    } catch {
      setState('error');
    }
  }

  const pill = (active: boolean) =>
    `min-h-12 flex-1 rounded-full border px-5 font-display text-xl transition-colors ${
      active ? 'border-[#572D3D] bg-[#572D3D] text-[#F8F2EF]' : 'border-[#572D3D]/30 bg-[#FBF7F4]/70 text-[#572D3D] hover:border-[#572D3D]'
    }`;

  return (
    <div ref={card} className="mx-auto max-w-lg rounded-3xl border border-[#B99A60]/40 bg-[#FBF7F4]/80 p-6 shadow-[0_24px_60px_-30px_rgba(87,45,61,0.4)] backdrop-blur md:p-8">
      {saved ? (
        <div className="text-center">
          {saved.attending && (
            <div aria-hidden className="mb-2 flex items-end justify-center gap-2">
              {['groom-head-1', 'bride-head-1'].map((n, i) => (
                <motion.img
                  key={n}
                  src={`/wedding/peeps/${n}.svg`}
                  alt=""
                  draggable={false}
                  className="h-20 w-auto"
                  initial={{ scale: 0, rotate: i ? 8 : -8 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 12, delay: 0.15 + i * 0.12 }}
                />
              ))}
            </div>
          )}
          <p className="font-script text-4xl text-[#572D3D]">{saved.attending ? 'See you there!' : "We'll miss you"}</p>
          <p className="mt-3 text-[15px] leading-relaxed">
            {saved.attending
              ? `Your RSVP${saved.guests > 1 ? ` for ${saved.guests} of you` : ''} is recorded. Change of plans? Just message ${inviteData.contact}.`
              : `Thank you for letting us know. If plans change, just message ${inviteData.contact}.`}
          </p>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-6">
          <div className="flex gap-3">
            <button type="button" onClick={() => setAttending(true)} className={pill(attending === true)} aria-pressed={attending === true}>
              Joyfully accept
            </button>
            <button type="button" onClick={() => setAttending(false)} className={pill(attending === false)} aria-pressed={attending === false}>
              Regretfully decline
            </button>
          </div>

          {attending && (
            <>
              <fieldset>
                <legend className="font-display text-lg italic text-[#572D3D]">Are you bringing someone along?</legend>
                <div className="mt-2 flex gap-3">
                  <button type="button" onClick={() => setBringing(false)} className={pill(bringing === false)} aria-pressed={bringing === false}>
                    Just me
                  </button>
                  <button type="button" onClick={() => setBringing(true)} className={pill(bringing === true)} aria-pressed={bringing === true}>
                    Yes, with guests
                  </button>
                </div>
                {bringing && (
                  <div className="mt-4 space-y-4">
                    <label className="block">
                      <span className="text-sm text-[#29242A]/80">How many, besides you?</span>
                      <div className="mt-2 flex gap-2">
                        {PLUS.map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setExtra(n)}
                            aria-pressed={extra === n}
                            className={`h-11 w-11 rounded-full border text-sm transition-colors ${extra === n ? 'border-[#572D3D] bg-[#572D3D] text-[#F8F2EF]' : 'border-[#572D3D]/30 text-[#572D3D]'}`}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </label>
                    <label className="block">
                      <span className="text-sm text-[#29242A]/80">Their names, so we can seat you together</span>
                      <input
                        value={plusOnes}
                        onChange={(e) => setPlusOnes(e.target.value)}
                        maxLength={200}
                        placeholder="e.g. Rohan, Priya"
                        className="mt-2 w-full rounded-lg border border-[#C88D94]/60 bg-white px-4 py-3 text-base outline-none focus:border-[#572D3D]"
                      />
                    </label>
                  </div>
                )}
              </fieldset>

            </>
          )}

          {attending !== null && (
            <label className="block">
              <span className="font-display text-lg italic text-[#572D3D]">A note for the couple (optional)</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={500}
                rows={3}
                className="mt-2 w-full rounded-lg border border-[#C88D94]/60 bg-white px-4 py-3 text-base outline-none focus:border-[#572D3D]"
              />
            </label>
          )}

          <button
            type="submit"
            disabled={attending === null || (attending && bringing === null) || state === 'sending'}
            className="w-full rounded-full bg-[#572D3D] px-6 py-3.5 text-sm font-medium text-[#F8F2EF] transition-opacity disabled:opacity-40"
          >
            {state === 'sending' ? 'Sending…' : 'Send RSVP'}
          </button>
          {state === 'error' && <p className="text-center text-sm text-red-700">Couldn&rsquo;t send that — please try again.</p>}
        </form>
      )}
    </div>
  );
}
