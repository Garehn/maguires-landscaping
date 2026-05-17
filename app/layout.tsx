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
    default: 'Maguires Landscaping — Garden design & build, Newcastle & Lake Macquarie',
    template: '%s · Maguires Landscaping',
  },
  description:
    'A Charlestown-based landscape design and build studio working across Newcastle, Lake Macquarie and the Hunter coast.',
  openGraph: {
    title: 'Maguires Landscaping',
    description:
      'A Charlestown-based landscape design and build studio working across Newcastle, Lake Macquarie and the Hunter coast.',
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
