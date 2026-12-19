import type { Metadata } from "next";
import Link from "next/link";
import { semuaBab, type BabPanduan } from "@/lib/panduan";
import styles from "./panduan.module.css";

export const metadata: Metadata = {
  title: "Panduan Pengguna",
  description:
    "Panduan lengkap RupiahRapi dari awal pemakaian sampai semua fitur: catat transaksi, dompet, anggaran, target, tagihan, slip gaji, kalkulator 2026, ekspor Excel/PDF, dan cadangan terenkripsi.",
};

interface KelompokBab {
  judul: string;
  dari: number;
  sampai: number;
}

const KELOMPOK: KelompokBab[] = [
  { judul: "Mulai & pemakaian harian", dari: 1, sampai: 5 },
  { judul: "Perencanaan, tagihan & pantauan", dari: 6, sampai: 11 },
  { judul: "Kalkulator, slip gaji, dokumen & ekspor", dari: 12, sampai: 16 },
  { judul: "Keamanan, tampilan & tanya-jawab", dari: 17, sampai: 20 },
];

function formatNomor(urutan: number): string {
  return String(urutan).padStart(2, "0");
}

function filterKelompok(daftar: BabPanduan[], k: KelompokBab): BabPanduan[] {
  return daftar.filter((b) => b.urutan >= k.dari && b.urutan <= k.sampai);
}

export default function PanduanIndexPage() {
  const daftarBab = semuaBab();

  return (
    <div className="wrap page">
      <div className={styles.header}>
        <h1>Panduan Pengguna RupiahRapi</h1>
        <p className={styles.lead}>
          Langkah demi langkah memakai RupiahRapi dari pertama kali membuka
          aplikasi sampai fitur anggaran, slip gaji, kalkulator 2026, ekspor
          laporan, dan cadangan data terenkripsi di HP.
        </p>
      </div>

      <Link href="/masalah" className={styles.featured}>
        <span className={styles.featuredTag}>Bacaan awal</span>
        <h2>10 Masalah Keuangan yang Diselesaikan RupiahRapi</h2>
        <p>
          Dari uang habis sebelum gajian, lupa tagihan dan arisan, potongan slip
          gaji yang tidak jelas, sampai cemas soal privasi data — lengkap dengan
          batasan jujur aplikasi ini.
        </p>
        <span className={styles.featuredCta}>Baca selengkapnya →</span>
      </Link>

      <div className={`note ${styles.demoNote}`}>
        <strong>Catatan tangkapan layar:</strong> sebagian gambar panduan
        menampilkan pita merah muda <strong>MODE LATIHAN</strong> di bagian
        atas. Itu adalah mode data contoh fiktif bawaan aplikasi supaya seluruh
        fitur bisa ditunjukkan tanpa memakai data pribadi siapa pun.
      </div>

      <div className="note">
        <strong>Catatan versi:</strong> panduan ini mengikuti versi terbaru.
        Bagian bertanda <strong>Tersedia di versi berikutnya</strong> belum ada
        di aplikasi Play Store versi 1.2.0.
      </div>

      {KELOMPOK.map((kelompok) => {
        const isi = filterKelompok(daftarBab, kelompok);
        if (isi.length === 0) return null;
        return (
          <section key={kelompok.judul} className={styles.group}>
            <h2 className={styles.groupTitle}>{kelompok.judul}</h2>
            <div className={styles.grid}>
              {isi.map((bab) => (
                <Link
                  key={bab.slug}
                  href={`/panduan/${bab.slug}`}
                  className={styles.chapterCard}
                >
                  <span className={styles.chapterNum}>
                    {formatNomor(bab.urutan)}
                  </span>
                  <h3>{bab.judul}</h3>
                  <p>{bab.ringkasan}</p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
