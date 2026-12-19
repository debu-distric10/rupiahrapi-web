---
judul: Cadangan, Keamanan & Privasi
ringkasan: Cara membuat dan memulihkan file backup terenkripsi .rupiahrapi, memahami kartu Kesiapan keamanan & cadangan, kunci aplikasi, anti-intip, dan prinsip 100% lokal.
urutan: 17
---

# 17. Cadangan, Keamanan & Privasi

RupiahRapi dibangun dengan prinsip **local-first**: tidak ada login, tidak ada server yang menyimpan data keuanganmu, tidak ada iklan, dan tidak ada pelacak. Build rilis Android secara eksplisit **membuang izin internet** dan mematikan cadangan cloud otomatis Android (`allowBackup="false"`), sehingga tidak ada panggilan jaringan yang berjalan dari aplikasi (kurs valas diisi manual dan OCR huruf Latin slip gaji diproses langsung di perangkat). Database di HP dienkripsi langsung di perangkatmu.

## Kapan bagian ini berguna

Minimal sebulan sekali untuk membuat cadangan aman, saat akan ganti HP atau menghapus aplikasi, serta saat ingin menyalakan lapisan keamanan tambahan di HP.

---

## 1. Membuat file Backup terenkripsi (`.rupiahrapi`)

1. Dari Beranda, buka **Pengaturan → Backup & pulihkan**.
2. Ketuk **Buat backup**.
3. Masukkan **password backup pilihanmu** (gunakan password yang kuat dan mudah kamu ingat atau simpan di pengelola password).
4. Pilih lokasi penyimpanan file `.rupiahrapi` — **sangat disarankan menyimpan salinannya di luar HP** (misalnya Google Drive pribadimu, flashdisk, atau komputer).
5. Seluruh data diikutsertakan dalam satu file terenkripsi: semua transaksi, akun, slip gaji, anggaran, tagihan, utang/arisan, target, aset, foto kartu rekening/target, foto slip gaji, hingga foto [Dokumen Penting](14-dokumen-penting.md).

![Halaman Backup dan pulihkan menampilkan tombol Buat backup dan Pulihkan dari file](gambar/17-cadangan-01-backup.png)

---

## 2. Memulihkan data saat ganti HP

1. Pasang RupiahRapi di HP baru.
2. Dari layar sambutan pilih **Pulihkan dari backup** (atau dari aplikasi yang sudah dibuka, masuk ke **Pengaturan → Backup & pulihkan → Pulihkan dari file**).
3. Pilih file `.rupiahrapi` milikmu lalu masukkan password yang dipakai saat membuatnya.
4. Tunggu proses selesai — semua catatan dan foto kembali utuh.

> **Perhatian:** Memulihkan dari file akan **MENGGANTI seluruh data** yang sedang ada di HP tujuan. Pengaturan khusus perangkat (seperti Kunci aplikasi dan Pengingat) tidak ikut backup sehingga perlu dinyalakan ulang di HP baru.

---

## 3. Kartu Kesiapan keamanan & cadangan + fitur keamanan

> **Tersedia di versi berikutnya** — kartu Kesiapan keamanan & cadangan.

Di [Pengaturan](19-pengaturan-dan-panduan.md), kartu **Kesiapan keamanan & cadangan** merangkum 3 kebiasaan penting sekaligus (`X dari 3 siap`):

1. **Kunci HP atau PIN Dokumen** sudah aktif.
2. **Pengingat rutin** aktif.
3. **Backup 30 hari terakhir** sudah dibuat (tercatat otomatis setelah kamu berhasil membuat backup).

Tepat di bawah kartu tersebut, pada kelompok **Keamanan & pengingat**, kamu bisa menyalakan:

- **Kunci aplikasi:** meminta sidik jari, wajah, atau PIN layar HP setiap membuka aplikasi (terkunci otomatis lagi setelah 1 menit ditinggalkan).
- **PIN Dokumen:** kunci 4 angka terpisah khusus untuk membuka [Dokumen Penting](14-dokumen-penting.md) (jika lupa, bisa dibuka memakai kunci layar HP).
- **Sembunyikan isi layar:** memblokir screenshot, rekam layar, dan pratinjau aplikasi di daftar *recent apps* Android.

![Kartu Kesiapan keamanan dan cadangan serta daftar sakelar keamanan di halaman Pengaturan](gambar/17-cadangan-02-kesiapan.png)

---

## 4. Menghapus semua data

Jika ingin memulai benar-benar dari nol atau hendak menjual HP:

1. Gulir ke paling bawah **Pengaturan**, lalu ketuk kartu merah **Hapus semua data**.
2. Ikuti langkah konfirmasi yang diminta. Tindakan ini **permanen** dan tidak bisa dibatalkan jika kamu belum membuat file backup.

---

## Tips

- **Buat rutinitas backup tiap habis gajian.** Cukup 1 menit menyimpan file `.rupiahrapi` ke Google Drive pribadi agar datamu aman kalau HP mendadak rusak atau hilang.
- **Jangan pernah lupa password backup.** Catat password di tempat aman yang terpisah dari file `.rupiahrapi`.

## Batasan jujur

- Karena tidak ada server dan tidak ada akun, **tidak ada fitur "Lupa password backup"**. File `.rupiahrapi` yang lupa password-nya tidak bisa dibuka oleh siapa pun, termasuk pembuat aplikasi.
- Kunci aplikasi dan PIN Dokumen dirancang untuk menahan orang sekitar yang meminjam HP-mu, bukan untuk melawan penyerang forensik berpengalaman.
- **Sinkronisasi cloud** antar HP **belum tersedia** di versi ini — pemindahan data antar HP dilakukan lewat file backup `.rupiahrapi`.

---

**Sebelumnya:** [16. Ekspor Excel & PDF](16-ekspor-excel-pdf.md) · **Berikutnya:** [18. Tampilan & Kenyamanan](18-tampilan-dan-kenyamanan.md)
