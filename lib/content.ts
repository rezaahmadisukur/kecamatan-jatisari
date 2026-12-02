// Lapisan tunggal pembaca konten
// Semua halaman dan komponen HARUS mengakses konten melalui file ini,
// bukan langsung dari berkas di content/.

import { siteConfig } from '@/content/site';
import { profil } from '@/content/profil';
import {
  layananList,
  getAllLayanan as getAllLayananData,
  getLayananBySlug as getLayananBySlugData,
  getLayananUnggulan as getLayananUnggulanData,
} from '@/content/layanan';
import {
  desaList,
  getAllDesa as getAllDesaData,
  getDesaBySlug as getDesaBySlugData,
  getJumlahDesa as getJumlahDesaData,
} from '@/content/desa';
import {
  faqList,
  getAllFaq as getAllFaqData,
  getFaqByKategori as getFaqByKategoriData,
} from '@/content/faq';
import type { Berita, SiteConfig, Profil, Layanan, Desa, Faq } from './types';

// ============================================================
// SITE CONFIG
// ============================================================

export function getSiteConfig(): SiteConfig {
  return siteConfig;
}

// ============================================================
// PROFIL
// ============================================================

export function getProfil(): Profil {
  return profil;
}

// ============================================================
// LAYANAN
// ============================================================

export function getAllLayanan(): Layanan[] {
  return getAllLayananData();
}

export function getLayananBySlug(slug: string): Layanan | undefined {
  return getLayananBySlugData(slug);
}

export function getLayananUnggulan(): Layanan[] {
  return getLayananUnggulanData();
}

export function getAllLayananSlugs(): string[] {
  return layananList.map((l) => l.slug);
}

// ============================================================
// DESA
// ============================================================

export function getAllDesa(): Desa[] {
  return getAllDesaData();
}

export function getDesaBySlug(slug: string): Desa | undefined {
  return getDesaBySlugData(slug);
}

export function getJumlahDesa(): number {
  return getJumlahDesaData();
}

export function getAllDesaSlugs(): string[] {
  return desaList.map((d) => d.slug);
}

// ============================================================
// FAQ
// ============================================================

export function getAllFaq(): Faq[] {
  return getAllFaqData();
}

export function getFaqByKategori(): Record<string, Faq[]> {
  return getFaqByKategoriData();
}

// ============================================================
// BERITA (placeholder — akan diisi saat parser Markdown siap)
// ============================================================

// Data berita sementara. Nantinya akan dibaca dari berkas .md
// di content/berita/ menggunakan parser frontmatter (gray-matter).
const beritaDummy: Berita[] = [
  {
    slug: 'pembukaan-pelayanan-terpadu',
    judul: 'Pembukaan Pelayanan Terpadu Satu Pintu di Kecamatan Jatisari',
    tanggal: '2026-11-28',
    ringkasan:
      'Kecamatan Jatisari resmi membuka Pelayanan Terpadu Satu Pintu (PTSP) untuk mempercepat proses administrasi kependudukan.',
    gambar: '/images/berita/ptsp.jpg',
    kategori: 'Pengumuman',
    konten:
      'Kecamatan Jatisari resmi membuka Pelayanan Terpadu Satu Pintu (PTSP) pada Senin, 28 November 2026.\n\nDengan adanya PTSP, warga dapat mengurus seluruh dokumen kependudukan dalam satu loket tanpa harus bolak-balik antar ruangan.\n\nCamat Jatisari menyatakan bahwa inovasi ini merupakan bagian dari komitmen peningkatan kualitas pelayanan publik.',
  },
  {
    slug: 'musrenbang-kecamatan-2027',
    judul: 'Musrenbang Kecamatan Jatisari Tahun 2027 Resmi Dibuka',
    tanggal: '2026-11-15',
    ringkasan:
      'Musyawarah Perencanaan Pembangunan (Musrenbang) tingkat kecamatan digelar untuk menjaring usulan pembangunan tahun 2027.',
    gambar: '/images/berita/musrenbang.jpg',
    kategori: 'Kegiatan',
    konten:
      'Musyawarah Perencanaan Pembangunan (Musrenbang) tingkat Kecamatan Jatisari untuk tahun anggaran 2027 resmi dibuka oleh Camat Jatisari.\n\nAcara ini dihadiri oleh seluruh Kepala Desa, tokoh masyarakat, dan perwakilan UMKM di wilayah Jatisari.\n\nUsulan yang masuk akan menjadi bahan perencanaan pembangunan tahun depan.',
  },
  {
    slug: 'vaksinasi-massal-desember',
    judul: 'Jadwal Vaksinasi Massal Bulan Desember 2026',
    tanggal: '2026-11-05',
    ringkasan:
      'Kecamatan Jatisari bekerja sama dengan Puskesmas mengadakan vaksinasi massal di setiap desa selama bulan Desember.',
    gambar: '/images/berita/vaksinasi.jpg',
    kategori: 'Pengumuman',
    konten:
      'Kecamatan Jatisari bekerja sama dengan Puskesmas setempat akan mengadakan vaksinasi massal selama bulan Desember 2026.\n\nJadwal dan lokasi akan diumumkan kemudian melalui website resmi dan media sosial kecamatan.\n\nWarga diharapkan mempersiapkan KTP-el dan Kartu Keluarga saat datang ke lokasi vaksinasi.',
  },
];

export function getAllBerita(): Berita[] {
  return [...beritaDummy].sort(
    (a, b) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime()
  );
}

export function getBeritaBySlug(slug: string): Berita | undefined {
  return beritaDummy.find((b) => b.slug === slug);
}

export function getBeritaTerbaru(limit: number = 3): Berita[] {
  return getAllBerita().slice(0, limit);
}

export function getAllBeritaSlugs(): string[] {
  return beritaDummy.map((b) => b.slug);
}

export function getBeritaByKategori(kategori: string): Berita[] {
  return beritaDummy.filter(
    (b) => b.kategori?.toLowerCase() === kategori.toLowerCase()
  );
}
