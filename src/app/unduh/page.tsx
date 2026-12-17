import type { Metadata } from "next";
import Link from "next/link";
import { situs } from "@/lib/situs";

export const metadata: Metadata = {
  title: "Unduh",
  description:
    "Unduh RupiahRapi resmi di Google Play untuk Android. Gratis, tanpa iklan, tanpa akun, dan data terenkripsi hanya di HP.",
};

export default function UnduhPage() {
  return (
    <div className="wrap page prose">
      <h1>Unduh RupiahRapi</h1>
      <p>
        RupiahRapi sudah tersedia resmi di Google Play untuk HP Android. Gratis,
        tanpa iklan, tanpa akun — dan bukan aplikasi pinjaman.
      </p>

      <article>
        <h2 style={{ marginTop: 0 }}>Google Play (Android)</h2>
        <p className="meta">
          Versi 1.2.0 · Gratis · Tanpa iklan · Android 7.0 ke atas
        </p>
        <p className="muted">
          Pembaruan aplikasi berjalan otomatis lewat Google Play. Belum tersedia
          untuk iPhone.
        </p>
        <a
          className="btn btn-accent"
          href={situs.playStore}
          rel="noopener"
        >
          Unduh di Google Play
        </a>
      </article>

      <h2>Pindah dari versi beta (APK lama)</h2>
      <p>
        Kalau kamu sebelumnya memasang RupiahRapi dari file APK akses awal,
        Google Play tidak bisa langsung menimpanya. Ikuti langkah singkat ini
        supaya seluruh catatanmu tetap utuh:
      </p>
      <ol>
        <li>
          <strong>Cadangkan data</strong> di aplikasi lama lewat{" "}
          <strong>Pengaturan → Backup &amp; pulihkan → Buat backup</strong>.
        </li>
        <li>
          <strong>Simpan file backup di luar HP</strong> (misalnya salin ke
          komputer, flashdisk, atau Google Drive) agar aman saat aplikasi lama
          dihapus.
        </li>
        <li>
          <strong>Hapus (uninstall) aplikasi lama</strong> dari HP.
        </li>
        <li>
          <strong>Pasang RupiahRapi dari Google Play</strong> lewat tombol di
          atas.
        </li>
        <li>
          <strong>Pulihkan data</strong> lewat{" "}
          <strong>Pengaturan → Backup &amp; pulihkan → Pulihkan dari file</strong>{" "}
          (atau tombol <strong>Pulihkan backup</strong> di layar awal).
        </li>
      </ol>

      <p className="muted">
        Datamu tetap tersimpan terenkripsi di HP, tidak dikirim ke mana pun.
        Baca <Link href="/privasi">kebijakan privasi</Link>. Kalau butuh
        bantuan, kirim email ke{" "}
        <a href={`mailto:${situs.email}`}>{situs.email}</a>.
      </p>
    </div>
  );
}
