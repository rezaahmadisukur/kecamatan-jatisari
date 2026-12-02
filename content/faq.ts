import type { Faq } from '@/lib/types';

// DAFTAR PERTANYAAN UMUM (FAQ) KECAMATAN JATISARI
// Data di bawah adalah placeholder. Ganti dengan data resmi dari pihak kecamatan.

export const faqList: Faq[] = [
  {
    pertanyaan: 'Apa saja syarat pembuatan KTP Elektronik?',
    jawaban:
      'Syarat pembuatan KTP-el antara lain: Surat Pengantar dari Desa/Kelurahan, Fotokopi Kartu Keluarga (KK), Fotokopi Akta Kelahiran atau Ijazah terakhir, Pas foto berwarna ukuran 3x4 sebanyak 2 lembar, dan mengisi formulir permohonan. Silakan kunjungi halaman detail layanan untuk informasi lebih lengkap.',
    kategori: 'Kependudukan',
  },
  {
    pertanyaan: 'Berapa lama proses pembuatan KTP-el?',
    jawaban:
      'Proses pembuatan KTP-el memakan waktu sekitar 14 hari kerja setelah berkas lengkap dan divalidasi oleh petugas. Anda akan dihubungi jika ada kekurangan berkas.',
    kategori: 'Kependudukan',
  },
  {
    pertanyaan: 'Apakah pembuatan KTP-el dikenakan biaya?',
    jawaban:
      'Tidak. Seluruh layanan administrasi kependudukan termasuk pembuatan KTP-el, KK, dan Akta Kelahiran tidak dipungut biaya (gratis) sesuai peraturan yang berlaku.',
    kategori: 'Kependudukan',
  },
  {
    pertanyaan: 'Bagaimana cara mengurus Surat Keterangan Domisili?',
    jawaban:
      'Untuk mengurus Surat Keterangan Domisili, Anda perlu meminta surat pengantar dari RT/RW terlebih dahulu, kemudian membawa ke Desa/Kelurahan untuk mendapat pengantar kecamatan. Setelah itu, datang ke loket Kecamatan Jatisari dengan membawa fotokopi KTP-el dan KK. Surat akan diterbitkan pada hari yang sama jika berkas lengkap.',
    kategori: 'Surat Keterangan',
  },
  {
    pertanyaan: 'Apa saja syarat pembuatan Surat Keterangan Usaha (SKU)?',
    jawaban:
      'Syarat pembuatan SKU meliputi: Surat Pengantar dari RT/RW, Surat Pengantar dari Desa/Kelurahan, Fotokopi KTP-el pemilik usaha, Fotokopi Kartu Keluarga (KK), dan foto tempat usaha (opsional). SKU biasanya diterbitkan pada hari yang sama jika berkas lengkap.',
    kategori: 'Surat Keterangan',
  },
  {
    pertanyaan: 'Apakah bisa mengurus legalisir dokumen di Kecamatan Jatisari?',
    jawaban:
      'Ya, kami melayani legalisir dokumen yang diterbitkan oleh Kecamatan atau Desa/Kelurahan. Silakan datang ke loket pelayanan dengan membawa dokumen asli dan fotokopinya, serta fotokopi KTP-el pemohon.',
    kategori: 'Surat Keterangan',
  },
  {
    pertanyaan: 'Jam berapa saja pelayanan di Kecamatan Jatisari?',
    jawaban:
      'Pelayanan di Kecamatan Jatisari dibuka pada hari Senin sampai Jumat, pukul 08.00 sampai 15.00 WIB. Kami tutup pada hari Sabtu, Minggu, dan hari libur nasional.',
    kategori: 'Informasi Umum',
  },
  {
    pertanyaan: 'Di mana alamat kantor Kecamatan Jatisari?',
    jawaban:
      'Kantor Kecamatan Jatisari beralamat di Jl. Raya Jatisari No. 1, Kabupaten [Nama Kabupaten], Provinsi [Nama Provinsi]. Anda juga dapat melihat lokasi kami di halaman Kontak.',
    kategori: 'Informasi Umum',
  },
  {
    pertanyaan: 'Bagaimana cara menghubungi Kecamatan Jatisari?',
    jawaban:
      'Anda dapat menghubungi kami melalui telepon di (0xxx) xxx-xxxx, WhatsApp di +62xxxxxxxxxx, atau email di kecamatan.jatisari@[domain].go.id. Informasi lengkap tersedia di halaman Kontak.',
    kategori: 'Informasi Umum',
  },
  {
    pertanyaan: 'Apakah layanan di Kecamatan Jatisari tersedia untuk warga luar kecamatan?',
    jawaban:
      'Layanan di Kecamatan Jatisari utamanya diperuntukkan bagi warga yang berdomisili di wilayah Kecamatan Jatisari. Untuk layanan tertentu yang melibatkan Domisili, Anda harus mengurusnya di kecamatan tempat Anda tinggal.',
    kategori: 'Informasi Umum',
  },
];

export function getAllFaq(): Faq[] {
  return faqList;
}

export function getFaqByKategori(): Record<string, Faq[]> {
  return faqList.reduce<Record<string, Faq[]>>((acc, faq) => {
    const kategori = faq.kategori || 'Lainnya';
    if (!acc[kategori]) acc[kategori] = [];
    acc[kategori].push(faq);
    return acc;
  }, {});
}
