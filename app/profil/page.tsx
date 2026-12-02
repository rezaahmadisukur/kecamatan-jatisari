import type { Metadata } from 'next';
import Image from 'next/image';
import { getProfil } from '@/lib/content';
import { PageHeader } from '@/components/page/PageHeader';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: 'Profil',
  description: 'Profil Kecamatan Jatisari: sejarah, visi misi, sambutan camat, dan struktur organisasi.',
};

export default function ProfilPage() {
  const profil = getProfil();

  return (
    <>
      <PageHeader
        title="Profil Kecamatan"
        subtitle="Mengenal lebih dekat Kecamatan Jatisari"
        breadcrumb={[
          { label: 'Beranda', href: '/' },
          { label: 'Profil' },
        ]}
      />

      {/* Sejarah dan Gambaran Wilayah */}
      <section className="py-16">
        <Container>
          <SectionHeading
            title="Sejarah dan Gambaran Wilayah"
            subtitle="Perjalanan dan potensi wilayah Kecamatan Jatisari"
          />

          <div className="prose max-w-none text-body-lg text-ink-muted mb-12">
            <p>{profil.sejarah}</p>
          </div>

          {/* Data Wilayah */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-surface-elevated p-6 text-center">
              <div className="text-display-md text-primary mb-2">
                {profil.wilayah.luas}
              </div>
              <div className="text-body-sm text-ink-muted">Luas Wilayah</div>
            </div>
            <div className="bg-surface-elevated p-6 text-center">
              <div className="text-display-md text-primary mb-2">
                {profil.wilayah.jumlahDesa}
              </div>
              <div className="text-body-sm text-ink-muted">Desa/Kelurahan</div>
            </div>
            <div className="bg-surface-elevated p-6 text-center">
              <div className="text-display-md text-primary mb-2">
                {profil.wilayah.penduduk}
              </div>
              <div className="text-body-sm text-ink-muted">Jumlah Penduduk</div>
            </div>
            <div className="bg-surface-elevated p-6 text-center">
              <div className="text-display-md text-primary mb-2">—</div>
              <div className="text-body-sm text-ink-muted">Kecamatan</div>
            </div>
          </div>

          {/* Batas Wilayah */}
          <div className="bg-surface-elevated p-6">
            <h3 className="text-heading-lg text-on-light mb-4">Batas Wilayah</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-body-md">
              <div className="flex gap-3">
                <span className="font-semibold text-ink-muted w-24">Utara:</span>
                <span className="text-on-light">{profil.wilayah.batasWilayah.utara}</span>
              </div>
              <div className="flex gap-3">
                <span className="font-semibold text-ink-muted w-24">Selatan:</span>
                <span className="text-on-light">{profil.wilayah.batasWilayah.selatan}</span>
              </div>
              <div className="flex gap-3">
                <span className="font-semibold text-ink-muted w-24">Timur:</span>
                <span className="text-on-light">{profil.wilayah.batasWilayah.timur}</span>
              </div>
              <div className="flex gap-3">
                <span className="font-semibold text-ink-muted w-24">Barat:</span>
                <span className="text-on-light">{profil.wilayah.batasWilayah.barat}</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Visi dan Misi */}
      <section className="py-16 bg-surface-elevated">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Visi */}
            <div className="bg-surface-raised p-8">
              <h2 className="text-display-sm text-on-light mb-4">Visi</h2>
              <p className="text-body-lg text-ink-muted italic">
                &ldquo;{profil.visi}&rdquo;
              </p>
            </div>

            {/* Misi */}
            <div className="bg-surface-raised p-8">
              <h2 className="text-display-sm text-on-light mb-4">Misi</h2>
              <ol className="space-y-3">
                {profil.misi.map((item, index) => (
                  <li key={index} className="flex gap-3 text-body-md text-ink-muted">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary text-on-dark text-body-sm font-bold flex items-center justify-center rounded-full">
                      {index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* Sambutan Camat */}
      <section className="py-16">
        <Container>
          <SectionHeading title="Sambutan Camat" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-surface-elevated p-6 text-center">
                {profil.sambutanCamat.foto && (
                  <div className="relative w-48 h-48 mx-auto mb-4 overflow-hidden">
                    <Image
                      src={profil.sambutanCamat.foto}
                      alt={profil.sambutanCamat.nama}
                      fill
                      className="object-cover"
                      sizes="192px"
                    />
                  </div>
                )}
                <h3 className="text-heading-lg text-on-light">
                  {profil.sambutanCamat.nama}
                </h3>
                <p className="text-body-sm text-ink-muted">Camat Jatisari</p>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="prose max-w-none text-body-lg text-ink-muted whitespace-pre-line">
                {profil.sambutanCamat.teks}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Struktur Organisasi */}
      {profil.strukturOrganisasi && profil.strukturOrganisasi.length > 0 && (
        <section className="py-16 bg-surface-elevated">
          <Container>
            <SectionHeading
              title="Struktur Organisasi"
              subtitle="Perangkat Kecamatan Jatisari"
            />

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {profil.strukturOrganisasi.map((orang, index) => (
                <div
                  key={index}
                  className="bg-surface-raised p-6 text-center"
                >
                  {orang.foto ? (
                    <div className="relative w-24 h-24 mx-auto mb-4 overflow-hidden">
                      <Image
                        src={orang.foto}
                        alt={orang.nama}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    </div>
                  ) : (
                    <div className="w-24 h-24 mx-auto mb-4 bg-primary text-on-dark flex items-center justify-center text-heading-lg font-bold">
                      {orang.nama.charAt(0)}
                    </div>
                  )}
                  <h3 className="text-body-lg text-on-light mb-1">
                    {orang.nama}
                  </h3>
                  <p className="text-body-xs text-ink-muted">{orang.jabatan}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
