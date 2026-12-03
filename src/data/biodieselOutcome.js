// ===================== BIODIESEL OUTCOME SYSTEM =====================
// 10 Kemungkinan dasar hasil biodiesel berdasarkan parameter proses.
// Kategori: A) Gagal Langsung (3), B) Gagal di Akhir (5), C) Berhasil (2)

// ============= PARAMETER IDEAL (ACUAN) =============
export const IDEAL_PARAMS = {
  katalis: { min: 0.5, max: 1.5 },        // % dari berat minyak
  metanol: { min: 5.5, max: 6.5 },        // rasio molar (ideal 6:1)
  suhu: { min: 55, max: 65 },             // °C
  waktu: { min: 60, max: 90 },            // menit
  pengadukan: true,                        // wajib diaduk
  minyakBersih: true,                      // disaring halus
  minyakKering: true,                      // tidak berair
  pencucian: { min: 3, max: 4 },          // kali pencucian dengan air hangat
  pencucianGentle: true,                   // teknik pencucian lembut
  identifikasiLapisan: true,              // lapisan biodiesel/gliserol teridentifikasi benar
  pengeringan: true,                       // wajib dikeringkan
};

// ============= A. GAGAL LANGSUNG (Proses Berhenti) =============
export const INSTANT_FAILURES = [
  {
    id: 'api-kegedean',
    code: 'A1',
    name: 'Gagal - Api Kegedean',
    kategori: 'gagal-langsung',
    kondisi: (params) => params.suhu > 80,
    prioritas: 1, // paling tinggi
    penyebab: 'Suhu terlalu tinggi (>80°C)',
    penjelasan: 'Metanol menguap habis karena titik didihnya hanya 64,7°C. Tanpa metanol, reaksi tidak bisa jalan. Uap metanol sangat mudah terbakar dan berisiko meledak.',
    solusi: 'Matikan api SEGERA! Dinginkan campuran ke suhu ruangan. Tambahkan metanol baru sesuai takaran awal, lalu mulai lagi dengan api kecil (suhu 55-65°C). Pastikan pakai kondensor untuk menahan uap metanol.',
    visual: '🔥💨 BAHAYA! Metanol menguap!',
  },
  {
    id: 'tidak-bercampur',
    code: 'A2',
    name: 'Gagal - Tidak Bercampur',
    kategori: 'gagal-langsung',
    kondisi: (params) => !params.pengadukan,
    prioritas: 2,
    penyebab: 'Tidak diaduk sama sekali',
    penjelasan: 'Minyak dan metanol tidak menyatu karena berbeda kepolaran (minyak non-polar, metanol polar). Tanpa pengadukan, kedua cairan terpisah seperti air dan minyak. Reaksi tidak terjadi karena molekul tidak bertemu.',
    solusi: 'Nyalakan pengaduk (magnetic stirrer) atau aduk manual pakai batang pengaduk terus-menerus. Reaksi baru bisa dimulai setelah campuran tercampur merata (terlihat seperti emulsi keruh).',
    visual: '🚫 Minyak dan metanol pisah!',
  },
  {
    id: 'reaksi-beku',
    code: 'A3',
    name: 'Gagal - Reaksi Beku',
    kategori: 'gagal-langsung',
    kondisi: (params) => params.suhu < 40,
    prioritas: 3,
    penyebab: 'Suhu terlalu rendah (<40°C)',
    penjelasan: 'Reaksi transesterifikasi butuh energi untuk memutus ikatan trigliserida. Pada suhu di bawah 40°C, molekul bergerak lambat dan energi tidak cukup untuk reaksi. Minyak tetap kental dan tidak berubah.',
    solusi: 'Panaskan campuran ke suhu 55-65°C. Reaksi akan mulai berjalan setelah suhu stabil. Tambahkan waktu reaksi 30 menit ekstra untuk mengkompensasi waktu yang terbuang.',
    visual: '🧊 Reaksi terlalu dingin!',
  },
];

