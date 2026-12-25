import { redirect } from 'next/navigation';

// The invite lives at /wedding (personal links: /wedding?g=<guest name>); the save-the-date at /wedding/save-the-date.
export default function Home() {
  redirect('/wedding');
}
