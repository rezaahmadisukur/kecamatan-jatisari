import Link from 'next/link';
import Image from 'next/image';
import type { Berita } from '@/lib/types';
import { formatTanggal, cn } from '@/lib/utils';

type BeritaCardProps = {
  berita: Berita;
  className?: string;
};

/**
 * BeritaCard - Kartu untuk menampilkan ringkasan berita.
 * Digunakan di halaman daftar berita dan section berita terbaru di Beranda.
 */
export function BeritaCard({ berita, className }: BeritaCardProps) {
  return (
    <Link
      href={`/berita/${berita.slug}`}
      className={cn(
        'block bg-surface-elevated transition-colors duration-200',
        'hover:bg-surface-raised',
        'flex flex-col',
        className
      )}
    >
      {berita.gambar && (
        <div className="relative aspect-video overflow-hidden bg-surface-raised">
          <Image
            src={berita.gambar}
            alt={berita.judul}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col">
        {berita.kategori && (
          <span className="inline-block bg-primary text-on-dark text-meta-xs uppercase px-2 py-1 mb-3 w-fit">
            {berita.kategori}
          </span>
        )}

        <h3 className="text-heading-lg text-on-light mb-2">{berita.judul}</h3>

        <p className="text-body-sm text-ink-muted mb-3">
          {formatTanggal(berita.tanggal)}
        </p>

        <p className="text-body-md text-ink-muted flex-1">{berita.ringkasan}</p>

        <span className="inline-block mt-4 text-body-sm text-primary font-semibold">
          Baca selengkapnya →
        </span>
      </div>
    </Link>
  );
}