// ============= B. GAGAL DI AKHIR (Proses Lanjut, Kegagalan Terungkap Saat Hasil) =============
export const END_FAILURES = [
  {
    id: 'sabun-gagal',
    code: 'B1',
    name: 'Gagal - Jadi Sabun',
    kategori: 'gagal-akhir',
    kondisi: (params) => params.katalis > 2.0,
    prioritas: 4,
    penyebab: 'Katalis terlalu banyak (>2%)',
    penjelasan: 'Katalis (KOH/NaOH) berlebih bereaksi dengan asam lemak membentuk sabun (saponifikasi). Hasilnya bukan biodiesel, tapi gel sabun berwarna cokelat kental yang tidak bisa dipakai sebagai bahan bakar.',
    solusi: 'Produk tidak bisa diperbaiki. Buang ke tempat limbah. Ulangi dari awal dengan katalis 0,5-1,5% saja. Jangan tambah katalis terlalu banyak meski minyaknya kotor.',
    visual: '🧼 Jadi sabun, bukan biodiesel!',
  },
  {
    id: 'reaksi-mati',
    code: 'B2',
    name: 'Gagal - Reaksi Mati',
    kategori: 'gagal-akhir',
    kondisi: (params) => params.katalis < 0.3,
    prioritas: 5,
    penyebab: 'Katalis terlalu sedikit (<0,3%)',
    penjelasan: 'Katalis berfungsi mempercepat reaksi. Kalau terlalu sedikit, reaksi jalan sangat lambat atau bahkan tidak jalan sama sekali. Minyak tetap berbentuk minyak, tidak berubah jadi biodiesel.',
    solusi: 'Tambahkan katalis sesuai kekurangan (hitung: target 1% - yang sudah dipakai). Tambahkan juga metanol 10% dari yang sudah ada. Panaskan lagi 60 menit di suhu 60°C sambil diaduk.',
    visual: '😴 Reaksi tidak jalan!',
  },
  {
    id: 'minyak-berair',
    code: 'B3',
    name: 'Gagal - Minyak Berair',
    kategori: 'gagal-akhir',
    kondisi: (params) => !params.minyakKering,
    prioritas: 6,
    penyebab: 'Minyak mengandung air (tidak dikeringkan)',
    penjelasan: 'Air bereaksi dengan katalis dan minyak membentuk sabun. Air juga mengganggu reaksi transesterifikasi. Hasilnya biodiesel bercampur sabun, berbusa, dan keruh seperti susu.',
    solusi: 'Kalau sudah jadi sabun, tidak bisa diperbaiki. Ke depan: keringkan minyak dulu sebelum reaksi. Panaskan minyak 110°C selama 15 menit (tanpa katalis/metanol) sampai air menguap, baru mulai reaksi.',
    visual: '💧 Air bikin sabun!',
  },
  {
    id: 'konversi-rendah',
    code: 'B4',
    name: 'Gagal - Konversi Rendah',
    kategori: 'gagal-akhir',
    kondisi: (params) => params.metanol < 4.0 || (params.waktu !== undefined && params.waktu < 30),
    prioritas: 7,
    penyebab: 'Metanol terlalu sedikit (rasio <4:1) atau waktu reaksi terlalu singkat (<30 menit)',
    penjelasan: 'Reaksi butuh minimal 3 mol metanol untuk 1 mol trigliserida (secara teori). Praktiknya butuh lebih (6:1) supaya reaksi tuntas. Kalau metanol kurang ATAU waktu reaksi terlalu singkat, banyak minyak tidak bereaksi. Hasilnya campuran biodiesel dan minyak, kental dan tidak bisa dipakai.',
    solusi: 'Jika metanol kurang: tambahkan metanol sampai total rasio 6:1, plus katalis 0,2%. Jika waktu kurang: perpanjang reaksi minimal 60 menit di suhu 60°C. Pisahkan gliserol yang terbentuk, baru lanjut pencucian.',
    visual: '📉 Minyak tidak habis bereaksi!',
  },
  {
    id: 'minyak-tua',
    code: 'B5',
    name: 'Gagal - Minyak Tua (FFA Tinggi)',
    kategori: 'gagal-akhir',
    kondisi: (params) => params.ffaTinggi && params.katalis >= 0.5 && params.katalis <= 1.5,
    prioritas: 8,
    penyebab: 'Minyak jelantah dengan asam lemak bebas (FFA) tinggi',
    penjelasan: 'Minyak bekas pakai berkali-kali punya banyak asam lemak bebas. Asam ini "memakan" katalis dengan membentuk sabun. Katalis habis sebelum sempat mengubah minyak jadi biodiesel. Hasilnya sabun dan minyak sisa.',
    solusi: 'Minyak FFA tinggi (>2%) WAJIB pakai jalur 2 tahap: 1) Esterifikasi dulu pakai asam (H₂SO₄) untuk ubah FFA jadi biodiesel; 2) Baru transesterifikasi pakai katalis basa. Atau tambahkan katalis ekstra 0,5% per 1% FFA di atas 2%.',
    visual: '🛢️ Minyak terlalu asam!',
  },
];

