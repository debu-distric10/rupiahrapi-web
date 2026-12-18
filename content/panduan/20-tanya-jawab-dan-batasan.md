---
judul: Tanya-Jawab & Batasan Jujur
ringkasan: Jawaban singkat atas pertanyaan umum seputar RupiahRapi beserta daftar jujur hal-hal yang memang belum atau tidak ada di aplikasi.
urutan: 20
---

# 20. Tanya-Jawab & Batasan Jujur

Bagian ini menjawab pertanyaan yang paling sering muncul dari pengguna baru, sekaligus menuliskan secara terbuka apa saja yang **tidak** dilakukan RupiahRapi agar ekspektasimu sejak awal selalu jelas.

---

## Tanya-Jawab Singkat

### 1. Apakah RupiahRapi butuh akun, email, atau internet?
**Tidak.** Semua fitur — mencatat, statistik, kalender, 10 kalkulator, rumah keuangan, OCR slip gaji, ekspor Excel/PDF, hingga backup — berjalan **100% lokal di HP tanpa internet** dan tanpa mendaftar akun. Pada build rilis Android, izin internet dibuang dan tidak ada paket iklan maupun analitik/pelacak di dalam aplikasi. (Kode persiapan sinkronisasi cloud opsional memang ada di proyek, tetapi tidak diaktifkan pada versi rilis ini.)

### 2. Apakah RupiahRapi punya iklan atau menawarkan pinjaman?
**Tidak.** RupiahRapi bebas iklan, bebas pelacak, dan **bukan aplikasi pinjaman**. Fitur *Utang, Cicilan, Piutang & Arisan* murni buku catatan milikmu sendiri.

### 3. Bagaimana cara pindah ke HP baru supaya data tidak hilang?
1. Di HP lama, buka **Pengaturan → Backup & pulihkan → Buat backup**, buat password, lalu simpan file `.rupiahrapi` ke luar HP (mis. Google Drive pribadi atau komputer).
2. Di HP baru, pasang RupiahRapi lalu pilih **Pulihkan dari backup** dan masukkan password yang sama.
Lihat langkah lengkapnya di [Bab 17](17-cadangan-keamanan-privasi.md).

### 4. Apakah file Excel atau PDF hasil Ekspor bisa diimpor lagi ke aplikasi?
**Tidak.** File Excel (`.xlsx`) dan PDF A4 hanya untuk dibaca, diolah di laptop, atau dicetak. Untuk memulihkan data ke aplikasi, selalu gunakan file **Backup `.rupiahrapi`**.

### 5. Apa bedanya Transfer dengan Pengeluaran?
**Transfer** memindahkan uang antar rekening milikmu sendiri (misalnya tarik tunai ATM atau isi saldo GoPay), sehingga **tidak mengurangi kekayaan** dan tidak masuk grafik pengeluaran maupun anggaran. Jika ada biaya admin transfer, hanya biaya adminnya saja yang dicatat sebagai pengeluaran.

### 6. Kenapa angka "Sisa aman menuju gajian" berbeda dari "Total Saldo"?
Karena **Sisa aman menuju gajian** hanya memakai saldo rekening harian Rupiah (Tunai, Bank, E-money) lalu menguranginya dengan tagihan bulan ini yang belum dibayar. Rekening berjenis **Tabungan**, **Investasi**, dan **Valas** sengaja dipisahkan agar tidak terasa seperti uang harian.

### 7. Kalau lupa password file Backup `.rupiahrapi`, apakah bisa di-reset?
**Tidak bisa.** Karena tidak ada server dan tidak ada akun, tidak ada tombol lupa password. Simpan password backup di tempat aman yang bisa kamu ingat.

### 8. Apakah fitur "Tulis bebas" memakai AI atau mengirim teks ke server?
**Tidak.** Mode [Tulis bebas](03-mencatat-transaksi.md) memakai aturan kata kunci lokal di dalam HP-mu, tetap jalan dalam mode pesawat, dan selalu menampilkan pratinjau wajib sebelum disimpan.

### 9. Apakah hasil kalkulator PPh 21, BPJS, Lembur, dan THR pasti 100% sama dengan slip perusahaan?
Hasil kalkulator adalah **estimasi** berdasarkan aturan 2026 yang dicek secara berkala. Kebijakan tiap perusahaan (tunjangan pajak, komponen tetap/tidak tetap, iuran koperasi) bisa sedikit berbeda, jadi selalu cocokkan dengan HRD atau slip resmimu.

### 10. Kenapa foto KTP/dokumen saya tidak muncul di galeri HP?
Memang sengaja demikian. Foto [Dokumen Penting](14-dokumen-penting.md), foto slip gaji, dan foto kartu disimpan terenkripsi di ruang khusus aplikasi agar tidak tercampur dan tidak mudah terlihat di galeri umum HP.

---

## Daftar Batasan Jujur RupiahRapi

Hal-hal berikut **tidak ada** (atau **belum tersedia**) di RupiahRapi versi saat ini:

1. **Tanpa sinkronisasi antar HP & tanpa akun cloud:** data hanya hidup di satu HP ini. Tidak cocok jika kamu butuh pencatatan bersama pasangan secara real-time di dua HP berbeda.
2. **Tanpa tarik mutasi bank/e-wallet otomatis & tanpa baca SMS/notifikasi:** semua transaksi dicatat sendiri oleh pengguna (dibantu chip *Ulangi terbaru*, `+ Lagi`, dan *Tulis bebas* lokal).
3. **Tanpa modul Kartu Kredit & PayLater khusus:** tidak ada manajemen limit kartu kredit, tanggal cetak tagihan (*billing cycle*), atau simulasi bunga bergulir.
4. **Tanpa fitur AI dan tanpa server:** tidak ada chat AI, pencatatan suara AI, atau pemindaian struk belanja otomatis.
5. **Laporan, anggaran, tagihan, utang, target, dan slip gaji berfokus pada Rupiah:** 13 mata uang asing (valas) didukung untuk rekening, aset, transfer antar-mata uang, dan kalkulator kurs manual, tetapi grafik Statistik, Anggaran, dan Sisa Aman menghitung Rupiah saja.
6. **Kurs valas dan harga aset diperbarui manual:** tidak ada penarikan kurs atau harga pasar saham/emas otomatis dari internet.
7. **OCR foto slip gaji bersifat bantu lokal:** pembacaan angka dari foto slip huruf Latin belum diuji pada seluruh format slip perusahaan — wajib periksa ulang sebelum menyimpan.
8. **Pengingat lokal bergantung izin & penghemat baterai HP:** jika izin notifikasi ditolak atau penghemat baterai HP mematikan proses latar belakang, pengingat jam 09.00 bisa tertunda.
9. **Hanya tersedia untuk Android** (belum tersedia untuk iOS atau versi web).

---

**Kembali ke:** [Daftar Isi Dokumentasi Pengguna](README.md) · [Masalah yang Diselesaikan](00-masalah-yang-diselesaikan.md)
