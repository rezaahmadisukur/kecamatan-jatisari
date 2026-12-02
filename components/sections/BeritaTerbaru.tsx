import { getBeritaTerbaru } from '@/lib/content';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BeritaCard } from '@/components/features/BeritaCard';
import { Button } from '@/components/ui/Button';

/**
 * BeritaTerbaru - Section menampilkan berita terbaru di Beranda.
 * B-04: Berita terbaru (3 sampai 6 item) di Beranda.
 */
export function BeritaTerbaru() {
  const berita = getBeritaTerbaru(3);

  return (
    <section className="py-16">
      <Container>
        <SectionHeading
          title="Berita Terbaru"
          subtitle="Informasi dan pengumuman terkini dari Kecamatan Jatisari"
        />

        {berita.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {berita.map((item) => (
                <BeritaCard key={item.slug} berita={item} />
              ))}
            </div>

            <div className="mt-8 text-center">
              <Button href="/berita" variant="secondary">
                Lihat Semua Berita
              </Button>
            </div>
          </>
        ) : (
          <p className="text-body-lg text-ink-muted text-center">
            Belum ada berita yang dipublikasikan.
          </p>
        )}
      </Container>
    </section>
  );
}
