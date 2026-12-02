import type { Metadata } from 'next';
import { getAllLayanan } from '@/lib/content';
import { PageHeader } from '@/components/page/PageHeader';
import { Container } from '@/components/ui/Container';
import { LayananCard } from '@/components/features/LayananCard';

export const metadata: Metadata = {
  title: 'Layanan',
  description: 'Daftar layanan administrasi dan pelayanan publik di Kecamatan Jatisari lengkap dengan persyaratan dan alur pengurusan.',
};

export default function LayananPage() {
  const layanan = getAllLayanan();

  return (
    <>
      <PageHeader
        title="Layanan"
        subtitle="Pelayanan administrasi dan publik di Kecamatan Jatisari"
        breadcrumb={[
          { label: 'Beranda', href: '/' },
          { label: 'Layanan' },
        ]}
      />

      <section className="py-16">
        <Container>
          {layanan.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {layanan.map((item) => (
                <LayananCard key={item.slug} layanan={item} />
              ))}
            </div>
          ) : (
            <p className="text-body-lg text-ink-muted text-center">
              Belum ada layanan yang tersedia.
            </p>
          )}
        </Container>
      </section>
    </>
  );
}
