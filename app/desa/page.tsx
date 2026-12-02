import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllDesa } from '@/lib/content';
import { PageHeader } from '@/components/page/PageHeader';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Desa',
  description: 'Daftar desa dan kelurahan di wilayah Kecamatan Jatisari beserta informasi kontak dan alamat.',
};

export default function DesaPage() {
  const desaList = getAllDesa();

  return (
    <>
      <PageHeader
        title="Desa & Kelurahan"
        subtitle="Wilayah administrasi di Kecamatan Jatisari"
        breadcrumb={[
          { label: 'Beranda', href: '/' },
          { label: 'Desa' },
        ]}
      />

      <section className="py-16">
        <Container>
          {desaList.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {desaList.map((desa) => (
                <Link
                  key={desa.slug}
                  href={`/desa/${desa.slug}`}
                  className={cn(
                    'block bg-surface-elevated p-6 transition-colors duration-200',
                    'hover:bg-surface-raised',
                    'border-l-4 border-l-primary'
                  )}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-heading-lg text-on-light">
                      {desa.nama}
                    </h3>
                    <span className="text-meta-xs uppercase bg-primary text-on-dark px-2 py-1">
                      {desa.jenis}
                    </span>
                  </div>

                  <p className="text-body-sm text-ink-muted mb-2">
                    {desa.alamat}
                  </p>

                  {desa.kepala && (
                    <p className="text-body-sm text-ink-muted">
                      <span className="font-semibold">Kepala:</span> {desa.kepala}
                    </p>
                  )}

                  <span className="inline-block mt-4 text-body-sm text-primary font-semibold">
                    Lihat detail →
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-body-lg text-ink-muted text-center">
              Belum ada data desa yang tersedia.
            </p>
          )}
        </Container>
      </section>
    </>
  );
}
