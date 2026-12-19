---
judul: Dokumentasi Pengguna RupiahRapi
ringkasan: Daftar isi panduan pemakaian RupiahRapi dari instalasi sampai semua fitur, siap dipakai untuk website.
urutan: -1
---

# Dokumentasi Pengguna RupiahRapi

Folder ini berisi bahan dokumentasi resmi untuk pengguna **RupiahRapi** — aplikasi pencatat keuangan pribadi berbasis Android yang bekerja 100% di HP, terenkripsi, tanpa akun, dan tanpa iklan.

## Cara memakai bahan ini untuk website

1. Setiap bab berbentuk satu berkas Markdown (`.md`) dengan *front matter* YAML di paling atas (`judul`, `ringkasan`, `urutan`).
2. Semua tangkapan layar disimpan di folder [`gambar/`](gambar/) dengan lebar seragam `540 px`, bilah status HP sudah dipangkas, bebas data pribadi, dan ukuran tiap berkas di bawah `250 KB`.
   - **Catatan gambar:** sebagian besar tangkapan layar memakai data fiktif di **Mode Latihan** — pita merah muda bertuliskan **"MODE LATIHAN"** di bagian atas gambar adalah penanda mode data contoh dan tidak muncul saat kamu memakai catatan aslimu.
3. Tautan antar bab memakai jalur relatif (mis. `[Beranda](02-beranda.md)`) dan tautan gambar memakai `gambar/<nama-berkas>.png`, sehingga mudah disalin langsung ke generator situs statis (Next.js/MDX, Astro, Docusaurus, dll.).
4. **Bab 0** ([`00-masalah-yang-diselesaikan.md`](00-masalah-yang-diselesaikan.md)) disiapkan khusus untuk bahan halaman utama website.

## Daftar isi

| Urutan | Berkas | Ringkasan |
|---:|---|---|
| 0 | [Masalah yang diselesaikan RupiahRapi](00-masalah-yang-diselesaikan.md) | 10 masalah nyata keuangan harian orang Indonesia, cara RupiahRapi membantu, batasan jujur, serta kecocokan pengguna. |
| 1 | [Memulai](01-memulai.md) | Instal dari Google Play, obrolan masuk pertama 3 langkah, panduan 6 langkah di Beranda, dan Mode Latihan. |
| 2 | [Beranda](02-beranda.md) | Kartu Total Saldo, sembunyikan saldo, Sisa Aman sampai gajian, tombol cepat, dan ganti gaya kartu. |
| 3 | [Mencatat Transaksi](03-mencatat-transaksi.md) | Keluar/Masuk, terbilang, `000`, kalkulator mini, Ulangi terbaru, `+ Lagi`, Tulis bebas banyak baris, Transfer, Kirim Uang, dan Transaksi. |
| 4 | [Dompet & Rekening](04-dompet-dan-rekening.md) | Jenis akun, fokus kartu terangkat, gaya kartu (warna, pemandangan Nusantara, foto sendiri), dan rekening valas. |
| 5 | [Anggaran](05-anggaran.md) | Batas total dan per kategori, garis posisi aman hari ini, serta preset pembagi gaji 50/30/20. |
| 6 | [Target & Dana Darurat](06-target-dan-dana-darurat.md) | Membuat target tabungan, kartu bergaya, setor/ambil dengan alasan, serta menyambungkan Dana Darurat. |
| 7 | [Tagihan, Langganan & Perawatan Rutin](07-tagihan-langganan-perawatan.md) | Tagihan bulanan/berkala, tandai jarang dipakai, 6 preset perawatan rumah & kendaraan + sisihan bulanan, dan pengingat jatuh tempo. |
| 8 | [Utang, Cicilan, Piutang & Arisan](08-utang-cicilan-piutang-arisan.md) | Mencatat 4 jenis kewajiban/piutang, pembayaran bertahap, serta memantau sisa dan tanggal jatuh tempo. |
| 9 | [Aset, Investasi & Kekayaan Bersih](09-aset-investasi-kekayaan-bersih.md) | Mencatat nilai aset manual, menghitung Kekayaan Bersih, dan sakelar opsional Hitung piutang. |
| 10 | [Kalender Keuangan](10-kalender.md) | Jadwal gajian/tagihan/cicilan/target/dokumen, Peta keluar, Arus bersih, dan strip 30 hari ke depan. |
| 11 | [Statistik](11-statistik.md) | 5 rentang waktu, 6 sub-tab grafik arus uang, serta sorotan lokal hari paling boros dan saldo tertinggi/terendah. |
| 12 | [Kalkulator](12-kalkulator.md) | 10 alat hitung lokal: Gaji Bersih (PPh 21 & BPJS), THR, Lembur, Zakat, Tabungan, Uang Bocor, Apakah Worth It?, Dana Darurat, Kurs, dan Panduan Istilah. |
| 13 | [Slip Gaji](13-slip-gaji.md) | Menyimpan rincian gaji, lembur, THR, dan potongan; foto/OCR slip; serta sambungan otomatis ke Beranda dan Kalender. |
| 14 | [Dokumen Penting](14-dokumen-penting.md) | Brankas foto KTP, KK, NPWP, SIM, STNK, dan paspor terenkripsi di HP, pengingat masa berlaku, PIN Dokumen, dan anti-intip. |
| 15 | [Rumah Keuangan](15-rumah-keuangan.md) | Rapor kesiapan 5 bagian lokal yang terbuka penuh tanpa skor menghakimi. |
| 16 | [Ekspor Excel & PDF](16-ekspor-excel-pdf.md) | Membuat berkas Excel (`.xlsx`) 8 sheet bergrafik dan laporan PDF A4 langsung di HP tanpa internet. |
| 17 | [Cadangan, Keamanan & Privasi](17-cadangan-keamanan-privasi.md) | Backup terenkripsi `.rupiahrapi` berpassword, pulihkan saat ganti HP, kunci aplikasi, anti-intip, dan prinsip 100% lokal. |
| 18 | [Tampilan & Kenyamanan](18-tampilan-dan-kenyamanan.md) | Mode Terang/Gelap/Ikuti HP, 5 gaya kartu Beranda, sapaan & tanggal gajian, dukungan huruf besar dan kurangi animasi. |
| 19 | [Pengaturan & Panduan](19-pengaturan-dan-panduan.md) | Peta menu Pengaturan, memutar ulang Panduan lengkap 13 langkah, Data lokal, dan status fitur yang belum tersedia. |
| 20 | [Tanya-Jawab & Batasan Jujur](20-tanya-jawab-dan-batasan.md) | Pertanyaan yang sering muncul serta daftar keterbatasan RupiahRapi secara terbuka. |

