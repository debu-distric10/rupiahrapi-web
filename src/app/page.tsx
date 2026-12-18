import Link from "next/link";
import { Logo } from "@/components/Logo";
import { situs } from "@/lib/situs";
import styles from "./beranda.module.css";

const fitur = [
  {
    ikon: "🧾",
    judul: "Slip gaji",
    isi: "Foto slip gaji, angka langsung terisi — dibaca di HP. Gaji pokok, tunjangan, PPh 21, dan BPJS tercatat rapi tiap bulan.",
  },
  {
    ikon: "🧮",
    judul: "Kalkulator gaji 2026",
    isi: "Perkiraan gaji bersih (PPh 21 TER + BPJS), THR, zakat penghasilan, dan upah lembur sesuai aturan 2026.",
  },
  {
    ikon: "🕌",
    judul: "Pengingat THR & zakat",
    isi: "Diingatkan menjelang Lebaran: batas THR H-7 dan zakat fitrah. Zakat yang sudah dibayar bisa langsung dicatat.",
  },
  {
    ikon: "🎯",
    judul: "Target & anggaran",
    isi: "Dana darurat, mudik, DP rumah — lengkap dengan saran berapa yang perlu disisihkan per bulan.",
  },
  {
    ikon: "📅",
    judul: "Tagihan, cicilan & arisan",
    isi: "Listrik, internet, cicilan, arisan — diingatkan sehari sebelum dan pada hari jatuh tempo.",
  },
  {
    ikon: "📁",
    judul: "Dokumen penting",
    isi: "Foto KTP, KK, NPWP, SIM, STNK, BPJS — terenkripsi, dengan pengingat sebelum masa berlaku habis.",
  },
];

const masalahRingkas = [
  {
    judul: "Gaji habis sebelum akhir bulan",
    isi: "Sisa aman harian sampai tanggal gajian berikutnya dan garis posisi aman di anggaran membantu melihat laju belanja sejak pertengahan bulan.",
  },
  {
    judul: "Lupa tagihan, cicilan, atau arisan",
    isi: "Pengingat jatuh tempo H-1 dan hari H, dilengkapi strip 30 hari ke depan untuk melihat proyeksi saldo setelah tagihan.",
  },
  {
    judul: "Potongan slip gaji, THR, & lembur membingungkan",
    isi: "Simpan rincian slip gaji (termasuk baca foto lokal) dan hitung perkiraan PPh 21 TER, BPJS, THR, serta lembur dengan aturan 2026.",
  },
  {
    judul: "Malas mencatat & takut data keuangan bocor",
    isi: "Catat cepat sekali ketuk atau tulis beberapa baris sekaligus; semua data disimpan terenkripsi lokal di HP tanpa akun dan tanpa server.",
  },
];

export default function BerandaPage() {
  return (
    <>
      <section className={`wrap ${styles.hero}`}>
        <Logo size={96} />
        <h1>{situs.slogan}</h1>
        <p className={styles.lead}>
          Pencatat keuangan pribadi untuk karyawan di Indonesia. Gratis, tanpa
          iklan, tanpa akun — dan bukan aplikasi pinjaman.
        </p>
        <div className={styles.actions}>
          <a
            className="btn btn-accent"
            href={situs.playStore}
            rel="noopener"
          >
            Unduh di Google Play
          </a>
        </div>
      </section>

      <section className="wrap">
        <h2 className={styles.sectionTitle}>Apa saja yang bisa dicatat?</h2>
        <div className={styles.grid}>
          {fitur.map((f) => (
            <article key={f.judul} className="card">
              <div className={styles.icon} aria-hidden="true">
                {f.ikon}
              </div>
              <h3>{f.judul}</h3>
              <p className="muted">{f.isi}</p>
            </article>
          ))}
        </div>
        <p style={{ textAlign: "center", marginTop: 24 }}>
          <Link href="/perjalanan">
            Lihat perjalanan RupiahRapi & apa yang baru →
          </Link>
        </p>
      </section>

      <section className="wrap">
        <h2 className={styles.sectionTitle}>
          Masalah sehari-hari yang dibantu RupiahRapi
        </h2>
        <div className={styles.grid}>
          {masalahRingkas.map((m) => (
            <article key={m.judul} className="card">
              <h3>{m.judul}</h3>
              <p className="muted">{m.isi}</p>
            </article>
          ))}
        </div>
        <div className={styles.guideLinks}>
          <Link href="/masalah" className={styles.linkBtn}>
            Lihat semua 10 masalah & batasan jujurnya →
          </Link>
          <Link href="/panduan" className={styles.linkBtn}>
            Buka panduan pengguna lengkap (20 bab) →
          </Link>
        </div>
      </section>

      <section className="wrap">
        <div className={styles.privacy}>
          <h2>🔒 Datamu hanya di HP-mu</h2>
          <ul>
            <li>Semua data disimpan terenkripsi di HP, bukan di server.</li>
            <li>
              Aplikasi tidak meminta izin internet — tidak ada yang bisa
              dikirim keluar.
            </li>
            <li>Tanpa akun, tanpa iklan, tanpa pelacakan.</li>
            <li>Backup ke file berpassword, bisa dipulihkan di HP baru.</li>
          </ul>
          <Link href="/privasi">Baca kebijakan privasi →</Link>
        </div>
      </section>
    </>
  );
}
