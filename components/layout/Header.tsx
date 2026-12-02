import Link from 'next/link';
import Image from 'next/image';
import { getSiteConfig } from '@/lib/content';
import { Container } from '@/components/ui/Container';
import { NavMenu } from './NavMenu';
import { MobileMenuButton } from './MobileMenuButton';

/**
 * Header - Header utama dengan logo, nama kecamatan, dan navigasi.
 * G-02: Header menampilkan logo, nama kecamatan, menu utama; menu mobile (hamburger).
 */
export function Header() {
  const site = getSiteConfig();

  return (
    <header className="bg-canvas-light border-b border-hairline-light sticky top-0 z-40">
      <Container className="flex items-center justify-between h-16">
        {/* Logo dan nama kecamatan */}
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/assets/logo/logo.webp"
            alt={`Logo ${site.nama}`}
            width={48}
            height={48}
            className="w-12 h-12 object-contain"
            priority
          />
          <div className="hidden sm:block">
            <div className="text-heading-lg text-on-light leading-tight">
              {site.nama}
            </div>
            <div className="text-meta-xs text-ink-muted leading-tight">
              {site.tagline}
            </div>
          </div>
        </Link>

        {/* Navigasi desktop */}
        <NavMenu items={site.menu} />

        {/* Tombol mobile menu */}
        <MobileMenuButton />
      </Container>
    </header>
  );
}
