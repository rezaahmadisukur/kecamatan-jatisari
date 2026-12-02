import Link from 'next/link';
import type { Layanan } from '@/lib/types';
import { cn } from '@/lib/utils';

type LayananCardProps = {
  layanan: Layanan;
  className?: string;
};

/**
 * LayananCard - Kartu untuk menampilkan ringkasan layanan.
 * Digunakan di halaman daftar layanan dan section layanan unggulan di Beranda.
 */
export function LayananCard({ layanan, className }: LayananCardProps) {
  return (
    <Link
      href={`/layanan/${layanan.slug}`}
      className={cn(
        'block bg-surface-elevated p-6 transition-colors duration-200',
        'hover:bg-surface-raised',
        'border-l-4 border-l-primary',
        className
      )}
    >
      <h3 className="text-heading-lg text-on-light mb-2">{layanan.nama}</h3>
      <p className="text-body-md text-ink-muted mb-4">{layanan.ringkasan}</p>

      {layanan.jamPelayanan && (
        <p className="text-body-xs text-ink-muted">
          <span className="font-semibold">Jam Pelayanan:</span>{' '}
          {layanan.jamPelayanan}
        </p>
      )}

      {layanan.biaya && (
        <p className="text-body-xs text-ink-muted mt-1">
          <span className="font-semibold">Biaya:</span> {layanan.biaya}
        </p>
      )}

      <span className="inline-block mt-4 text-body-sm text-primary font-semibold">
        Lihat detail →
      </span>
    </Link>
  );
}