---

## Catatan kejujuran & daftar tidak terverifikasi di HP

Dokumentasi ini ditulis berdasarkan kode aplikasi RupiahRapi terkini (`main`, basis versi 1.2.0+7 beserta pembaruan lokal terbaru) dan diverifikasi langsung pada HP Android TECNO menggunakan paket Demo (`com.rupiahrapi.app.demo`) dalam **Mode Latihan** (data contoh fiktif).

### Bagian yang tidak difoto karena membutuhkan izin sistem atau pengaturan HP
1. **Kamera / pemilih foto galeri** (foto kartu rekening sendiri, foto kartu target, foto & OCR slip gaji, foto Dokumen Penting): membutuhkan izin kamera/galeri sistem Android sehingga dijelaskan lewat teks.
2. **Dialog biometrik / kunci layar Android & PIN Dokumen**: dilindungi sistem keamanan Android (`FLAG_SECURE`/dialog sistem) sehingga tidak bisa direkam tangkapan layarnya; dijelaskan lewat teks.
3. **Notifikasi sistem pengingat jam 09.00 & izin notifikasi Android**: bergantung pada izin notifikasi Android dan jadwal waktu; dijelaskan lewat teks.
4. **Layar huruf besar sistem (`font_scale 1,3×` / `1,5×`)**: pengaturan huruf HP sengaja tidak diubah saat pengambilan gambar. Dukungan huruf besar diverifikasi lewat tes widget otomatis aplikasi (`320 dp` huruf `1,3×` terang & gelap), dan dijelaskan di [Bab 18](18-tampilan-dan-kenyamanan.md).

### Bagian yang ditulis dari membaca kode (belum dijalankan langkah demi langkah di HP saat sesi ini)
1. **Layar sambutan & obrolan masuk pertama 3 langkah** (`StartChatPage`): hanya tampil saat aplikasi baru dipasang tanpa data. Tidak difoto ulang di sesi ini agar data paket Demo tidak dihapus; alurnya diverifikasi dari kode `lib/features/welcome/start_chat_page.dart` dan tes widget `test/widget/start_chat_test.dart`.
2. **OCR foto slip gaji Latin**: pembacaan teks otomatis dari foto slip gaji belum diuji menggunakan foto slip gaji kertas asli dari berbagai perusahaan; selalu periksa ulang angka sebelum menyimpan.
3. **Proses membuat & memulihkan file `.rupiahrapi` hingga dialog penyimpanan file Android**, serta **pembukaan file hasil ekspor `.xlsx` dan `.pdf` di aplikasi eksternal**: layar halaman Ekspor dan Backup diverifikasi langsung di HP, sedangkan alur simpan/buka pemilih file Android serta enkripsi/dekripsi diverifikasi dari kode dan tes otomatis (`backup_service_test.dart`, `legacy_fixture_test.dart`).
4. **Kalkulator THR, Lembur, Zakat, Simulasi Tabungan, Kurs Valas, dan Panduan Istilah**: halaman hub Kalkulator serta 4 kalkulator (*Gaji Bersih*, *Uang Bocor*, *Apakah Worth It?*, *Dana Darurat*) difoto langsung di HP; 6 kalkulator lainnya dijelaskan dari kode dan tes masing-masing.
5. **Pengingat jatuh tempo di notifikasi Android nyata**: tombol sakelar di Pengaturan terlihat langsung; penjadwalan jam 09.00 (tagihan, dokumen, THR, zakat fitrah) ditulis dari kode `reminder_plan.dart`.
