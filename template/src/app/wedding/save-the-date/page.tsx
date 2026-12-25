import type { Metadata } from 'next';
import { MapPin } from 'lucide-react';
import { inviteData } from '@/lib/wedding/inviteData';
import Envelope from '@/components/wedding/Envelope';
import MusicToggle from '@/components/wedding/MusicToggle';
import Reveal from '@/components/wedding/Reveal';
import { DiyaDivider } from '@/components/wedding/Diya';

// Same for everyone: no gate, no guest data. Inherits the wedding layout (fonts, backdrop, noindex).
const title = 'Save the date: Arjun & Meera';
const description = 'Sunita & Rakesh Sharma invite you and your family for the wedding of their son Arjun with Meera. Jaipur, 15 & 16 February 2027. Reception in Delhi, 21 February.';
export const metadata: Metadata = {
  title: 'Save the date',
  description,
  openGraph: {
    type: 'website',
    url: '/wedding/save-the-date',
    siteName: 'Arjun & Meera',
    title,
    description,
    images: [{ url: '/wedding/og-save-the-date.jpg', width: 1200, height: 630, alt: 'Save the date: Arjun & Meera, February 2027' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/wedding/og-save-the-date.jpg'] },
};

const { couple } = inviteData;
const dates = [
  { day: '15', weekday: 'Monday', what: 'Tilak & Sangeet', where: 'Jaipur' },
  { day: '16', weekday: 'Tuesday', what: 'Haldi & Wedding', where: 'Jaipur' },
  { day: '21', weekday: 'Sunday', what: 'Reception', where: 'Delhi' },
];

export default function SaveTheDatePage() {
  return (
    <>
      <Envelope monogram={`${couple.second[0]}&${couple.first[0]}`} />
      <MusicToggle solo />

      <section className="flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center">
        <Reveal>
          <p className="mb-8 font-display text-lg italic text-[#7A6236]">With the blessings of our elders</p>
          <p className="font-script text-5xl text-[#7A6236] md:text-6xl">Save the date</p>
          <p className="mt-8 font-display text-2xl text-[#572D3D] md:text-3xl">Sunita &amp; Rakesh Sharma</p>
          <p className="mx-auto mt-3 max-w-xs font-display text-xl italic leading-relaxed text-[#29242A]/80">
            invite you and your family for the wedding of their son
          </p>
          <h1 className="mt-8 font-display text-6xl leading-[1.05] text-[#572D3D] md:text-8xl">
            {couple.first}
            <span className="my-2 block font-display text-2xl italic text-[#C88D94] md:text-3xl">with</span>
            {couple.second}
          </h1>
          {/* the two things guests need most, up front */}
          <div className="mt-10 space-y-3 font-display text-[#572D3D]">
            <p className="text-2xl md:text-3xl">15 &amp; 16 February 2027</p>
            <p className="text-2xl font-semibold uppercase tracking-[0.25em] text-[#572D3D]">Jaipur</p>
          </div>
        </Reveal>
      </section>

      <DiyaDivider />

      <section className="px-6 py-20">
        <Reveal>
          <h2 className="mb-10 text-center font-display text-4xl text-[#572D3D] md:text-5xl">Please mark your calendars</h2>
          <ul className="mx-auto max-w-md space-y-5">
            {dates.map((d) => (
              <li key={d.day} className="overflow-hidden rounded-2xl border border-[#B99A60]/60 bg-[#FBF7F4]/90 shadow-sm backdrop-blur">
                <div className="flex items-center gap-5 p-5">
                  <div className="w-20 shrink-0 rounded-xl bg-[#572D3D] py-3 text-center text-[#F8F2EF]">
                    <p className="font-display text-5xl leading-none">{d.day}</p>
                    <p className="mt-1 font-display text-xs uppercase tracking-[0.25em] text-[#E7CF9A]">Feb 2027</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl text-[#572D3D]">{d.what}</p>
                    <p className="font-display text-base italic text-[#29242A]/70">{d.weekday}</p>
                  </div>
                </div>
                <p className="flex items-center justify-center gap-2 border-t border-[#B99A60]/40 bg-[#B99A60]/25 py-3 font-display text-xl font-semibold uppercase tracking-[0.2em] text-[#572D3D]">
                  <MapPin size={20} strokeWidth={2.5} aria-hidden /> {d.where}
                </p>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-xs text-center font-display text-lg italic text-[#29242A]/70">
            The formal invitation, with venues and timings, will follow.
          </p>
        </Reveal>
      </section>

      <footer className="px-6 pb-24 pt-6 text-center">
        <Reveal>
          <p className="mx-auto max-w-xs font-display text-xl italic leading-relaxed text-[#29242A]/80">
            Your presence and blessings will make our celebration complete.
          </p>
          <p className="mt-6 font-display text-2xl text-[#572D3D]">Sunita &amp; Rakesh Sharma</p>
          <p className="mt-6 font-script text-4xl text-[#C88D94]">{couple.first[0]}&amp;{couple.second[0]}</p>
        </Reveal>
      </footer>
    </>
  );
}
