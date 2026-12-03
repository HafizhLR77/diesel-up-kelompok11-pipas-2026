// ===================== RUMUS TAKARAN & RARITY SYSTEM =====================
// Semua angka bersifat edukatif (simulasi), bukan SOP. Densitas minyak jelantah
// diasumsikan ±0,88 g/mL dan rasio molar metanol:minyak 6:1 didekati dengan
// 20% volume — angka riil wajib mengikuti SOP yang divalidasi guru.

export const OIL_DENSITY = 0.88; // g/mL

// Target takaran berdasarkan volume minyak (liter)
export function computeTargets(oilVolumeLiters, ffa = null) {
  const V = parseFloat(oilVolumeLiters);
  if (!V || isNaN(V) || V <= 0) return null;
  const volumeML = V * 1000;
  const massaMinyak = volumeML * OIL_DENSITY; // gram
  // Metanol: 20% dari volume minyak (pendekatan rasio molar 6:1)
  const metanolTarget = 0.2 * volumeML; // mL
  // KOH: 1% dari massa minyak (katalis basa) + koreksi FFA bila tinggi
  let kohTarget = 0.01 * massaMinyak; // gram
  let kohNote = 'KOH = 1% × massa minyak';
  const f = parseFloat(ffa);
  if (!isNaN(f) && f > 2) {
    // minyak asam butuh sedikit katalis ekstra (sabun menetralkan sebagian)
    const extra = (f - 2) * 0.001 * massaMinyak * 1.5;
    kohTarget += extra;
    kohNote = 'KOH = (1% × massa minyak) + koreksi FFA (FFA > 2%)';
  }
  return { volumeML, massaMinyak, metanolTarget, kohTarget, kohNote };
}

// Validasi takaran murid. Toleransi keberhasilan: ±10% dari target.
export const TOLERANCE = 0.10;

export function validateDosing(methanol, koh, targets) {
  if (!targets) return { valid: false, problems: ['Volume minyak belum ditentukan di tahap penyaringan.'] };
  const m = parseFloat(methanol);
  const k = parseFloat(koh);
  const problems = [];
  if (methanol === '' || isNaN(m) || m <= 0) problems.push('Volume metanol wajib diisi (mL, lebih dari 0).');
  if (koh === '' || isNaN(k) || k <= 0) problems.push('Massa KOH wajib diisi (gram, lebih dari 0).');
  if (problems.length) return { valid: false, problems };

  const devM = (m - targets.metanolTarget) / targets.metanolTarget; // fraksi
  const devK = (k - targets.kohTarget) / targets.kohTarget; // fraksi
  const consequences = [];
  const good = [];

  // --- Konsekuensi metanol ---
  if (devM > TOLERANCE) {
    consequences.push(
      `Metanol terlalu BANYAK (≈${(devM * 100).toFixed(0)}% di atas target): metanol sisa mencemari biodiesel, menurunkan titik nyala, sukar dipisahkan saat pencucian, dan beracun bila terhirup. Produk berbau tajam alkohol.`
    );
  } else if (devM < -TOLERANCE) {
    consequences.push(
      `Metanol terlalu SEDIKIT (≈${(-devM * 100).toFixed(0)}% di bawah target): reaksi tidak berjalan tuntas — sebagian trigliserida tidak berubah menjadi metil ester, konversi rendah, biodiesel mentah masih kental seperti minyak.`
    );
  } else {
    good.push(`Metanol tepat (deviasi ${(devM * 100).toFixed(1)}% — dalam toleransi ±10%).`);
  }

  // --- Konsekuensi KOH ---
  if (devK > TOLERANCE) {
    consequences.push(
      `KOH terlalu BANYAK (≈${(devK * 100).toFixed(0)}% di atas target): katalis berlebih bereaksi dengan FFA membentuk sabun — muncul emulsi krem, lapisan gliserol sulit dipisah, biodiesel keruh dan mudah bermasalah di mesin.`
    );
  } else if (devK < -TOLERANCE) {
    consequences.push(
      `KOH terlalu SEDIKIT (≈${(-devK * 100).toFixed(0)}% di bawah target): katalis kurang sehingga methoxide terbentuk sedikit — reaksi lambat/tidak selesai, banyak minyak tidak terkonversi, gliserol hampir tidak terbentuk.`
    );
  } else {
    good.push(`KOH tepat (deviasi ${(devK * 100).toFixed(1)}% — dalam toleransi ±10%).`);
  }

  const valid = consequences.length === 0;
  // skor akurasi 0–25 (semakin dekat target & tanpa konsekuensi, semakin tinggi; maks 20 dari sini + 5 bonus percobaan)
  let accuracy = 0;
  if (valid) {
    const dm = Math.abs(devM), dk = Math.abs(devK);
    const fM = dm <= 0.05 ? 1 : dm <= 0.10 ? 0.8 : 0.5;
    const fK = dk <= 0.05 ? 1 : dk <= 0.10 ? 0.8 : 0.5;
    accuracy = Math.round(20 * (fM + fK) / 2);
  }
  return { valid, problems, consequences, good, devM, devK, accuracy };
}

