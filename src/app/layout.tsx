import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { situs } from "@/lib/situs";
import "./globals.css";

// Huruf disimpan di situs sendiri (bukan Google Fonts): pengunjung tidak
// dihubungkan ke server lain.
const jakarta = localFont({
  src: [
    { path: "../fonts/PlusJakartaSans-Regular.ttf", weight: "400" },
    { path: "../fonts/PlusJakartaSans-SemiBold.ttf", weight: "600" },
    { path: "../fonts/PlusJakartaSans-ExtraBold.ttf", weight: "800" },
  ],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(situs.url),
  title: {
    default: `${situs.nama}: Aplikasi Catat Keuangan & Pengeluaran Gratis`,
    template: `%s · ${situs.nama}`,
  },
  description:
    "Aplikasi catat keuangan pribadi gratis untuk karyawan di Indonesia: " +
    "catat pengeluaran, anggaran, slip gaji, PPh 21 & BPJS, THR, zakat, " +
    "tabungan, dan tagihan. Tanpa iklan, data terenkripsi hanya di HP.",
  keywords: [
    "aplikasi catat keuangan",
    "pencatat pengeluaran",
    "aplikasi keuangan pribadi",
    "catatan keuangan harian",
    "budget planner",
    "kalkulator gaji bersih",
    "kalkulator PPh 21",
    "kalkulator THR",
    "pengingat tagihan",
  ],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: situs.nama,
    url: situs.url,
    title: `${situs.nama}: Aplikasi Catat Keuangan & Pengeluaran Gratis`,
    description:
      "Catat pengeluaran, atur anggaran, hitung gaji bersih, THR, dan zakat. " +
      "Gratis, tanpa iklan, tanpa akun.",
  },
  twitter: { card: "summary" },
};

const dataTerstruktur = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: situs.nama,
  url: situs.url,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Android 7.0+",
  inLanguage: "id",
  description:
    "Aplikasi catat keuangan pribadi gratis untuk karyawan di Indonesia.",
  downloadUrl: situs.playStore,
  offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dataTerstruktur) }}
        />
        <header className="top">
          <div className="wrap top-inner">
            <Link className="brand" href="/">
              <Logo />
              <span>{situs.nama}</span>
            </Link>
            <nav aria-label="Menu utama" className="nav">
              <Link href="/panduan">Panduan</Link>
              <Link href="/unduh">Unduh</Link>
              <Link href="/perjalanan">Perjalanan</Link>
              <Link href="/privasi">Privasi</Link>
              <Link href="/dukung">Dukung</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="foot">
          <div className="wrap foot-inner">
            <span>© 2026 {situs.nama}</span>
            <Link href="/panduan">Panduan</Link>
            <Link href="/masalah">Masalah</Link>
            <Link href="/perjalanan">Perjalanan</Link>
            <Link href="/privasi">Kebijakan Privasi</Link>
            <a href={`mailto:${situs.email}`}>{situs.email}</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
