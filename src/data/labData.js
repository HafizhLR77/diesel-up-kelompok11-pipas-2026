// ===================== DATA LABORATORIUM =====================

export const APD_ITEMS = [
  { id: 'jas', name: 'Jas Laboratorium', icon: 'shirt',
    desc: 'Melindungi tubuh dan pakaian dari cipratan bahan kimia seperti KOH dan minyak panas.',
    warning: 'Jas harus tertutup penuh dan lengan panjang selama praktikum.' },
  { id: 'kacamata', name: 'Kacamata Keselamatan', icon: 'glasses',
    desc: 'Melindungi mata dari cipratan metanol, larutan KOH, atau minyak panas.',
    warning: 'Wajib dipakai sepanjang sesi praktikum, termasuk saat mencuci alat.' },
  { id: 'sarung', name: 'Sarung Tangan Tahan Bahan Kimia', icon: 'hand',
    desc: 'Melindungi tangan dari KOH yang bersifat korosif dan metanol yang toksik.',
    warning: 'Periksa kebocoran sebelum dipakai; gunakan sarung tangan nitril/lateks tahan kimia sesuai SOP.' },
  { id: 'sepatu', name: 'Sepatu Tertutup', icon: 'footprints',
    desc: 'Melindungi kaki dari benda jatuh, pecahan kaca, dan tumpahan bahan kimia.',
    warning: 'Dilarang memakai sandal atau sepatu terbuka di laboratorium.' },
  { id: 'masker', name: 'Masker / Pelindung Pernapasan', icon: 'wind',
    desc: 'Melindungi pernapasan dari uap metanol dan debu KOH sesuai penilaian risiko laboratorium.',
    warning: 'Jenis pelindung pernapasan disesuaikan hasil penilaian risiko dan SOP laboratorium.' },
];

export const TOOLS = [
  { id: 'beker', name: 'Gelas Beker', icon: 'beaker',
    func: 'Wadah penampung dan pencampuran awal bahan.',
    use: 'Digunakan untuk menampung minyak jelantah hasil penyaringan dan menakar volume bahan secara kasar.',
    warn: 'Tahan panas terbatas; hindari perubahan suhu mendadak.' },
  { id: 'labu3', name: 'Labu Leher Tiga', icon: 'flask-conical',
    func: 'Wadah utama reaksi transesterifikasi.',
    use: 'Menampung minyak dan methoxide sekaligus tempat masuk pengaduk, termometer, dan kondensor.',
    warn: 'Pasang pada posisi stabil; jangan mengisi lebih dari ±2/3 volume.' },
  { id: 'stirrer', name: 'Magnetic Stirrer', icon: 'magnet',
    func: 'Mengaduk campuran reaksi secara otomatis.',
    use: 'Stir bar berputar menghasilkan pengadukan merata sehingga reaksi minyak dan methoxide berlangsung seragam.',
    warn: 'Gunakan kecepatan sesuai SOP agar tidak terjadi percikan atau tumpahan.' },
  { id: 'termometer', name: 'Termometer', icon: 'thermometer',
    func: 'Mengukur suhu reaksi.',
    use: 'Suhu reaksi dipantau terus-menerus; pemanasan berlebih dapat menguapkan metanol dan merusak reaksi.',
    warn: 'Jangan menyentuh dasar labu; baca pada posisi sejajar mata.' },
  { id: 'kondensor', name: 'Kondensor', icon: 'repeat',
    func: 'Mengembunkan uap metanol agar kembali ke labu.',
    use: 'Dipasang pada salah satu leher labu agar metanol yang menguap terkondensasi dan tidak lepas ke udara.',
    warn: 'Aliran air pendingin harus sesuai SOP; uap metanol toksik dan mudah terbakar.' },
  { id: 'corong', name: 'Corong Pisah', icon: 'filter',
    func: 'Memisahkan cairan berdasarkan perbedaan densitas.',
    use: 'Setelah reaksi, campuran didiamkan lalu dipindahkan ke corong pisah untuk memisahkan biodiesel (atas) dan gliserol (bawah).',
    warn: 'Lakukan pembuangan gliserol perlahan; pastikan keran tertutup rapat.' },
  { id: 'timbangan', name: 'Timbangan Analitik', icon: 'scale',
    func: 'Menimbang massa bahan dengan teliti.',
    use: 'Menimbang massa KOH sesuai takaran SOP; ketelitian penimbangan sangat memengaruhi keberhasilan reaksi.',
    warn: 'Gunakan sarung tangan; KOH dapat menyerap uap air (higroskopis).' },
  { id: 'waterpump', name: 'Water Pump', icon: 'droplet',
    func: 'Mengalirkan air pendingin ke kondensor.',
    use: 'Menjaga sirkulasi air pendingin sehingga proses pendinginan uap metanol berlangsung terus-menerus.',
    warn: 'Periksa kebocoran selang sebelum reaksi dimulai.' },
  { id: 'erlenmeyer', name: 'Erlenmeyer', icon: 'flask-round',
    func: 'Wadah produk akhir.',
    use: 'Menampung biodiesel hasil pencucian dan proses pengeringan.',
    warn: 'Jangan dipanaskan langsung dengan api terbuka.' },
];

