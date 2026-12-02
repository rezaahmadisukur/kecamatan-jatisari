// Fungsi-fungsi helper untuk website Kecamatan Jatisari

/**
 * Menggabungkan class CSS dengan filter nilai falsy
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Format tanggal dari string YYYY-MM-DD ke format Indonesia
 * Contoh: "2026-12-02" -> "2 Desember 2026"
 */
export function formatTanggal(tanggal: string): string {
  const bulan = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];

  const [tahun, bulanIndex, hari] = tanggal.split('-').map(Number);
  return `${hari} ${bulan[bulanIndex - 1]} ${tahun}`;
}

/**
 * Format tanggal relatif (misal: "2 hari yang lalu")
 */
export function formatTanggalRelatif(tanggal: string): string {
  const date = new Date(tanggal);
  const now = new Date();
  const diffTime = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Hari ini';
  if (diffDays === 1) return 'Kemarin';
  if (diffDays < 7) return `${diffDays} hari yang lalu`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu yang lalu`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} bulan yang lalu`;
  return `${Math.floor(diffDays / 365)} tahun yang lalu`;
}

/**
 * Memotong teks ke panjang tertentu dengan ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

/**
 * Membuat slug dari string
 */
export function createSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
