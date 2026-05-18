import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz'],
});

export const metadata: Metadata = {
  title: {
    default: 'Maguires Landscaping — Garden design, build & construction, Charlestown',
    template: '%s · Maguires Landscaping',
  },
  description:
    'A Charlestown-based landscape design, build and construction studio working across Newcastle and Lake Macquarie — retaining, structural decks, paved courtyards, pool surrounds and planting.',
  openGraph: {
    title: 'Maguires Landscaping',
    description:
      'A Charlestown-based landscape design, build and construction studio working across Newcastle and Lake Macquarie — retaining, structural decks, paved courtyards, pool surrounds and planting.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