export const MATERIALS = [
  { id: 'minyak', name: 'Minyak Jelantah', icon: 'droplets',
    func: 'Bahan baku utama biodiesel.',
    use: 'Minyak goreng bekas yang telah disaring; karakteristik FFA-nya menentukan jalur proses.',
    warn: 'Minyak bekas dapat mengandung senyawa hasil degradasi; cuci tangan setelah menangani.' },
  { id: 'metanol', name: 'Metanol', icon: 'flask-conical-off',
    func: 'Reaktor alkohol untuk membentuk ester (biodiesel).',
    use: 'Berikatan dengan trigliserida melalui reaksi transesterifikasi menghasilkan metil ester (biodiesel).',
    warn: 'TOKSIK dan MUDAH TERBAKAR. Uapnya beracun bila terhirup. Hanya ditangani di bawah pengawasan guru di laboratorium dengan ventilasi baik.' },
  { id: 'koh', name: 'KOH (Kalium Hidroksida)', icon: 'zap',
    func: 'Katalis basa proses transesterifikasi.',
    use: 'Mempercepat pemecahan trigliserida menjadi metil ester dan gliserol; mengubah metanol menjadi methoxide.',
    warn: 'KOROSIF. Menyebabkan luka bakar kimia pada kulit dan mata. Timbang cepat karena higroskopis.' },
  { id: 'air', name: 'Air Pencuci', icon: 'waves',
    func: 'Media pencuci produk mentah.',
    use: 'Air hangat melarutkan sisa katalis, sabun, metanol, dan pengotor dari biodiesel mentah.',
    warn: 'Pencucian dilakukan perlahan; pengadukan kasar membentuk emulsi yang sulit dipisah.' },
];

