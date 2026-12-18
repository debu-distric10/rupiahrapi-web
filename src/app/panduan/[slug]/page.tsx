import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownArtikel } from "@/components/MarkdownArtikel";
import { bacaBab, semuaBab } from "@/lib/panduan";
import styles from "../panduan.module.css";

interface PageParams {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return semuaBab().map((bab) => ({ slug: bab.slug }));
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const bab = bacaBab(slug);
  if (!bab) {
    return { title: "Bab tidak ditemukan" };
  }
  return {
    title: `${bab.judul} — Panduan`,
    description: bab.ringkasan,
  };
}

export default async function PanduanBabPage({ params }: PageParams) {
  const { slug } = await params;
  const bab = bacaBab(slug);
  if (!bab) notFound();

  const totalBab = semuaBab().length;

  return (
    <div className="wrap page prose">
      <div className={styles.header}>
        <div className={styles.badgeRow}>
          <Link className="crumb" href="/panduan">
            ← Semua bab panduan
          </Link>
          <span className={styles.badge}>
            Bab {bab.urutan} dari {totalBab}
          </span>
        </div>
        <h1>{bab.judul}</h1>
        {bab.ringkasan && <p className={styles.lead}>{bab.ringkasan}</p>}
      </div>

      <article className="card">
        <MarkdownArtikel
          markdown={bab.isi}
          lewatiH1Pertama
          lewatiNavBawah
        />
      </article>

      <nav aria-label="Navigasi antar bab" className={styles.pager}>
        {bab.sebelumnya ? (
          <Link
            href={`/panduan/${bab.sebelumnya.slug}`}
            className={styles.pagerCard}
          >
            <span className={styles.pagerLabel}>← Bab sebelumnya</span>
            <span className={styles.pagerTitle}>
              {bab.sebelumnya.urutan}. {bab.sebelumnya.judul}
            </span>
          </Link>
        ) : (
          <Link href="/masalah" className={styles.pagerCard}>
            <span className={styles.pagerLabel}>← Bacaan awal</span>
            <span className={styles.pagerTitle}>
              Masalah yang Diselesaikan RupiahRapi
            </span>
          </Link>
        )}

        {bab.berikutnya ? (
          <Link
            href={`/panduan/${bab.berikutnya.slug}`}
            className={`${styles.pagerCard} ${styles.pagerNext}`}
          >
            <span className={styles.pagerLabel}>Bab berikutnya →</span>
            <span className={styles.pagerTitle}>
              {bab.berikutnya.urutan}. {bab.berikutnya.judul}
            </span>
          </Link>
        ) : (
          <Link
            href="/panduan"
            className={`${styles.pagerCard} ${styles.pagerNext}`}
          >
            <span className={styles.pagerLabel}>Selesai →</span>
            <span className={styles.pagerTitle}>Kembali ke daftar panduan</span>
          </Link>
        )}
      </nav>

      <p className={styles.backAll}>
        <Link href="/panduan">Lihat seluruh {totalBab} bab panduan</Link>
      </p>
    </div>
  );
}
