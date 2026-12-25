'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { CalendarPlus, MapPin } from 'lucide-react';
import type { WeddingEvent } from '@/lib/wedding/inviteData';

export type ProgramEvent = WeddingEvent & { dateLabel: string; timeLabel: string };

const track = (event: 'calendar' | 'directions', label: string) =>
  fetch('/api/wedding/track', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ event, label }),
    keepalive: true,
  }).catch(() => {});

const icsDate = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '');

function downloadIcs(e: WeddingEvent) {
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//wedding//EN', 'BEGIN:VEVENT',
    `UID:${e.id}@wedding`, `DTSTAMP:${icsDate(new Date().toISOString())}`,
    `DTSTART:${icsDate(e.start)}`, `DTEND:${icsDate(e.end)}`,
    `SUMMARY:${e.name}`, `LOCATION:${e.venue}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `${e.id}.ics` });
  a.click();
  URL.revokeObjectURL(url);
}

export default function Program({ events }: { events: ProgramEvent[] }) {
  const ref = useRef<HTMLOListElement>(null);
  // the gold line draws itself as you scroll down the programme
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 70%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });

  return (
    <ol ref={ref} className="relative mx-auto max-w-lg pl-9">
      <div aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-[#B99A60]/25" />
      <motion.div aria-hidden style={{ scaleY }} className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-[#B99A60]" />
      {events.map((e) => (
        <li key={e.id} className="relative pb-12 last:pb-0">
          <span className="absolute -left-9 top-2.5 h-[15px] w-[15px] rounded-full border-2 border-[#B99A60] bg-[#F8F2EF]" />
          <p className="font-display text-lg italic text-[#7A6236]">{e.dateLabel}</p>
          <h3 className="mt-1 font-display text-4xl text-[#572D3D]">{e.name}</h3>
          <p className="mt-2 text-[15px]">
            {e.timeLabel} onwards ·{' '}
            <a href={e.mapUrl} target="_blank" rel="noreferrer" className="underline decoration-[#B99A60]/60 underline-offset-4 hover:text-[#572D3D]">
              {e.venue}
            </a>
          </p>
          {e.attire && <p className="mt-1 text-sm text-[#29242A]/70">Attire: {e.attire}</p>}
          {e.note && <p className="mt-1 font-display text-lg italic text-[#29242A]/70">{e.note}</p>}
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => { track('calendar', e.name); downloadIcs(e); }}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#572D3D]/30 bg-[#FBF7F4]/70 px-4 text-sm transition-colors hover:bg-[#572D3D] hover:text-[#F8F2EF]"
            >
              <CalendarPlus size={16} /> Add to calendar
            </button>
            <a
              href={e.mapUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => track('directions', e.name)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#572D3D]/30 bg-[#FBF7F4]/70 px-4 text-sm transition-colors hover:bg-[#572D3D] hover:text-[#F8F2EF]"
            >
              <MapPin size={16} /> Directions
            </a>
          </div>
        </li>
      ))}
    </ol>
  );
}