// ===================== QUIZ =====================
export const QUIZ = [
  {
    q: 'Apa fungsi utama APD (Alat Pelindung Diri) dalam praktikum pembuatan biodiesel?',
    opts: [
      'Mempercepat jalannya reaksi transesterifikasi',
      'Melindungi tubuh dari risiko bahan kimia berbahaya seperti metanol dan KOH',
      'Menambah kualitas biodiesel yang dihasilkan',
      'Hanya sebagai seragam wajib laboratorium',
    ],
    answer: 1,
    bahas: 'APD (jas lab, kacamata, sarung tangan, sepatu tertutup, pelindung pernapasan) melindungi siswa dari sifat toksik metanol dan korosif KOH, serta cipratan minyak panas.',
  },
  {
    q: 'Apa fungsi KOH dalam proses pembuatan biodiesel?',
    opts: [
      'Bahan bakar utama biodiesel',
      'Pelarut untuk mencuci biodiesel',
      'Katalis basa yang mempercepat reaksi transesterifikasi',
      'Pengawet agar biodiesel tidak basi',
    ],
    answer: 2,
    bahas: 'KOH adalah katalis basa. KOH bereaksi dengan metanol membentuk methoxide, senyawa aktif yang memecah trigliserida menjadi metil ester (biodiesel) dan gliserol.',
  },
  {
    q: 'Mengapa minyak jelantah perlu dianalisis nilai FFA-nya sebelum diproses?',
    opts: [
      'Agar warna biodiesel lebih menarik',
      'Untuk menentukan jalur proses: transesterifikasi 1 tahap atau esterifikasi + transesterifikasi (2 tahap)',
      'Supaya minyak tidak menguap',
      'Karena FFA adalah bahan bakar biodiesel',
    ],
    answer: 1,
    bahas: 'FFA tinggi (> ambang SOP) akan menetralkan katalis basa dan membentuk sabun, sehingga transesterifikasi langsung gagal. Minyak dengan FFA tinggi harus melalui esterifikasi (katalis asam) lebih dulu — inilah algoritma keputusan 1 tahap vs 2 tahap.',
  },
  {
    q: 'Mengapa gliserol dan biodiesel perlu dipisahkan setelah reaksi?',
    opts: [
      'Karena gliserol menghambat kualitas biodiesel dan dapat merusak mesin diesel',
      'Karena gliserol lebih mahal dari biodiesel',
      'Karena keduanya akan bercampur selamanya bila tidak segera dipisah',
      'Supaya warna biodiesel menjadi jernih',
    ],
    answer: 0,
    bahas: 'Gliserol adalah produk samping dengan densitas lebih besar. Jika tidak dipisahkan, gliserol, sabun, dan katalis sisa menurunkan kualitas, viskositas, dan performa pembakaran biodiesel serta berpotensi merusak mesin.',
  },
  {
    q: 'Apa tujuan pencucian dan pengeringan biodiesel?',
    opts: [
      'Mengubah biodiesel menjadi minyak goreng kembali',
      'Menaikkan nilai FFA biodiesel',
      'Menghilangkan sisa katalis, sabun, metanol, dan air dari biodiesel',
      'Mewarnai biodiesel agar mudah dikenali',
    ],
    answer: 2,
    bahas: 'Pencucian dengan air hangat mengangkat sisa katalis, sabun, metanol, dan pengotor; pengeringan menguapkan sisa air. Keduanya menentukan kemurnian dan kualitas akhir biodiesel.',
  },
];

