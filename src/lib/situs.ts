/** Data situs yang dipakai di banyak halaman. */
export const situs = {
  nama: "RupiahRapi",
  /** Alamat resmi situs (dipakai untuk sitemap, canonical, dan Open Graph). */
  url: "https://rupiahrapi.rapikita.com",
  slogan: "Gaji, tabungan, dan tagihan rapi di satu aplikasi",
  email: "rupiahrapi.app@gmail.com",
  /** Halaman resmi RupiahRapi di Google Play. */
  playStore:
    "https://play.google.com/store/apps/details?id=com.rupiahrapi.app",
  /** Halaman Trakteer (diisi setelah akun dibuat). */
  trakteer: null as string | null,
};

/** Awalan alamat untuk file di folder public/ (next/link menambah sendiri). */
export const basePath = process.env.BASE_PATH ?? "";

export function aset(path: string): string {
  return `${basePath}${path}`;
}
