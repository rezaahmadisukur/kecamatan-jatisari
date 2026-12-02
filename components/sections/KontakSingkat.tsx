import { getSiteConfig } from '@/lib/content';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

/**
 * KontakSingkat - Section menampilkan informasi kontak singkat di Beranda.
 * B-05: Kontak singkat dan peta di Beranda.
 */
export function KontakSingkat() {
  const site = getSiteConfig();

  return (
    <section className="py-16 bg-surface-elevated">
      <Container>
        <SectionHeading
          title="Hubungi Kami"
          subtitle="Kami siap melayani Anda"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Alamat */}
          <div className="bg-surface-raised p-6">
            <div className="mb-4">
              <svg
                className="w-12 h-12 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="text-heading-lg text-on-light mb-2">Alamat</h3>
            <p className="text-body-md text-ink-muted">{site.kontak.alamat}</p>
          </div>

          {/* Telepon & Email */}
          <div className="bg-surface-raised p-6">
            <div className="mb-4">
              <svg
                className="w-12 h-12 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <h3 className="text-heading-lg text-on-light mb-2">Telepon</h3>
            <p className="text-body-md text-ink-muted mb-2">
              {site.kontak.telepon}
            </p>
            <p className="text-body-md text-ink-muted">{site.kontak.email}</p>
          </div>

          {/* Jam Kerja */}
          <div className="bg-surface-raised p-6">
            <div className="mb-4">
              <svg
                className="w-12 h-12 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-heading-lg text-on-light mb-2">Jam Kerja</h3>
            <p className="text-body-md text-ink-muted">{site.kontak.jamKerja}</p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Button href="/kontak" variant="primary">
            Lihat Detail Kontak
          </Button>
        </div>
      </Container>
    </section>
  );
}