// ============= C. BERHASIL (dengan skor 0-100) =============
export const SUCCESS_OUTCOMES = [
  {
    id: 'berhasil-tinggi',
    code: 'C1',
    name: 'Biodiesel Berhasil (Kualitas Tinggi)',
    kategori: 'berhasil',
    kondisi: (params) => {
      // Semua parameter mendekati ideal
      return (
        params.katalis >= IDEAL_PARAMS.katalis.min && params.katalis <= IDEAL_PARAMS.katalis.max &&
        params.metanol >= IDEAL_PARAMS.metanol.min && params.metanol <= IDEAL_PARAMS.metanol.max &&
        params.suhu >= IDEAL_PARAMS.suhu.min && params.suhu <= IDEAL_PARAMS.suhu.max &&
        (params.waktu === undefined || (params.waktu >= IDEAL_PARAMS.waktu.min && params.waktu <= IDEAL_PARAMS.waktu.max)) &&
        params.pengadukan &&
        params.minyakBersih &&
        params.minyakKering &&
        params.pencucian >= IDEAL_PARAMS.pencucian.min &&
        params.pencucianGentle !== false &&
        (params.identifikasiLapisan === undefined || params.identifikasiLapisan === 1) &&
        params.pengeringan
      );
    },
    prioritas: 9,
    skorMin: 80,
    skorMax: 100,
    penjelasan: 'Semua parameter mendekati ideal. Biodiesel jernih, bebas air, bebas sabun, siap dipakai!',
    visual: '✨ Biodiesel berkualitas tinggi!',
  },
  {
    id: 'berhasil-sedang-rendah',
    code: 'C2',
    name: 'Biodiesel Berhasil (Kualitas Sedang/Rendah)',
    kategori: 'berhasil',
    kondisi: (params) => {
      // Proses jalan, tapi ada kekurangan
      // Tidak masuk kategori gagal manapun = berhasil dengan kualitas bervariasi
      return true; // default jika tidak gagal
    },
    prioritas: 10, // paling rendah (dicek terakhir)
    skorMin: 0,
    skorMax: 79,
    penjelasan: 'Biodiesel terbentuk, tapi ada kekurangan. Bisa dipakai dengan kualitas yang lebih rendah.',
    visual: '⚠️ Biodiesel berhasil, kualitas bervariasi',
  },
];

// ============= FUNGSI UTAMA: TENTUKAN HASIL =============
export function determineOutcome(params) {
  /*
  params = {
    katalis: 1.0,          // % dari berat minyak
    metanol: 6.0,          // rasio molar
    suhu: 60,              // °C
    pengadukan: true,      // boolean
    minyakBersih: true,    // boolean (penyaringan halus)
    minyakKering: true,    // boolean (tidak berair)
    pencucian: 3,          // jumlah kali cuci
    pengeringan: true,     // boolean
    ffaTinggi: false,      // boolean (FFA > 2%)
  }
  */

  // 1. CEK GAGAL LANGSUNG dulu (prioritas tertinggi)
  for (const outcome of INSTANT_FAILURES) {
    if (outcome.kondisi(params)) {
      return {
        ...outcome,
        tipe: 'gagal-langsung',
        skor: null, // tidak ada skor untuk gagal
      };
    }
  }

  // 2. CEK GAGAL DI AKHIR
  for (const outcome of END_FAILURES) {
    if (outcome.kondisi(params)) {
      return {
        ...outcome,
        tipe: 'gagal-akhir',
        skor: null,
      };
    }
  }

  // 3. BERHASIL - hitung skor
  // Cek kualitas tinggi dulu
  if (SUCCESS_OUTCOMES[0].kondisi(params)) {
    const skor = calculateScore(params);
    return {
      ...SUCCESS_OUTCOMES[0],
      tipe: 'berhasil',
      skor,
    };
  }

  // Default: berhasil dengan kualitas sedang/rendah
  const skor = calculateScore(params);
  return {
    ...SUCCESS_OUTCOMES[1],
    tipe: 'berhasil',
    skor,
  };
}

