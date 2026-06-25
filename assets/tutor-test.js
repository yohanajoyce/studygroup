/* ============================================================
   TUTOR-TEST.JS — Bank soal & logika tes seleksi calon Tutor
   Dipakai oleh: login.html
   ============================================================ */

const SG_TUTOR_TEST_PASS_SCORE = 7; // minimal benar dari 10 soal untuk lolos

const SG_TUTOR_TESTS = {
  statistika: {
    label: 'Statistika',
    questions: [
      { q: 'Ukuran pemusatan data yang merupakan nilai tengah setelah data diurutkan disebut?', options: ['Mean', 'Median', 'Modus', 'Range'], answer: 1 },
      { q: 'Modus adalah...', options: ['Nilai rata-rata', 'Nilai yang paling sering muncul', 'Selisih nilai terbesar dan terkecil', 'Nilai tengah data'], answer: 1 },
      { q: 'Simpangan baku (standar deviasi) mengukur...', options: ['Pusat data', 'Penyebaran data dari rata-rata', 'Jumlah data', 'Nilai maksimum data'], answer: 1 },
      { q: 'Jika data: 2, 4, 4, 6, 8, maka mean-nya adalah?', options: ['4', '4.8', '5', '6'], answer: 1 },
      { q: 'Korelasi yang bernilai mendekati +1 menunjukkan...', options: ['Tidak ada hubungan', 'Hubungan negatif kuat', 'Hubungan positif kuat', 'Hubungan acak'], answer: 2 },
      { q: 'Distribusi normal memiliki bentuk grafik seperti...', options: ['Kotak', 'Lonceng simetris', 'Garis lurus', 'Zigzag'], answer: 1 },
      { q: 'Varians adalah...', options: ['Akar dari simpangan baku', 'Kuadrat dari simpangan baku', 'Nilai tengah data', 'Selisih data terbesar dan terkecil'], answer: 1 },
      { q: 'Dalam uji hipotesis, H0 disebut sebagai...', options: ['Hipotesis alternatif', 'Hipotesis nol', 'Hipotesis akhir', 'Hipotesis acak'], answer: 1 },
      { q: 'Sampel adalah...', options: ['Seluruh anggota populasi', 'Sebagian anggota populasi yang diteliti', 'Data yang error', 'Rata-rata populasi'], answer: 1 },
      { q: 'Tingkat signifikansi yang umum dipakai dalam penelitian adalah...', options: ['1% atau 5%', '50%', '90%', '99.9%'], answer: 0 }
    ]
  },
  kalkulus: {
    label: 'Kalkulus',
    questions: [
      { q: 'Turunan dari f(x) = x² adalah?', options: ['x', '2x', 'x²', '2x²'], answer: 1 },
      { q: 'Integral dari f(x) = 2x adalah?', options: ['x² + C', '2x² + C', 'x + C', '2 + C'], answer: 0 },
      { q: 'Limit dari (x² - 1)/(x - 1) saat x mendekati 1 adalah?', options: ['0', '1', '2', 'Tidak terdefinisi'], answer: 2 },
      { q: 'Turunan dari konstanta selalu...', options: ['Sama dengan konstanta itu', '0', '1', 'Tidak terdefinisi'], answer: 1 },
      { q: 'Notasi dy/dx menyatakan...', options: ['Integral', 'Turunan', 'Limit', 'Penjumlahan'], answer: 1 },
      { q: 'Turunan dari sin(x) adalah?', options: ['cos(x)', '-cos(x)', '-sin(x)', 'tan(x)'], answer: 0 },
      { q: 'Integral tak tentu selalu memiliki...', options: ['Nilai tunggal', 'Konstanta C', 'Batas atas dan bawah', 'Nilai negatif'], answer: 1 },
      { q: 'Turunan kedua digunakan untuk menentukan...', options: ['Kecepatan', 'Kecekungan grafik (konkavitas)', 'Luas area', 'Volume'], answer: 1 },
      { q: 'Integral tertentu digunakan untuk menghitung...', options: ['Gradien garis', 'Luas area di bawah kurva', 'Titik potong sumbu', 'Turunan fungsi'], answer: 1 },
      { q: 'Aturan rantai (chain rule) dipakai untuk menurunkan...', options: ['Fungsi konstan', 'Fungsi komposisi', 'Fungsi linear sederhana', 'Bilangan bulat'], answer: 1 }
    ]
  },
  pemrograman: {
    label: 'Pemrograman',
    questions: [
      { q: 'Variabel digunakan untuk...', options: ['Menyimpan nilai/data', 'Menjalankan program', 'Mencetak dokumen', 'Mendesain tampilan'], answer: 0 },
      { q: 'Struktur kontrol "if-else" digunakan untuk...', options: ['Perulangan', 'Pengambilan keputusan/percabangan', 'Penyimpanan data', 'Koneksi database'], answer: 1 },
      { q: 'Perulangan "for" biasanya digunakan saat...', options: ['Jumlah perulangan sudah diketahui', 'Tidak ada kondisi apapun', 'Program harus berhenti total', 'Tidak butuh variabel'], answer: 0 },
      { q: 'Fungsi (function) dalam pemrograman berguna untuk...', options: ['Menyimpan file', 'Mengelompokkan kode agar bisa dipakai ulang', 'Menghapus variabel', 'Mendesain warna UI'], answer: 1 },
      { q: 'Array/list digunakan untuk...', options: ['Menyimpan satu nilai saja', 'Menyimpan banyak nilai dalam satu struktur', 'Menjalankan animasi', 'Mengatur warna'], answer: 1 },
      { q: 'Bahasa Python termasuk bahasa yang bersifat...', options: ['Compiled murni', 'Interpreted', 'Hanya untuk web', 'Hanya untuk mobile'], answer: 1 },
      { q: 'Operator "==" pada banyak bahasa pemrograman digunakan untuk...', options: ['Menetapkan nilai variabel', 'Membandingkan kesamaan nilai', 'Menjumlahkan dua angka', 'Membuat komentar'], answer: 1 },
      { q: 'Library NumPy pada Python umumnya dipakai untuk...', options: ['Desain antarmuka', 'Komputasi numerik dan array', 'Mengirim email', 'Memutar musik'], answer: 1 },
      { q: 'Bug dalam pemrograman adalah...', options: ['Fitur tambahan', 'Kesalahan/error pada program', 'Nama variabel', 'Jenis database'], answer: 1 },
      { q: 'Git umumnya digunakan untuk...', options: ['Version control / pelacakan perubahan kode', 'Desain grafis', 'Pengolah kata', 'Edit video'], answer: 0 }
    ]
  },
  akuntansi: {
    label: 'Akuntansi',
    questions: [
      { q: 'Persamaan dasar akuntansi adalah...', options: ['Aset = Liabilitas + Ekuitas', 'Aset = Liabilitas - Ekuitas', 'Ekuitas = Aset x Liabilitas', 'Liabilitas = Aset / Ekuitas'], answer: 0 },
      { q: 'Debit dan kredit digunakan dalam...', options: ['Laporan cuaca', 'Pencatatan jurnal akuntansi', 'Desain produk', 'Survei pasar'], answer: 1 },
      { q: 'Neraca (balance sheet) menggambarkan...', options: ['Laba rugi perusahaan', 'Posisi keuangan pada suatu tanggal tertentu', 'Arus kas masuk saja', 'Rencana pemasaran'], answer: 1 },
      { q: 'Aset lancar adalah aset yang...', options: ['Tidak bisa dijual', 'Dapat dicairkan/digunakan dalam waktu singkat (biasanya 1 tahun)', 'Hanya berupa gedung', 'Selalu bernilai tetap'], answer: 1 },
      { q: 'Pendapatan dalam laporan laba rugi akan...', options: ['Mengurangi laba', 'Menambah laba jika lebih besar dari beban', 'Tidak berpengaruh ke laba', 'Selalu sama dengan beban'], answer: 1 },
      { q: 'Jurnal umum digunakan untuk...', options: ['Mencatat transaksi secara kronologis', 'Membuat laporan pajak saja', 'Mendesain logo perusahaan', 'Menghitung gaji karyawan saja'], answer: 0 },
      { q: 'Depresiasi (penyusutan) berkaitan dengan...', options: ['Penurunan nilai aset tetap seiring waktu', 'Kenaikan harga saham', 'Penambahan modal pemilik', 'Pajak penjualan'], answer: 0 },
      { q: 'Liabilitas adalah...', options: ['Kekayaan perusahaan', 'Utang/kewajiban perusahaan kepada pihak lain', 'Pendapatan perusahaan', 'Modal pemilik'], answer: 1 },
      { q: 'Laporan arus kas mencatat...', options: ['Hanya laba bersih', 'Pergerakan kas masuk dan keluar perusahaan', 'Hanya nilai aset tetap', 'Hanya gaji karyawan'], answer: 1 },
      { q: 'Akun "Kas" termasuk dalam kategori...', options: ['Liabilitas', 'Ekuitas', 'Aset', 'Beban'], answer: 2 }
    ]
  },
  fisika: {
    label: 'Fisika',
    questions: [
      { q: 'Satuan SI untuk gaya adalah...', options: ['Joule', 'Newton', 'Watt', 'Pascal'], answer: 1 },
      { q: 'Hukum Newton pertama berkaitan dengan...', options: ['Percepatan', 'Kelembaman (inersia)', 'Energi kinetik', 'Gaya gravitasi'], answer: 1 },
      { q: 'Rumus kecepatan adalah...', options: ['Jarak x Waktu', 'Jarak / Waktu', 'Waktu / Jarak', 'Massa x Jarak'], answer: 1 },
      { q: 'Energi kinetik dipengaruhi oleh...', options: ['Massa dan kecepatan benda', 'Hanya warna benda', 'Hanya suhu benda', 'Hanya bentuk benda'], answer: 0 },
      { q: 'Satuan SI untuk usaha/energi adalah...', options: ['Newton', 'Joule', 'Watt', 'Ampere'], answer: 1 },
      { q: 'Hukum kekekalan energi menyatakan bahwa energi...', options: ['Selalu bertambah', 'Selalu berkurang', 'Tidak dapat diciptakan/dimusnahkan, hanya berubah bentuk', 'Selalu konstan tanpa berubah bentuk'], answer: 2 },
      { q: 'Arus listrik mengalir dari...', options: ['Kutub negatif ke positif (aliran elektron)', 'Potensial tinggi ke rendah (arus konvensional)', 'Tidak mengalir sama sekali', 'Selalu searah jarum jam'], answer: 1 },
      { q: 'Percepatan gravitasi di permukaan bumi kira-kira...', options: ['9.8 m/s²', '3.8 m/s²', '15 m/s²', '1 m/s²'], answer: 0 },
      { q: 'Gelombang elektromagnetik dapat merambat melalui...', options: ['Hanya medium padat', 'Hanya air', 'Ruang vakum (tanpa medium)', 'Tidak bisa merambat sama sekali'], answer: 2 },
      { q: 'Tekanan didefinisikan sebagai...', options: ['Gaya per satuan luas', 'Massa per satuan volume', 'Energi per satuan waktu', 'Jarak per satuan waktu'], answer: 0 }
    ]
  }
};

/* ---------- Logika tes ---------- */

let sgCurrentTestSubject = null;
let sgCurrentTestAnswers = [];

function sgStartTutorTest(subjectKey) {
  sgCurrentTestSubject = subjectKey;
  sgCurrentTestAnswers = new Array(SG_TUTOR_TESTS[subjectKey].questions.length).fill(null);
}

function sgAnswerTutorTest(questionIndex, optionIndex) {
  sgCurrentTestAnswers[questionIndex] = optionIndex;
}

function sgIsTutorTestComplete() {
  return sgCurrentTestAnswers.every(a => a !== null);
}

function sgScoreTutorTest() {
  const test = SG_TUTOR_TESTS[sgCurrentTestSubject];
  let correct = 0;
  test.questions.forEach((q, i) => {
    if (sgCurrentTestAnswers[i] === q.answer) correct++;
  });
  return {
    correct,
    total: test.questions.length,
    passed: correct >= SG_TUTOR_TEST_PASS_SCORE
  };
}
