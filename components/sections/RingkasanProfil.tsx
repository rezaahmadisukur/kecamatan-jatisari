import Image from 'next/image';
import { getProfil } from '@/lib/content';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

/**
 * RingkasanProfil - Section sambutan camat singkat dan profil wilayah.
 * B-02: Ringkasan profil dan sambutan camat singkat di Beranda.
 */
export function RingkasanProfil() {
  const profil = getProfil();

  return (
    <section className="py-16">
      <Container>
        <SectionHeading
          title="Sambutan Camat"
          subtitle="Selamat datang di website resmi Kecamatan Jatisari"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Foto dan nama camat */}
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

          {/* Teks sambutan */}
          <div className="lg:col-span-2">
            <div className="prose max-w-none text-body-lg text-ink-muted whitespace-pre-line">
              {profil.sambutanCamat.teks}
            </div>

            <div className="mt-6">
              <Button href="/profil" variant="secondary">
                Profil Lengkap
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
