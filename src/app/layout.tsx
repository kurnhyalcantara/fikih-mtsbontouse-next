import type { Metadata, Viewport } from 'next';
import { Nunito } from 'next/font/google';
import './globals.css';
import { Providers } from '@/providers';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-nunito',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Fikih MTs Bontouse',
    template: '%s | Fikih MTs Bontouse',
  },
  description:
    'Modul Pembelajaran Fikih Berbasis Progressive Web Apps untuk siswa MTs As\'adiyah No. 2 Bontouse',
  keywords: ['fikih', 'pembelajaran', 'MTs', 'Bontouse', 'Islamic education'],
  authors: [{ name: 'Kurniawan', url: 'mailto:kurnhyalcantara@gmail.com' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#006f59',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={nunito.variable}>
      <body className="min-h-screen flex flex-col antialiased">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
