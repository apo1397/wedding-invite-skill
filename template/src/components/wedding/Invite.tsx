import { MapPin } from 'lucide-react';
import { displayNames, type Guest } from '@/lib/wedding/guests';
import { inviteData, mainEvent } from '@/lib/wedding/inviteData';
import Envelope from './Envelope';
import Hero from './Hero';
import Reveal from './Reveal';
import ScratchCard from './ScratchCard';
import Countdown from './Countdown';
import Program from './Program';
import Rsvp from './Rsvp';
import MusicToggle from './MusicToggle';
import Story from './Story';
import PhotoToran from './PhotoToran';
import { toranPhotos } from '@/lib/wedding/album';
import { DiyaDivider } from './Diya';
import Peeps from './Peeps';

const { couple, city, timeZone, whatsapp, welcome, travel, story } = inviteData;
const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Date(iso).toLocaleString('en-IN', { timeZone, ...opts });

export default function Invite({ guest }: { guest: Guest }) {
  const monogram = `${couple.second[0]}&${couple.first[0]}`; // initials on the wax seal
  const footerMonogram = `${couple.first[0]}&${couple.second[0]}`; // both initials, e.g. A&M
  const events = inviteData.events
    .filter((e) => guest.events.includes(e.id))
    .map((e) => ({
      ...e,
      dateLabel: fmt(e.start, { weekday: 'long', day: 'numeric', month: 'long' }),
      timeLabel: fmt(e.start, { hour: 'numeric', minute: '2-digit' }),
    }));

  return (
    <>
      <Envelope monogram={monogram} guestName={displayNames(guest)} />
      <MusicToggle />
      <Peeps />

      <Hero guestName={displayNames(guest)} team={guest.team} first={couple.first} second={couple.second} city={city} />

      <Reveal>
        <section id="welcome" className="px-6 pb-16 pt-20">
          <ScratchCard>
            <p className="font-script text-3xl text-[#7A6236]">Save the date</p>
            <p className="mt-3 font-display text-5xl text-[#572D3D]">{fmt(mainEvent.start, { day: 'numeric', month: 'long' })}</p>
            <p className="font-display text-2xl text-[#572D3D]">{fmt(mainEvent.start, { year: 'numeric' })}</p>
            <p className="mt-2 font-display text-lg italic text-[#29242A]/70">{city}</p>
          </ScratchCard>
        </section>
      </Reveal>

      <Reveal>
        <section className="px-6 pb-20 text-center">
          <p className="mx-auto max-w-md font-display text-2xl leading-relaxed text-[#572D3D] md:text-3xl">{welcome}</p>
        </section>
      </Reveal>

      {/* our story */}
      <Reveal>
        <section id="story" className="pb-20">
          <h2 className="mb-8 text-center font-display text-5xl text-[#572D3D]">Our story</h2>
          <Story moments={story} />
        </section>
      </Reveal>

      {toranPhotos.length > 0 && (
        <>
          <DiyaDivider />

          {/* little moments: every photo that isn't in a chapter card hangs from a toran */}
          <Reveal>
            <section id="moments" className="pb-12 pt-4">
              <h2 className="text-center font-display text-5xl text-[#572D3D]">Little moments</h2>
              <p className="mx-auto mb-6 mt-2 max-w-xs text-center font-display text-lg italic text-[#29242A]/70">A few more of our favourite days. Tap one to see it bigger.</p>
              <PhotoToran />
            </section>
          </Reveal>
        </>
      )}

      <DiyaDivider />

      <Reveal>
        <section id="countdown" className="px-6 py-20 text-center">
          <p className="mb-8 font-script text-4xl text-[#7A6236]">{inviteData.occasion.countdown}</p>
          <Countdown target={mainEvent.start} />
        </section>
      </Reveal>

      <DiyaDivider />

      <section id="program" className="px-6 py-20">
        <Reveal>
          <h2 className="mb-12 text-center font-display text-5xl text-[#572D3D]">The celebrations</h2>
        </Reveal>
        <Program events={events} />
      </section>

      <DiyaDivider />

      <Reveal>
        <section id="rsvp" className="px-6 py-20">
          <h2 className="mb-3 text-center font-display text-5xl text-[#572D3D]">Will you join us?</h2>
          <p className="mx-auto mb-10 max-w-md text-center text-[15px] leading-relaxed text-[#29242A]/80">
            Please RSVP soon — rooms at the hotel are allotted against your reply.
          </p>
          <Rsvp />
        </section>
      </Reveal>

      <Reveal>
        <section className="px-6 py-20">
          <div className="mx-auto max-w-lg space-y-5">
            <h2 className="font-display text-5xl text-[#572D3D]">Getting there</h2>
            <p className="text-[15px] leading-relaxed">{travel.transport}</p>
            <p className="text-[15px] leading-relaxed">
              Your stay:{' '}
              <a href={travel.stay.mapUrl} target="_blank" rel="noreferrer" className="font-medium text-[#572D3D] underline decoration-[#B99A60]/60 underline-offset-4">
                {travel.stay.name}
              </a>
              . {travel.accommodation}
            </p>
            <div className="overflow-hidden rounded-2xl border border-[#B99A60]/40 shadow-[0_24px_60px_-30px_rgba(87,45,61,0.4)]">
              <iframe
                src={travel.mapEmbed}
                title={`Map of ${city}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-72 w-full border-0 md:h-96"
              />
            </div>
          </div>
        </section>
      </Reveal>

      {/* make a trip of it */}
      <Reveal>
        <section className="px-6 pb-20">
          <div className="mx-auto max-w-lg">
            <h2 className="font-display text-5xl text-[#572D3D]">Make a trip of it</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#29242A]/80">
              If you can spare a day or two, the region rewards it. A few places we&rsquo;d send you to:
            </p>
            <ul className="mt-8 space-y-6">
              {travel.itinerary.map((t) => (
                <li key={t.name} className="rounded-2xl border border-[#B99A60]/40 bg-[#FBF7F4]/80 p-5 backdrop-blur">
                  <p className="font-display text-lg italic text-[#7A6236]">{t.when}</p>
                  <h3 className="mt-1 font-display text-3xl text-[#572D3D]">{t.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed">{t.note}</p>
                  <a
                    href={t.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#572D3D]/30 bg-[#FBF7F4]/70 px-4 text-sm transition-colors hover:bg-[#572D3D] hover:text-[#F8F2EF]"
                  >
                    <MapPin size={16} /> Open in Maps
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      <footer className="px-6 pb-24 pt-10 text-center text-sm text-[#29242A]/70">
        {whatsapp ? (
          <a href={`https://wa.me/${whatsapp}`} className="text-[#572D3D] underline underline-offset-4">
            Questions? WhatsApp {inviteData.contact}
          </a>
        ) : (
          <span>Questions? Reach out to {inviteData.contact}.</span>
        )}
        <p className="mt-6 font-script text-4xl text-[#C88D94]">{footerMonogram}</p>
      </footer>

      <a
        href="#rsvp"
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-11 items-center rounded-full bg-[#572D3D] px-5 text-sm text-[#F8F2EF] shadow-lg transition-transform hover:scale-105"
      >
        RSVP
      </a>
    </>
  );
}
