/**
 * Garis waktu halaman /perjalanan. Perbarui setiap rilis: pindahkan entri
 * "disiapkan" menjadi "rilis" (isi tanggalnya), lalu tambahkan yang baru.
 */
export type StatusPerjalanan = "rilis" | "disiapkan" | "rencana";

export type Tonggak = {
  status: StatusPerjalanan;
  /** Teks tanggal, atau `null` jika belum pasti. */
  tanggal: string | null;
  judul: string;
  ringkas: string;
  poin: { ikon: string; teks: string }[];
};

export const perjalanan: Tonggak[] = [
  {
    status: "rilis",
    tanggal: "25 Oktober 2026",
    judul: "RupiahRapi lahir · beta 1.0.0",
    ringkas:
      "Versi akses awal pertama untuk Android: pencatat keuangan khusus " +
      "karyawan di Indonesia, gratis, tanpa iklan, tanpa akun.",
    poin: [
      { ikon: "🧾", teks: "Slip gaji: foto slip, angka terisi otomatis (dibaca di HP)" },
      { ikon: "🧮", teks: "Kalkulator 2026: gaji bersih (PPh 21 TER + BPJS), THR, zakat, lembur" },
      { ikon: "🕌", teks: "Pengingat THR H-7 dan zakat fitrah menjelang Lebaran" },
      { ikon: "📁", teks: "Dokumen KTP, KK, NPWP, SIM, STNK, BPJS — terenkripsi" },
      { ikon: "📊", teks: "Statistik & grafik, mode latihan dengan data contoh" },
      { ikon: "🔒", teks: "Data terenkripsi hanya di HP, backup berpassword" },
    ],
  },
  {
    status: "rilis",
    tanggal: "1 November 2026",
    judul: "Beta 1.0.1",
    ringkas: "Beranda baru yang lebih ringkas dan Kirim uang yang lebih jelas.",
    poin: [
      { ikon: "🏠", teks: "Beranda baru: saldo, hal yang perlu perhatian, pengeluaran terbesar" },
      { ikon: "💸", teks: "Kirim uang untuk Keluarga, Teman, atau Lainnya — terpisah di Statistik" },
    ],
  },
  {
    status: "rilis",
    tanggal: "1 November 2026",
    judul: "Beta 1.0.2",
    ringkas:
      "Lima fitur baru dari ide pengguna untuk menabung, berutang, dan " +
      "menjaga dokumen.",
    poin: [
      { ikon: "📈", teks: "Simulasi tabungan: nabung rutin + bunga, langsung jadi target" },
      { ikon: "🐷", teks: "Nabung otomatis tiap bulan: diingatkan, cukup ketuk “Sudah”" },
      { ikon: "💥", teks: "Pecah tabungan: pilih alasan, tahan celengan 3 detik… DUARR!" },
      { ikon: "⏰", teks: "Utang & piutang: tanggal janji, tanda “telat”, pengingat" },
      { ikon: "🔢", teks: "PIN 4 angka khusus untuk Dokumen (opsional)" },
    ],
  },
  {
    status: "rilis",
    tanggal: "1 November 2026",
    judul: "Beta 1.0.3",
    ringkas:
      "Hasil riset kemudahan pakai: mencatat lebih cepat dan saldo yang " +
      "sama dengan uangmu sejak hari pertama.",
    poin: [
      { ikon: "⚡", teks: "Catat lebih cepat: kategori favorit jadi kotak besar, akun terakhir terpilih" },
      { ikon: "🏦", teks: "“Uangmu ada di mana?”: isi saldo tunai, bank & e-wallet sejak awal" },
      { ikon: "🔍", teks: "Cari transaksi di semua bulan, saring per kategori & akun" },
      { ikon: "👁️", teks: "Sembunyikan saldo di Beranda, bayar tagihan langsung dari sana" },
      { ikon: "🧭", teks: "Menu bawah baru: Transaksi 1 ketuk, Dokumen pindah ke Keuangan" },
    ],
  },
  {
    status: "rilis",
    tanggal: "16 Desember 2026",
    judul: "Tayang di Google Play · 1.2.0",
    ringkas:
      "RupiahRapi resmi hadir di Google Play dengan tampilan baru dan fitur " +
      "pencatatan yang makin lengkap.",
    poin: [
      {
        ikon: "🎨",
        teks: "Tampilan baru yang lebih segar, termasuk logo baru dan animasi pindah menu",
      },
      {
        ikon: "💳",
        teks: "Kartu rekening & target bergaya: warna bank, gambar bawaan, atau foto sendiri (terenkripsi)",
      },
      {
        ikon: "📄",
        teks: "Ekspor data ke Excel (.xlsx) dan laporan PDF A4, diproses lokal di HP",
      },
      {
        ikon: "📊",
        teks: "Statistik mingguan, bulanan, hingga 12 bulan lengkap dengan catatan umur data",
      },
      {
        ikon: "🔒",
        teks: "Perbaikan kunci aplikasi, PIN Dokumen, jatuh tempo utang, dan backup",
      },
    ],
  },
  {
    status: "rilis",
    tanggal: "20 Desember 2026",
    judul: "Pembaruan 1.3.0",
    ringkas:
      "Utang, cicilan, dan target tabungan kini bisa dicatat dalam Rupiah, " +
      "dengan total yang rapi per mata uang.",
    poin: [
      { ikon: "🤝", teks: "Utang, cicilan, piutang, dan arisan dalam Rupiah, dibayar dari rekening Rupiah" },
      { ikon: "🎯", teks: "Target tabungan dalam Rupiah, setoran dari rekening Rupiah" },
      { ikon: "💱", teks: "Total yen dan Rupiah ditampilkan terpisah, plus perkiraan gabungan" },
      { ikon: "🏠", teks: "Kekayaan bersih ikut menghitung utang dan piutang Rupiah" },
    ],
  },
];

export const labelStatus: Record<StatusPerjalanan, string> = {
  rilis: "Sudah rilis",
  disiapkan: "Sedang disiapkan",
  rencana: "Rencana",
};