// ===================== VALIDASI SUHU & WAKTU REAKSI =====================
// Suhu optimal transesterifikasi: 55–65°C
// Waktu optimal: 60–90 menit
// Angka bersifat edukatif — SOP nyata mengikuti panduan guru.

export const TEMP_OPTIMAL = { min: 55, max: 65 };  // °C
export const TIME_OPTIMAL = { min: 60, max: 90 };  // menit

export function validateReaction(temp, time) {
  const t = parseFloat(temp);
  const d = parseFloat(time);
  const result = { tempOk: null, timeOk: null, tempConsequences: [], timeConsequences: [] };

  if (!isNaN(t)) {
    if (t < TEMP_OPTIMAL.min) {
      result.tempOk = false;
      result.tempConsequences.push(`Suhu terlalu RENDAH (${t}°C < ${TEMP_OPTIMAL.min}°C): reaksi berlangsung lambat dan tidak tuntas. Viskositas biodiesel tetap tinggi karena trigliserida tidak terkonversi sempurna.`);
    } else if (t > TEMP_OPTIMAL.max) {
      result.tempOk = false;
      result.tempConsequences.push(`Suhu terlalu TINGGI (${t}°C > ${TEMP_OPTIMAL.max}°C): metanol mendidih dan menguap (titik didih ±64,7°C), rasio reaktan berubah, reaksi balik (reverse) meningkat, yield biodiesel turun drastis. Berbahaya karena uap metanol mudah terbakar.`);
    } else {
      result.tempOk = true;
    }
  }

  if (!isNaN(d)) {
    if (d < TIME_OPTIMAL.min) {
      result.timeOk = false;
      result.timeConsequences.push(`Waktu terlalu SINGKAT (${d} menit < ${TIME_OPTIMAL.min} menit): reaksi belum tuntas — banyak trigliserida belum terkonversi, yield biodiesel rendah, lapisan gliserol tipis.`);
    } else if (d > TIME_OPTIMAL.max) {
      result.timeOk = false;
      result.timeConsequences.push(`Waktu terlalu LAMA (${d} menit > ${TIME_OPTIMAL.max} menit): reaksi balik (saponifikasi) mulai terjadi — biodiesel bereaksi dengan KOH berlebih membentuk sabun (soap), meningkatkan emulsi saat pencucian dan menurunkan yield bersih.`);
    } else {
      result.timeOk = true;
    }
  }

  return result;
}


// Jenis biodiesel ditentukan oleh keputusan murid selama proses PRAKTIKUM saja.
// Nilai quiz TIDAK mempengaruhi rarity — keduanya berdiri sendiri.
// Skala maks 99 — karena kesempurnaan 100 tidak ada.
// 7 komponen: penyaringan(15) + takaran(25) + suhu&waktu(10) + jalur(11) + lapisan(11) + pencucian(15) + pengeringan(12) = 99
export const RARITY_TIERS = [
  { min: 90, name: 'SOLUSI MASA DEPAN', color: 'from-fuchsia-500 via-purple-600 to-indigo-600', text: 'text-purple-900', emoji: '🌌', desc: 'Praktikum hampir sempurna: takaran presisi, penyaringan halus, teknik lembut sempurna. Biodiesel kelas komersial — layak jadi solusi energi masa depan!' },
  { min: 76, name: 'INOVATIF', color: 'from-sky-400 via-cyan-500 to-teal-500', text: 'text-teal-900', emoji: '🚀', desc: 'Keputusan-keputusanmu sangat baik dan konsisten. Biodiesel berkualitas tinggi dengan sedikit sekali cacat — hampir setara produk riset.' },
  { min: 62, name: 'LUAR BIASA', color: 'from-green-400 via-emerald-500 to-green-600', text: 'text-green-900', emoji: '💎', desc: 'Sebagian besar keputusan tepat. Biodiesel jernih, reaksi tuntas, sedikit saja penyimpangan pada takaran atau teknik.' },
  { min: 46, name: 'BAGUS', color: 'from-lime-400 to-green-500', text: 'text-green-800', emoji: '⭐', desc: 'Proses berjalan baik meski ada beberapa penyimpangan kecil. Biodiesel layak uji, namun belum optimal.' },
  { min: 28, name: 'STANDAR', color: 'from-amber-400 to-yellow-500', text: 'text-amber-800', emoji: '🛢️', desc: 'Biodiesel terbentuk, tetapi beberapa keputusan kurang tepat (takaran meleset / pencucian kurang hati-hati). Kualitas pas-pasan.' },
  { min: 0, name: 'JELEK', color: 'from-stone-400 to-stone-600', text: 'text-stone-800', emoji: '🥴', desc: 'Banyak keputusan salah: takaran jauh dari target, emulsi, identifikasi lapisan keliru. Biodiesel keruh, terkontaminasi sabun — wajib diulang!' },
];

