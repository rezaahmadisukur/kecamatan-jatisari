import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllDesa, getDesaBySlug, getAllDesaSlugs } from '@/lib/content';
import { PageHeader } from '@/components/page/PageHeader';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export async function generateStaticParams() {
  const slugs = getAllDesaSlugs();
  return slugs.map((slug) => ({ slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const desa = getDesaBySlug(slug);

  if (!desa) {
    return { title: 'Desa Tidak Ditemukan' };
  }

  return {
    title: desa.nama,
    description: `Informasi lengkap ${desa.nama}, Kecamatan Jatisari. Alamat: ${desa.alamat}. Kepala Desa: ${desa.kepala}.`,
  };
}

export default async function DesaDetailPage({ params }: Props) {
  const { slug } = await params;
  const desa = getDesaBySlug(slug);

  if (!desa) {
    notFound();
  }

  return (
    <>
      <PageHeader
        title={desa.nama}
        subtitle={`${desa.jenis.charAt(0).toUpperCase() + desa.jenis.slice(1)} di Kecamatan Jatisari`}
        breadcrumb={[
          { label: 'Beranda', href: '/' },
          { label: 'Desa', href: '/desa' },
          { label: desa.nama },
        ]}
      />

      <section className="py-16">
        <Container>
          <div className="max-w-4xl mx-auto">
            {/* Informasi Utama */}
            <div className="bg-surface-elevated p-8 mb-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-meta-xs uppercase bg-primary text-on-dark px-3 py-1">
                  {desa.jenis}
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-body-lg font-semibold text-on-light mb-2">
                    Alamat
                  </h3>
                  <p className="text-body-md text-ink-muted">{desa.alamat}</p>
                </div>

                {desa.kepala && (
                  <div>
                    <h3 className="text-body-lg font-semibold text-on-light mb-2">
                      Kepala {desa.jenis === 'kelurahan' ? 'Lurah' : 'Desa'}
                    </h3>
                    <p className="text-body-md text-ink-muted">{desa.kepala}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {desa.telepon && (
                    <div>
                      <h3 className="text-body-lg font-semibold text-on-light mb-2">
                        Telepon
                      </h3>
                      <a
                        href={`tel:${desa.telepon}`}
                        className="text-body-md text-primary hover:underline"
                      >
                        {desa.telepon}
                      </a>
                    </div>
                  )}

                  {desa.email && (
                    <div>
                      <h3 className="text-body-lg font-semibold text-on-light mb-2">
                        Email
                      </h3>
                      <a
                        href={`mailto:${desa.email}`}
                        className="text-body-md text-primary hover:underline"
                      >
                        {desa.email}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Ringkasan */}
            <div className="bg-surface-elevated p-8 mb-8">
              <h2 className="text-display-sm text-on-light mb-4">Tentang {desa.nama}</h2>
              <p className="text-body-lg text-ink-muted leading-relaxed">
                {desa.ringkasan}
              </p>
            </div>

            {/* Tombol Kembali */}
            <div className="text-center">
              <Link href="/desa">
                <Button variant="secondary">
                  ← Kembali ke Daftar Desa
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
