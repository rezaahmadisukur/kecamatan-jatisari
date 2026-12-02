import type { Layanan } from '@/lib/types';

// DAFTAR LAYANAN KECAMATAN JATISARI
// Data di bawah adalah placeholder. Ganti dengan data resmi dari pihak kecamatan.

export const layananList: Layanan[] = [
  {
    slug: 'pembuatan-ktp-el',
    nama: 'Pembuatan KTP Elektronik',
    ringkasan: 'Pelayanan penerbitan KTP-el bagi warga yang belum memiliki atau kehilangan KTP.',
    unggulan: true,
    persyaratan: [
      'Surat Pengantar dari Desa/Kelurahan',
      'Fotokopi Kartu Keluarga (KK)',
      'Fotokopi Akta Kelahiran / Ijazah terakhir',
      'Pas foto berwarna ukuran 3x4 sebanyak 2 lembar',
      'Mengisi formulir permohonan',
    ],
    alur: [
      'Warga datang ke loket pelayanan dengan membawa persyaratan',
      'Petugas memeriksa kelengkapan berkas',
      'Pemohon mengisi formulir dan melakukan perekaman data biometrik',
      'Petugas memproses permohonan ke Disdukcapil',
      'KTP-el dicetak dan diserahkan kepada pemohon (estimasi 14 hari kerja)',
    ],
    biaya: 'Gratis',
    jamPelayanan: 'Senin - Jumat, 08.00 - 15.00 WIB',
    dasarHukum: [
      'UU No. 24 Tahun 2013 tentang Administrasi Kependudukan',
      'Permendagri No. 7 Tahun 2019 tentang Pelayanan Administrasi Kependudukan',
    ],
  },
  {
    slug: 'pembuatan-kartu-keluarga',
    nama: 'Pembuatan Kartu Keluarga (KK)',
    ringkasan: 'Pelayanan penerbitan KK baru akibat perkawinan, pemisahan, atau kehilangan.',
    unggulan: true,
    persyaratan: [
      'Surat Pengantar dari Desa/Kelurahan',
      'Fotokopi KTP-el kedua orang tua / suami istri',
      'Fotokopi Akta Perkawinan / Buku Nikah (jika ada)',
      'Fotokopi Akta Kelahiran anak (jika ada)',
      'Fotokopi KK lama (jika perubahan data)',
    ],
    alur: [
      'Warga datang ke loket pelayanan dengan membawa persyaratan',
      'Petugas memeriksa kelengkapan berkas',
      'Pemohon mengisi formulir permohonan',
      'Petugas memproses ke Disdukcapil',
      'KK baru dicetak dan diserahkan (estimasi 14 hari kerja)',
    ],
    biaya: 'Gratis',
    jamPelayanan: 'Senin - Jumat, 08.00 - 15.00 WIB',
  },
  {
    slug: 'surat-keterangan-domisili',
    nama: 'Surat Keterangan Domisili',
    ringkasan: 'Surat keterangan tempat tinggal bagi warga yang membutuhkan.',
    unggulan: false,
    persyaratan: [
      'Surat Pengantar dari RT/RW',
      'Surat Pengantar dari Desa/Kelurahan',
      'Fotokopi KTP-el',
      'Fotokopi Kartu Keluarga (KK)',
    ],
    alur: [
      'Warga meminta surat pengantar RT/RW',
      'Membawa surat RT/RW ke Desa/Kelurahan untuk mendapat pengantar kecamatan',
      'Datang ke loket Kecamatan Jatisari dengan membawa seluruh berkas',
      'Petugas memverifikasi dan menerbitkan surat keterangan',
      'Surat diserahkan pada hari yang sama jika berkas lengkap',
    ],
    biaya: 'Gratis',
    jamPelayanan: 'Senin - Jumat, 08.00 - 15.00 WIB',
  },
  {
    slug: 'surat-keterangan-usaha',
    nama: 'Surat Keterangan Usaha (SKU)',
    ringkasan: 'Surat keterangan untuk keperluan perizinan usaha, pinjaman bank, atau bantuan pemerintah.',
    unggulan: false,
    persyaratan: [
      'Surat Pengantar dari RT/RW',
      'Surat Pengantar dari Desa/Kelurahan',
      'Fotokopi KTP-el pemilik usaha',
      'Fotokopi Kartu Keluarga (KK)',
      'Foto tempat usaha (opsional)',
    ],
    alur: [
      'Warga meminta surat pengantar RT/RW',
      'Membawa surat RT/RW ke Desa/Kelurahan',
      'Datang ke loket Kecamatan dengan berkas lengkap',
      'Petugas memverifikasi data usaha',
      'SKU diterbitkan dan diserahkan pada hari yang sama',
    ],
    biaya: 'Gratis',
    jamPelayanan: 'Senin - Jumat, 08.00 - 15.00 WIB',
  },
  {
    slug: 'legalisir-dokumen',
    nama: 'Legalisir Dokumen',
    ringkasan: 'Pengesahan fotokopi dokumen yang diterbitkan oleh Kecamatan atau Desa/Kelurahan.',
    unggulan: false,
    persyaratan: [
      'Fotokopi dokumen yang akan dilegalisir',
      'Dokumen asli untuk ditunjukkan',
      'Fotokopi KTP-el pemohon',
    ],
    alur: [
      'Warga datang ke loket dengan membawa dokumen asli dan fotokopi',
      'Petugas memeriksa keaslian dokumen',
      'Pemohon mengisi formulir permohonan legalisir',
      'Petugas membubuhkan tanda tangan dan stempel',
      'Dokumen yang telah dilegalisir diserahkan',
    ],
    biaya: 'Gratis',
    jamPelayanan: 'Senin - Jumat, 08.00 - 15.00 WIB',
  },
];

export function getAllLayanan(): Layanan[] {
  return layananList;
}

export function getLayananBySlug(slug: string): Layanan | undefined {
  return layananList.find((l) => l.slug === slug);
}

export function getLayananUnggulan(): Layanan[] {
  return layananList.filter((l) => l.unggulan);
}