export function tierForScore(score) {
  return RARITY_TIERS.find((t) => score >= t.min) || RARITY_TIERS[RARITY_TIERS.length - 1];
}

// Hitung skor 0–99 + rincian dari state proses (TANPA quiz)
// Distribusi: 15+25+10+11+11+15+12 = 99 (suhu & waktu reaksi ditambahkan)
export function computeRarity(process, route) {
  const parts = [];

  // 1. Penyaringan (maks 15)
  const fq = process.filterQuality;
  const fqScore = fq === 'halus' ? 15 : fq === 'sedang' ? 10 : fq === 'kasar' ? 5 : 0;
  parts.push({ label: 'Penyaringan minyak', score: fqScore, max: 15, note: fq === 'halus' ? 'Saringan halus: partikel terangkat maksimal' : fq === 'sedang' ? 'Saringan sedang: masih ada partikel halus' : fq === 'kasar' ? 'Saringan kasar: banyak partikel lolos' : 'Belum disaring' });

  // 2. Akurasi takaran methanol + KOH (maks 25, tersimpan saat valid)
  const dose = process.doseAccuracy || 0;
  const tryBonus = process.methoxideValid && process.methoxideAttempts <= 1 ? 5 : process.methoxideValid && process.methoxideAttempts <= 3 ? 2 : 0;
  parts.push({ label: 'Akurasi takaran metanol & KOH', score: Math.min(25, dose + tryBonus), max: 25, note: process.methoxideValid ? `Berhasil setelah ${process.methoxideAttempts} percobaan${tryBonus ? ' (bonus sekali coba pas)' : ''}` : 'Takaran belum valid' });

  // 3. Suhu & Waktu Reaksi (maks 10) — BARU
  let tempScore = 0, timeScore = 0;
  if (process.reactionTempOk === true) tempScore = 5;
  else if (process.reactionTempOk === false) tempScore = 0;
  if (process.reactionTimeOk === true) timeScore = 5;
  else if (process.reactionTimeOk === false) timeScore = 0;
  const tempNote = process.reactionTempOk === true ? 'Suhu optimal' : process.reactionTempOk === false ? 'Suhu tidak optimal' : 'Suhu belum diatur';
  const timeNote = process.reactionTimeOk === true ? 'Waktu tepat' : process.reactionTimeOk === false ? 'Waktu tidak tepat' : 'Waktu belum diatur';
  parts.push({ label: 'Suhu & waktu reaksi', score: tempScore + timeScore, max: 10, note: `${tempNote}; ${timeNote}` });

  // 4. Jalur reaksi tepat (maks 11) — jalur selalu sesuai hasil analisis, keduanya keputusan benar
  parts.push({ label: 'Pemilihan jalur reaksi', score: 11, max: 11, note: route === '2-tahap' ? 'Jalur 2 tahap: FFA tinggi ditangani esterifikasi dulu' : 'Jalur 1 tahap: FFA rendah, proses basa langsung (tepat)' });

  // 5. Identifikasi lapisan pemisahan (maks 11)
  const la = process.layerCorrectAttempts;
  const lScore = la === 1 ? 11 : la <= 3 ? 6 : la > 0 ? 3 : 0;
  parts.push({ label: 'Identifikasi lapisan pemisahan', score: lScore, max: 11, note: la === 0 ? 'Belum diidentifikasi' : `Benar pada percobaan ke-${la}` });

  // 6. Teknik pencucian (maks 15)
  const wScore = process.washGentle === true ? 15 : process.washGentle === false ? 4 : 0;
  parts.push({ label: 'Teknik pencucian', score: wScore, max: 15, note: process.washGentle === true ? 'Lembut: tidak terbentuk emulsi' : process.washGentle === false ? 'Kasar sempat membentuk emulsi, lalu diperbaiki' : 'Belum dicuci' });

  // 7. Pengeringan (maks 12)
  parts.push({ label: 'Pengeringan tuntas', score: process.dried ? 12 : 0, max: 12, note: process.dried ? 'Biodiesel kering, jernih' : 'Masih mengandung air' });

  const score = parts.reduce((s, p) => s + p.score, 0);
  return { score, parts, tier: tierForScore(score) };
}
