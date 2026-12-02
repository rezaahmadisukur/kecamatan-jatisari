import { getLayananUnggulan } from '@/lib/content';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LayananCard } from '@/components/features/LayananCard';
import { Button } from '@/components/ui/Button';

/**
 * LayananUnggulan - Section menampilkan layanan unggulan di Beranda.
 * B-03: Layanan unggulan (kartu) di Beranda.
 */
export function LayananUnggulan() {
  const layanan = getLayananUnggulan();

  return (
    <section className="py-16 bg-surface-elevated">
      <Container>
        <SectionHeading
          title="Layanan Unggulan"
          subtitle="Layanan prioritas yang kami sediakan untuk masyarakat"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {layanan.map((item) => (
            <LayananCard key={item.slug} layanan={item} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button href="/layanan" variant="secondary">
            Lihat Semua Layanan
          </Button>
        </div>
      </Container>
    </section>
  );
}