// ============= FUNGSI HITUNG SKOR (HANYA UNTUK BERHASIL) =============
export function calculateScore(params) {
  let skor = 100;

  // 1. KATALIS (bobot 15)
  if (params.katalis < IDEAL_PARAMS.katalis.min) {
    const devPct = (IDEAL_PARAMS.katalis.min - params.katalis) / IDEAL_PARAMS.katalis.min;
    skor -= devPct * 15;
  } else if (params.katalis > IDEAL_PARAMS.katalis.max) {
    const devPct = (params.katalis - IDEAL_PARAMS.katalis.max) / IDEAL_PARAMS.katalis.max;
    skor -= devPct * 15;
  }

  // 2. METANOL (bobot 15)
  if (params.metanol < IDEAL_PARAMS.metanol.min) {
    const devPct = (IDEAL_PARAMS.metanol.min - params.metanol) / IDEAL_PARAMS.metanol.min;
    skor -= devPct * 15;
  } else if (params.metanol > IDEAL_PARAMS.metanol.max) {
    const devPct = (params.metanol - IDEAL_PARAMS.metanol.max) / IDEAL_PARAMS.metanol.max;
    skor -= devPct * 7; // lebih sedikit penalti (metanol berlebih tidak separah kurang)
  }

  // 3. SUHU (bobot 10)
  if (params.suhu < IDEAL_PARAMS.suhu.min) {
    const devPct = (IDEAL_PARAMS.suhu.min - params.suhu) / IDEAL_PARAMS.suhu.min;
    skor -= devPct * 10;
  } else if (params.suhu > IDEAL_PARAMS.suhu.max) {
    const devPct = (params.suhu - IDEAL_PARAMS.suhu.max) / IDEAL_PARAMS.suhu.max;
    skor -= devPct * 10;
  }

  // 4. WAKTU REAKSI (bobot 10)
  if (params.waktu !== undefined) {
    if (params.waktu < IDEAL_PARAMS.waktu.min) {
      const devPct = (IDEAL_PARAMS.waktu.min - params.waktu) / IDEAL_PARAMS.waktu.min;
      skor -= devPct * 10;
    } else if (params.waktu > IDEAL_PARAMS.waktu.max) {
      const devPct = (params.waktu - IDEAL_PARAMS.waktu.max) / IDEAL_PARAMS.waktu.max;
      skor -= devPct * 5; // lebih sedikit penalti (terlalu lama tidak seburuk terlalu singkat)
    }
  }

  // 5. MINYAK BERSIH (bobot 8)
  if (!params.minyakBersih) {
    skor -= 8;
  }

  // 6. MINYAK KERING (bobot 12) — sangat penting
  if (!params.minyakKering) {
    skor -= 12;
  }

  // 7. PENCUCIAN JUMLAH (bobot 10)
  if (params.pencucian === 0) {
    skor -= 10;
  } else if (params.pencucian < IDEAL_PARAMS.pencucian.min) {
    skor -= (IDEAL_PARAMS.pencucian.min - params.pencucian) * 3.5;
  }

  // 8. TEKNIK PENCUCIAN (bobot 10)
  if (params.pencucianGentle === false) {
    skor -= 10; // emulsi terbentuk → biodiesel terkontaminasi
  }

  // 9. IDENTIFIKASI LAPISAN (bobot 10)
  // identifikasiLapisan = jumlah percobaan, 1 = sempurna, >1 = berkurang
  if (params.identifikasiLapisan === 0 || params.identifikasiLapisan === null) {
    skor -= 10;
  } else if (params.identifikasiLapisan > 3) {
    skor -= 7;
  } else if (params.identifikasiLapisan > 1) {
    skor -= 4;
  }

  // 10. PENGERINGAN (bobot 10)
  if (!params.pengeringan) {
    skor -= 10;
  }

  // Skor minimum 0
  return Math.max(0, Math.round(skor));
}

// ============= FUNGSI HELPER: CARI OUTCOME BERDASARKAN ID =============
export function getOutcomeById(id) {
  const all = [...INSTANT_FAILURES, ...END_FAILURES, ...SUCCESS_OUTCOMES];
  return all.find((o) => o.id === id);
}

// ============= EXPORT SEMUA OUTCOMES =============
export const ALL_OUTCOMES = [
  ...INSTANT_FAILURES,
  ...END_FAILURES,
  ...SUCCESS_OUTCOMES,
];
