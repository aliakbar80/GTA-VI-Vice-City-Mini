import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VICE CITY — Afterglow',
  description: 'A living slice of Vice City. Take the long way home.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
