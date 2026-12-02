import { getSiteConfig } from '@/lib/content';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

/**
 * Hero - Banner utama beranda dengan nama kecamatan, tagline, dan CTA.
 * B-01: Hero dengan nama kecamatan, tagline, dan tombol ke Layanan dan Kontak.
 */
export function Hero() {
  const site = getSiteConfig();

  return (
    <section className="bg-primary text-on-dark">
      <Container className="py-16 md:py-24 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="text-display-xl mb-4">{site.nama}</h1>
          <p className="text-display-md mb-8 opacity-90">{site.tagline}</p>

          <div className="flex flex-wrap gap-4">
            <Button href="/layanan" variant="primary">
              Lihat Layanan
            </Button>
            <Button href="/kontak" variant="secondary">
              Hubungi Kami
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
