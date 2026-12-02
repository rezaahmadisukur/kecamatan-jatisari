import type { Desa } from '@/lib/types';

// DAFTAR DESA/KELURAHAN DI KECAMATAN JATISARI
// Data di bawah adalah placeholder. Ganti dengan data resmi dari pihak kecamatan.

export const desaList: Desa[] = [
  {
    slug: 'jatisari',
    nama: 'Desa Jatisari',
    jenis: 'desa',
    alamat: 'Jl. Raya Jatisari No. 10, Kec. Jatisari',
    kepala: '[Nama Kepala Desa]',
    telepon: '(0xxx) xxx-xxxx',
    email: 'desa.jatisari@[domain].go.id',
    ringkasan: 'Desa pusat kecamatan yang menjadi lokasi kantor kecamatan dan sebagian besar fasilitas publik.',
  },
  {
    slug: 'mulyasari',
    nama: 'Desa Mulyasari',
    jenis: 'desa',
    alamat: 'Jl. Mulyasari No. 5, Kec. Jatisari',
    kepala: '[Nama Kepala Desa]',
    telepon: '(0xxx) xxx-xxxx',
    ringkasan: 'Desa dengan potensi pertanian dan perkebunan yang menjadi tulang punggung ekonomi lokal.',
  },
  {
    slug: 'sukamulya',
    nama: 'Desa Sukamulya',
    jenis: 'desa',
    alamat: 'Jl. Sukamulya No. 8, Kec. Jatisari',
    kepala: '[Nama Kepala Desa]',
    telepon: '(0xxx) xxx-xxxx',
    ringkasan: 'Desa yang dikenal dengan kegiatan UMKM dan kerajinan tangan masyarakatnya.',
  },
  {
    slug: 'karangmulya',
    nama: 'Desa Karangmulya',
    jenis: 'desa',
    alamat: 'Jl. Karangmulya No. 3, Kec. Jatisari',
    kepala: '[Nama Kepala Desa]',
    telepon: '(0xxx) xxx-xxxx',
    ringkasan: 'Desa yang berbatasan langsung dengan wilayah kecamatan tetangga di sisi timur.',
  },
  {
    slug: 'mekarsari',
    nama: 'Desa Mekarsari',
    jenis: 'desa',
    alamat: 'Jl. Mekarsari No. 12, Kec. Jatisari',
    kepala: '[Nama Kepala Desa]',
    telepon: '(0xxx) xxx-xxxx',
    ringkasan: 'Desa dengan luas wilayah terbesar di Kecamatan Jatisari, didominasi lahan pertanian.',
  },
  {
    slug: 'harjamulya',
    nama: 'Desa Harjamulya',
    jenis: 'desa',
    alamat: 'Jl. Harjamulya No. 7, Kec. Jatisari',
    kepala: '[Nama Kepala Desa]',
    telepon: '(0xxx) xxx-xxxx',
    ringkasan: 'Desa yang menjadi pintu masuk utama dari arah kabupaten.',
  },
];

export function getAllDesa(): Desa[] {
  return desaList;
}

export function getDesaBySlug(slug: string): Desa | undefined {
  return desaList.find((d) => d.slug === slug);
}

export function getJumlahDesa(): number {
  return desaList.length;
}
