import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getAllBerita, getBeritaBySlug, getAllBeritaSlugs } from '@/lib/content';
import { PageHeader } from '@/components/page/PageHeader';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { formatTanggal } from '@/lib/utils';

export async function generateStaticParams() {
  const slugs = getAllBeritaSlugs();
  return slugs.map((slug) => ({ slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const berita = getBeritaBySlug(slug);

  if (!berita) {
    return { title: 'Berita Tidak Ditemukan' };
  }

  return {
    title: berita.judul,
    description: berita.ringkasan,
    openGraph: {
      title: berita.judul,
      description: berita.ringkasan,
      images: berita.gambar ? [{ url: berita.gambar }] : [],
      type: 'article',
      publishedTime: berita.tanggal,
    },
  };
}

export default async function BeritaDetailPage({ params }: Props) {
  const { slug } = await params;
  const berita = getBeritaBySlug(slug);

  if (!berita) {
    notFound();
  }

  return (
    <>
      <PageHeader
        title={berita.judul}
        subtitle={formatTanggal(berita.tanggal)}
        breadcrumb={[
          { label: 'Beranda', href: '/' },
          { label: 'Berita', href: '/berita' },
          { label: berita.judul },
        ]}
      />

      <section className="py-16">
        <Container>
          <article className="max-w-4xl mx-auto">
            {/* Gambar utama */}
            {berita.gambar && (
              <div className="relative aspect-video mb-8 overflow-hidden">
                <Image
                  src={berita.gambar}
                  alt={berita.judul}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1200px) 100vw, 1200px"
                />
              </div>
            )}

            {/* Meta informasi */}
            <div className="flex flex-wrap gap-4 mb-8 text-body-sm text-ink-muted">
              {berita.kategori && (
                <span className="inline-flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  {berita.kategori}
                </span>
              )}
              <span className="inline-flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {formatTanggal(berita.tanggal)}
              </span>
            </div>

            {/* Konten berita */}
            <div className="prose prose-lg max-w-none">
              <div className="whitespace-pre-line text-body-lg text-ink-muted leading-relaxed">
                {berita.konten}
              </div>
            </div>

            {/* Tombol kembali */}
            <div className="mt-12 pt-8 border-t border-hairline-light">
              <Link href="/berita">
                <Button variant="secondary">
                  ← Kembali ke Berita
                </Button>
              </Link>
            </div>
          </article>
        </Container>
      </section>
    </>
  );
}