// ===================== CHATBOT KB =====================
export const CHATBOT_KB = [
  { keys: ['apd', 'alat pelindung', 'keselamatan', 'jas lab', 'kacamata', 'sarung tangan', 'sepatu'],
    a: 'APD melindungi kamu dari risiko bahan kimia. Dalam praktikum biodiesel, metanol bersifat TOKSIK dan MUDAH TERBAKAR, sedangkan KOH KOROSIF. Setidaknya pakai jas lab, kacamata keselamatan, sarung tangan tahan kimia, sepatu tertutup, dan pelindung pernapasan sesuai penilaian risiko lab.' },
  { keys: ['ffa', 'asam lemak bebas', 'bilangan asam'],
    a: 'FFA (Free Fatty Acid) adalah asam lemak bebas dalam minyak. FFA tinggi pada minyak jelantah akan menetralkan katalis KOH dan membentuk sabun. Karena itu, jika FFA melebihi ambang SOP (di website ini dapat diatur guru), proses harus lewat esterifikasi dulu (2 tahap). Nilai FFA berkaitan dengan bilangan asam: semakin tinggi bilangan asam, semakin tinggi FFA.' },
  { keys: ['transesterifikasi', 'transester', 'reaksi'],
    a: 'Transesterifikasi adalah reaksi minyak (trigliserida) dengan metanol berkat katalis basa (KOH) menghasilkan metil ester (biodiesel) dan gliserol. Pengadukan membuat reaksi merata, dan suhu harus dipantau agar metanol tidak menguap. Perbandingan metanol dan suhu operasi mengikuti SOP yang divalidasi guru.' },
  { keys: ['esterifikasi', 'praperlakuan', 'pretreatment', '2 tahap', 'dua tahap'],
    a: 'Esterifikasi adalah praperlakuan untuk minyak ber-FFA tinggi: asam lemak bebas direaksikan dengan metanol berkatalis asam menjadi ester, sehingga FFA turun. Setelah FFA aman, baru dilanjutkan transesterifikasi basa — itulah jalur 2 tahap.' },
  { keys: ['methoxide', 'metoksida', 'campuran metanol koh', 'koh metanol'],
    a: 'Methoxide adalah larutan hasil pencampuran metanol dan KOH: reaktor aktif transesterifikasi. Campuran ini SANGAT berbahaya (toksik + korosif). Dalam simulasi ini kamu hanya belajar konsepnya; pencampuran nyata hanya boleh oleh petugas terlatih sesuai SOP.' },
  { keys: ['gliserol', 'pemisahan', 'corong pisah', 'lapisan', 'densitas', 'massa jenis'],
    a: 'Setelah reaksi terbentuk dua lapisan: biodiesel di ATAS (densitas lebih kecil, sekitar ±0,88 g/mL) dan gliserol di BAWAH (densitas lebih besar, sekitar ±1,26 g/mL). Pemisahan memakai corong pisah: endapkan dulu, lalu buang lapisan bawah perlahan melalui keran.' },
  { keys: ['pencucian', 'cuci', 'sabun', 'air hangat'],
    a: 'Pencucian memakai air hangat untuk melarutkan sisa katalis, sabun, metanol, dan pengotor. Harus dilakukan perlahan (gentle wash) — pengadukan kasar membentuk emulsi yang sulit dipisahkan. Pencucian tidak sempurna meninggalkan zat yang merusak kualitas biodiesel.' },
  { keys: ['pengeringan', 'kering', 'air sisa', 'uap'],
    a: 'Pengeringan menguapkan sisa air setelah pencucian. Simulasi ini menggunakan pemanasan lembut — pada praktikum nyata, pemanasan harus mengikuti SOP dan TIDAK boleh memakai sumber api terbuka karena uap metanol mudah terbakar.' },
  { keys: ['biodiesel', 'apa itu', 'definisi', 'pengertian'],
    a: 'Biodiesel adalah bahan bakar alternatif berupa metil ester yang dibuat dari minyak nabati (termasuk minyak jelantah) melalui transesterifikasi. Kelebihannya: terbarukan, emisi lebih bersih, dan dapat digunakan pada mesin diesel (murni atau campuran).' },
  { keys: ['minyak jelantah', 'jelantah', 'minyak bekas', 'limbah'],
    a: 'Minyak jelantah adalah minyak goreng bekas penggorengan. Kualitasnya menurun karena penggunaan berulang: FFA naik, warna gelap, ada partikel makanan. Justru karena berlimpah dan murah, minyak jelantah cocok sebagai bahan baku biodiesel — mengubah limbah menjadi energi.' },
  { keys: ['katalis', 'koh'],
    a: 'KOH (kalium hidroksida) adalah katalis basa: mempercepat reaksi tanpa ikut habis terpakai (secara ideal). KOH mengubah metanol menjadi methoxide yang menyerang ikatan ester trigliserida. Jika minyak ber-FFA tinggi, sebagian KOH justru terpakai membentuk sabun — itulah alasan analisis FFA.' },
  { keys: ['metanol', 'alkohol'],
    a: 'Metanol adalah alkohol ringan yang menjadi pemasok gugus metil untuk membentuk metil ester. Sifatnya: TOKSIK (beracun bila terhirup/tertelan), MUDAH TERBAKAR, dan mudah menguap. Selalu di bawah pengawasan guru dan kondensor terpasang.' },
  { keys: ['quiz', 'nilai', 'evaluasi', 'ulangan'],
    a: 'Quiz evaluasi berisi 5 soal pilihan ganda tentang APD, KOH, FFA, pemisahan, dan pencucian-pengeringan. Nilai dihitung otomatis skala 0–100: 90–100 Sangat Baik, 80–89 Baik, 70–79 Cukup, di bawah 70 Perlu Belajar Lagi. Kamu bisa mengulang quiz kapan pun.' },
  { keys: ['flowchart', 'diagram', 'alur', 'algoritma'],
    a: 'Flowchart algoritma menampilkan seluruh alur: START → APD → Alat & Bahan → Input karakteristik minyak → Analisis FFA → keputusan 1 tahap / 2 tahap → reaksi → pemisahan → pencucian → pengeringan → hasil → quiz → FINISH. Gunakan tombol "Lihat Diagram Algoritma" di halaman hasil.' },
  { keys: ['suhu', 'panas', 'pemanasan', 'termometer'],
    a: 'Suhu reaksi transesterifikasi umumnya dipertahankan di sekitar 60–65 °C (mendekati titik didih metanol) agar reaksi cepat tanpa kehilangan metanol banyak — tetapi angka pastinya mengikuti SOP lab sekolahmu. Termometer dan kondensor membantu menjaga suhu aman.' },
  { keys: ['guru', 'sop', 'ambang', 'threshold', 'batas ffa', 'pengaturan'],
    a: 'Ambang FFA dapat diatur guru/administrator lewat panel Pengaturan Guru pada halaman Analisis Minyak. Default 2% hanyalah contoh umum literatur, bukan angka universal — sesuaikan dengan SOP dan metode yang dipakai lab sekolahmu.' },
  { keys: ['halo', 'hai', 'hello', 'hi', 'assalamualaikum', 'selamat'],
    a: 'Halo! Saya LabBot, asisten virtual DIESEL-UP. Tanyakan apa saja tentang biodiesel, APD, FFA, transesterifikasi, sampai quiz — saya bantu jelaskan. 🧪' },
  { keys: ['rarity', 'jenis biodiesel', 'rariti', 'peringkat biodiesel', 'kualitas biodiesel'],
    a: 'Biodiesel yang kamu buat mendapat RARITY berdasarkan keputusanmu selama proses: penyaringan (halus/kasar), akurasi takaran metanol & KOH, jalur reaksi, identifikasi lapisan, teknik pencucian, pengeringan, dan nilai quiz. Urutan dari bawah ke atas: JELEK 🥴 → STANDAR 🛢️ → BAGUS ⭐ → LUAR BIASA 💎 → INOVATIF 🚀 → SOLUSI MASA DEPAN 🌌. Skor maksimal 100.' },
  { keys: ['penyaringan', 'saring', 'filter', 'menyaring', 'saringan'],
    a: 'Penyaringan minyak jelantah dilakukan SETELAH analisis dan SEBELUM membuat methoxide. Pilih saringan halus (kertas saring laboratorium) agar partikel tersaring maksimal — minyak bersih membuat reaksi efisien dan menaikkan rarity. Volume minyak juga dimasukkan di tahap ini sebagai dasar perhitungan takaran.' },
  { keys: ['rumus', 'takaran', 'patokan', 'berapa metanol', 'berapa koh', 'hitung metanol', 'hitung koh', 'formula'],
    a: 'Rumus patokan takaran (edukatif, bukan SOP): METANOL = 20% × volume minyak (mL) — pendekatan rasio molar 6:1. KOH = 1% × massa minyak (gram, densitas minyak ±0,88 g/mL) + koreksi bila FFA > 2%. Contoh: 1 L minyak → 200 mL metanol, 8,8 g KOH. Toleransi keberhasilan ±10% — di luar itu ada konsekuensi (sabun, konversi rendah, dll). Uji takaran di halaman Methoxide!' },
  { keys: ['konsekuensi', 'terlalu banyak', 'terlalu sedikit', 'meleset', 'salah takaran'],
    a: 'Metanol terlalu banyak: produk tercemar alkohol, titik nyala turun, sukar dipisah. Metanol terlalu sedikit: reaksi tidak tuntas, konversi rendah. KOH terlalu banyak: sabun & emulsi, gliserol sulit dipisah. KOH terlalu sedikit: reaksi lambat, banyak minyak tak terkonversi. Kamu boleh lanjut dengan risikonya, tapi rarity biodieselmu akan menurun!' },
  { keys: ['tambah materi', 'materi baru', 'materi kustom', 'tambah pengetahuan', 'bahan ajar'],
    a: 'Buka tab "Tambah Materi" di panel chat ini! Guru maupun murid bisa menambahkan materi biodiesel baru — cukup isi topik dan penjelasannya. Setelah tersimpan, aku bisa menjawab pertanyaan tentang materi tersebut. Materi kustom ditandai asalnya (Guru/Murid) dan bisa dihapus.' },
  { keys: ['terima kasih', 'makasih', 'thanks'],
    a: 'Sama-sama! Semangat praktikumnya. Jika masih ada yang membingungkan, tanyakan saja lagi. 🔬' },
];

export const FALLBACK_ANSWER =
  'Hmm, aku belum memahami pertanyaan itu. Coba tanyakan dengan kata kunci seperti: APD, FFA, transesterifikasi, esterifikasi, methoxide, gliserol, pencucian, pengeringan, metanol, KOH, biodiesel, minyak jelantah, atau quiz. 🧪';

export function botReply(text) {
  const t = text.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const item of CHATBOT_KB) {
    let score = 0;
    for (const k of item.keys) if (t.includes(k)) score += k.length;
    if (score > bestScore) { bestScore = score; best = item; }
  }
  return best ? best.a : FALLBACK_ANSWER;
}
