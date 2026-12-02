import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { getSiteConfig } from '@/lib/content';
import { TopBar } from '@/components/layout/TopBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const site = getSiteConfig();

export const metadata: Metadata = {
  title: {
    default: site.nama,
    template: `%s | ${site.nama}`,
  },
  description: site.tagline,
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://kecamatan-jatisari.go.id'
  ),
  icons: {
    icon: [
      { url: '/assets/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/assets/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/assets/favicon/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [
      { url: '/assets/favicon/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/assets/favicon/favicon.svg',
      },
    ],
  },
  manifest: '/assets/favicon/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: site.nama,
    title: site.nama,
    description: site.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-canvas-light text-on-light antialiased">
        {/* Skip link untuk aksesibilitas */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-primary focus:text-on-dark focus:px-4 focus:py-2"
        >
          Lewati ke konten utama
        </a>

        {/* G-01: Bar atas */}
        <TopBar />

        {/* G-02: Header dengan navigasi */}
        <Header />

        {/* Konten utama */}
        <main id="main-content" className="flex-1">
          {children}
        </main>

        {/* G-04: Footer */}
        <Footer />
      </body>
    </html>
  );
}
