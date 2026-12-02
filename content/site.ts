import type { SiteConfig } from '@/lib/types';

// KONFIGURASI SITUS KECAMATAN JATISARI
// Data di bawah adalah placeholder. Ganti dengan data resmi dari pihak kecamatan.

export const siteConfig: SiteConfig = {
  nama: 'Kecamatan Jatisari',
  tagline: 'Melayani dengan Sepenuh Hati',
  kontak: {
    alamat: 'Jl. Raya Jatisari No. 1, Kabupaten [Nama Kabupaten], Provinsi [Nama Provinsi]',
    telepon: '(0xxx) xxx-xxxx',
    whatsapp: '+62xxxxxxxxxx',
    email: 'kecamatan.jatisari@[domain].go.id',
    jamKerja: 'Senin - Jumat, 08.00 - 16.00 WIB',
  },
  sosialMedia: {
    facebook: 'https://facebook.com/kecamatan.jatisari',
    instagram: 'https://instagram.com/kecamatan.jatisari',
    twitter: 'https://twitter.com/kec_jatisari',
    youtube: 'https://youtube.com/@kecamatanjatisari',
  },
  menu: [
    { label: 'Beranda', href: '/' },
    { label: 'Profil', href: '/profil' },
    { label: 'Layanan', href: '/layanan' },
    { label: 'Desa', href: '/desa' },
    { label: 'Berita', href: '/berita' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Kontak', href: '/kontak' },
  ],
  koordinat: {
    lat: -6.9175,
    lng: 107.6191,
  },
};
