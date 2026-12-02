import type { Profil } from '@/lib/types';

// DATA PROFIL KECAMATAN JATISARI
// Data di bawah adalah placeholder. Ganti dengan data resmi dari pihak kecamatan.

export const profil: Profil = {
  sejarah:
    'Kecamatan Jatisari merupakan salah satu kecamatan di wilayah [Nama Kabupaten/Kota] yang dibentuk berdasarkan [Peraturan Daerah/Perda] Nomor [X] Tahun [Y]. Sejak berdiri, kecamatan ini terus berkembang menjadi pusat pelayanan publik bagi masyarakat di wilayahnya.',
  wilayah: {
    luas: '[XXX] km²',
    jumlahDesa: 0,
    penduduk: '[XXX.XXX] jiwa',
    batasWilayah: {
      utara: '[Nama Desa/Kecamatan]',
      selatan: '[Nama Desa/Kecamatan]',
      timur: '[Nama Desa/Kecamatan]',
      barat: '[Nama Desa/Kecamatan]',
    },
  },
  visi: 'Terwujudnya Kecamatan Jatisari yang Maju, Mandiri, dan Sejahtera',
  misi: [
    'Meningkatkan kualitas pelayanan publik yang transparan, akuntabel, dan profesional.',
    'Mendorong pertumbuhan ekonomi lokal berbasis potensi daerah.',
    'Meningkatkan kualitas infrastruktur dan lingkungan hidup.',
    'Memperkuat partisipasi masyarakat dalam pembangunan.',
    'Meningkatkan kualitas sumber daya manusia yang berdaya saing.',
  ],
  sambutanCamat: {
    nama: '[Nama Camat]',
    foto: '/images/camat.jpg',
    teks: 'Assalamu\'alaikum Warahmatullahi Wabarakatuh.\n\nPuji syukur kita panjatkan ke hadirat Tuhan Yang Maha Esa atas limpahan rahmat dan karunia-Nya. Selamat datang di website resmi Kecamatan Jatisari.\n\nWebsite ini hadir sebagai wujud komitmen kami dalam menyediakan informasi publik yang mudah diakses oleh seluruh lapisan masyarakat. Melalui platform ini, kami berharap warga dapat memperoleh informasi terkini mengenai layanan, program, dan kegiatan di wilayah Kecamatan Jatisari.\n\nKami juga membuka ruang bagi seluruh pihak untuk turut serta dalam membangun kecamatan ini menjadi lebih baik.\n\nWassalamu\'alaikum Warahmatullahi Wabarakatuh.',
  },
  strukturOrganisasi: [
    { jabatan: 'Camat', nama: '[Nama Camat]', foto: '/images/camat.jpg' },
    { jabatan: 'Sekretaris Camat', nama: '[Nama Sekcam]', foto: '/images/sekcam.jpg' },
    { jabatan: 'Kasi Pemerintahan', nama: '[Nama Kasi]', foto: '/images/kasi-pem.jpg' },
    { jabatan: 'Kasi Kesejahteraan Sosial', nama: '[Nama Kasi]', foto: '/images/kasi-kesra.jpg' },
    { jabatan: 'Kasi Pelayanan Umum', nama: '[Nama Kasi]', foto: '/images/kasi-yanum.jpg' },
  ],
};
