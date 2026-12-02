import type { Metadata } from 'next';
import { getAllBerita } from '@/lib/content';
import { PageHeader } from '@/components/page/PageHeader';
import { Container } from '@/components/ui/Container';
import { BeritaCard } from '@/components/features/BeritaCard';

export const metadata: Metadata = {
  title: 'Berita',
  description: 'Berita terkini, pengumuman, dan informasi kegiatan dari Kecamatan Jatisari.',
};

export default function BeritaPage() {
  const beritaList = getAllBerita();

  return (
    <>
      <PageHeader
        title="Berita & Informasi"
        subtitle="Kabar terkini dari Kecamatan Jatisari"
        breadcrumb={[
          { label: 'Beranda', href: '/' },
          { label: 'Berita' },
        ]}
      />

      <section className="py-16">
        <Container>
          {beritaList.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {beritaList.map((item) => (
                <BeritaCard key={item.slug} berita={item} />
              ))}
            </div>
          ) : (
            <p className="text-body-lg text-ink-muted text-center">
              Belum ada berita yang dipublikasikan.
            </p>
          )}
        </Container>
      </section>
    </>
  );
}
