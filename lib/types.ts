// Tipe data untuk konten website Kecamatan Jatisari

export type Layanan = {
  slug: string;
  nama: string;
  ringkasan: string;
  unggulan?: boolean;
  persyaratan: string[];
  alur?: string[];
  biaya?: string;
  jamPelayanan?: string;
  dasarHukum?: string[];
};

export type Desa = {
  slug: string;
  nama: string;
  jenis: 'desa' | 'kelurahan';
  alamat: string;
  kepala?: string;
  telepon?: string;
  email?: string;
  website?: string;
  ringkasan?: string;
};

export type Faq = {
  pertanyaan: string;
  jawaban: string;
  kategori?: string;
};

export type Profil = {
  sejarah: string;
  wilayah: {
    luas: string;
    jumlahDesa: number;
    penduduk: string;
    batasWilayah: {
      utara: string;
      selatan: string;
      timur: string;
      barat: string;
    };
  };
  visi: string;
  misi: string[];
  sambutanCamat: {
    nama: string;
    foto?: string;
    teks: string;
  };
  strukturOrganisasi?: {
    jabatan: string;
    nama: string;
    foto?: string;
  }[];
};

export type MenuItem = {
  label: string;
  href: string;
  children?: MenuItem[];
};

export type SiteConfig = {
  nama: string;
  tagline: string;
  kontak: {
    alamat: string;
    telepon: string;
    whatsapp?: string;
    email: string;
    jamKerja: string;
  };
  sosialMedia: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
  };
  menu: MenuItem[];
  koordinat?: {
    lat: number;
    lng: number;
  };
};

export type BeritaFrontmatter = {
  judul: string;
  tanggal: string; // format YYYY-MM-DD
  ringkasan: string;
  gambar?: string;
  kategori?: string;
};

export type Berita = BeritaFrontmatter & {
  slug: string;
  konten: string; // isi Markdown
};
