import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getAllLayanan, getLayananBySlug, getAllLayananSlugs } from '@/lib/content';
import { PageHeader } from '@/components/page/PageHeader';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export async function generateStaticParams() {
  const slugs = getAllLayananSlugs();
  return slugs.map((slug) => ({ slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const layanan = getLayananBySlug(slug);

  if (!layanan) {
    return { title: 'Layanan Tidak Ditemukan' };
  }

  return {
    title: layanan.nama,
    description: layanan.ringkasan,
  };
}

export default async function LayananDetailPage({ params }: Props) {
  const { slug } = await params;
  const layanan = getLayananBySlug(slug);

  if (!layanan) {
    notFound();
  }

  return (
    <>
      <PageHeader
        title={layanan.nama}
        subtitle={layanan.ringkasan}
        breadcrumb={[
          { label: 'Beranda', href: '/' },
          { label: 'Layanan', href: '/layanan' },
          { label: layanan.nama },
        ]}
      />

      <section className="py-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Informasi Utama */}
            <div className="lg:col-span-2 space-y-8">
              {/* Persyaratan */}
              <div>
                <SectionHeading title="Persyaratan" />
                <ul className="space-y-3">
                  {layanan.persyaratan.map((item, index) => (
                    <li key={index} className="flex gap-3 text-body-md">
                      <span className="flex-shrink-0 w-6 h-6 bg-primary text-on-dark text-body-sm font-bold flex items-center justify-center rounded-full">
                        {index + 1}
                      </span>
                      <span className="text-ink-muted">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Alur Pengurusan */}
              {layanan.alur && layanan.alur.length > 0 && (
                <div>
                  <SectionHeading title="Alur Pengurusan" />
                  <ol className="space-y-4">
                    {layanan.alur.map((step, index) => (
                      <li key={index} className="flex gap-4">
                        <div className="flex-shrink-0 w-10 h-10 bg-primary text-on-dark text-body-lg font-bold flex items-center justify-center rounded-full">
                          {index + 1}
                        </div>
                        <div className="flex-1 pt-2">
                          <p className="text-body-md text-ink-muted">{step}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Dasar Hukum */}
              {layanan.dasarHukum && layanan.dasarHukum.length > 0 && (
                <div>
                  <SectionHeading title="Dasar Hukum" />
                  <ul className="space-y-2">
                    {layanan.dasarHukum.map((item, index) => (
                      <li key={index} className="flex gap-3 text-body-md text-ink-muted">
                        <span className="text-primary">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sidebar Informasi */}
            <div className="lg:col-span-1">
              <div className="bg-surface-elevated p-6 sticky top-24 space-y-6">
                <div>
                  <h3 className="text-body-lg font-semibold text-on-light mb-2">
                    Biaya
                  </h3>
                  <p className="text-body-md text-ink-muted">
                    {layanan.biaya || 'Gratis'}
                  </p>
                </div>

                <div>
                  <h3 className="text-body-lg font-semibold text-on-light mb-2">
                    Jam Pelayanan
                  </h3>
                  <p className="text-body-md text-ink-muted">
                    {layanan.jamPelayanan || 'Senin - Jumat, 08.00 - 15.00 WIB'}
                  </p>
                </div>

                <div className="pt-6 border-t border-hairline-light">
                  <p className="text-body-sm text-ink-muted">
                    Untuk informasi lebih lanjut, silakan hubungi kami melalui halaman Kontak.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
