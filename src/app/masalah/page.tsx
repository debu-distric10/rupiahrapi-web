import type { Metadata } from "next";
import Link from "next/link";
import { MarkdownArtikel } from "@/components/MarkdownArtikel";
import { bacaMasalah } from "@/lib/panduan";
import { situs } from "@/lib/situs";
import styles from "../panduan/panduan.module.css";

export const metadata: Metadata = {
  title: "Masalah yang Diselesaikan",
  description:
    "10 masalah nyata keuangan pribadi sehari-hari di Indonesia yang dibantu RupiahRapi — lengkap dengan fitur nyata dan batasan jujurnya.",
};

export default function MasalahPage() {
  const masalah = bacaMasalah();

  return (
    <div className="wrap page prose">
      <div className={styles.header}>
        <div className={styles.badgeRow}>
          <Link className="crumb" href="/panduan">
            ← Panduan Pengguna
          </Link>
          <span className={styles.badge}>Gambaran Umum</span>
        </div>
        <h1>{masalah.judul}</h1>
        {masalah.ringkasan && (
          <p className={styles.lead}>{masalah.ringkasan}</p>
        )}
      </div>

      <article className="card">
        <MarkdownArtikel
          markdown={masalah.isi}
          lewatiH1Pertama
          lewatiNavBawah
        />
      </article>

      <section className={styles.ctaBox}>
        <h2>Siap mencoba dengan aman?</h2>
        <p>
          Semua fitur bisa dicoba dulu memakai Mode Latihan bawaan tanpa
          mengubah data pribadi.
        </p>
        <div className={styles.ctaActions}>
          <a
            className="btn btn-accent"
            href={situs.playStore}
            rel="noopener"
          >
            Unduh di Google Play
          </a>
          <Link href="/panduan" className={styles.btnSecondary}>
            Buka Panduan Lengkap (20 bab)
          </Link>
        </div>
      </section>
    </div>
  );
}
