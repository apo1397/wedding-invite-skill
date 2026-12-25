import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './wedding.css';
import Backdrop from '@/components/wedding/Backdrop';
import { inviteData } from '@/lib/wedding/inviteData';

// Fonts are bundled (OFL) so the page never depends on Google Fonts at runtime.
const display = localFont({
  src: [
    { path: './fonts/cormorantgaramond-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/cormorantgaramond-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/cormorantgaramond-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/cormorantgaramond-400i.woff2', weight: '400', style: 'italic' },
    { path: './fonts/cormorantgaramond-500i.woff2', weight: '500', style: 'italic' },
  ],
  variable: '--font-display',
  display: 'swap',
});
const script = localFont({ src: './fonts/pinyonscript-400.woff2', variable: '--font-script', display: 'swap' });
const names = localFont({ src: './fonts/hennypenny-400.woff2', variable: '--font-names', display: 'swap' }); // guest greeting line
const body = localFont({
  src: [
    { path: './fonts/dmsans-400.woff2', weight: '400' },
    { path: './fonts/dmsans-500.woff2', weight: '500' },
  ],
  variable: '--font-body',
  display: 'swap',
});

// Link preview (WhatsApp etc.) for /wedding only. Crawlers have no cookie, so it stays generic — no guest names.
// openGraph replaces the site-wide one wholesale, and metadataBase makes the image URL absolute.
const { couple, city, siteUrl, occasion } = inviteData;
const pair = `${couple.first} & ${couple.second}`;
const title = `${pair} ${occasion.headline}`;
const description = `You're invited to celebrate with us in ${city}. Open your personal invitation.`;
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "You're invited",
  description,
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    url: '/wedding',
    siteName: pair,
    title,
    description,
    images: [{ url: '/wedding/og.jpg', width: 1200, height: 630, alt: `${pair} — ${occasion.name} invitation` }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/wedding/og.jpg'] },
};

export default function WeddingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      data-wedding
      className={`${display.variable} ${script.variable} ${names.variable} ${body.variable} relative isolate min-h-screen bg-[#F8F2EF] font-body text-[#29242A] antialiased`}
    >
      <Backdrop />
      {children}
    </div>
  );
}
