// ===================== TEST & CONTOH PENGGUNAAN ======================
import { determineOutcome, calculateScore, IDEAL_PARAMS } from './biodieselOutcome.js';

// Helper: parameter dasar yang benar semua
const BASE = {
  katalis: 1.0,
  metanol: 6.0,
  suhu: 60,
  waktu: 75,
  pengadukan: true,
  minyakBersih: true,
  minyakKering: true,
  pencucian: 3,
  pencucianGentle: true,
  identifikasiLapisan: 1,
  pengeringan: true,
  ffaTinggi: false,
};

let pass = 0, fail = 0;
function assert(label, cond, extra = '') {
  if (cond) { pass++; console.log(`  ✓ ${label}`); }
  else { fail++; console.log(`  ✗ ${label} ${extra}`); }
}

// ============= TEST 1: PARAMETER IDEAL (BERHASIL TINGGI) =============
console.log('=== TEST 1: Parameter Ideal ===');
const r1 = determineOutcome(BASE);
assert('Outcome = C1 berhasil tinggi', r1.code === 'C1', `got ${r1.code}`);
assert('Skor 100', r1.skor === 100, `got ${r1.skor}`);

// ============= TEST 2: GAGAL LANGSUNG - API KEGEDEAN =============
console.log('=== TEST 2: Api Kegedean (suhu >80) ===');
const r2 = determineOutcome({ ...BASE, suhu: 85 });
assert('Outcome = A1', r2.code === 'A1', `got ${r2.code}`);
assert('Tipe gagal-langsung', r2.tipe === 'gagal-langsung');

// ============= TEST 3: GAGAL LANGSUNG - TIDAK DIADUK =============
console.log('=== TEST 3: Tidak Bercampur (tanpa pengadukan) ===');
const r3 = determineOutcome({ ...BASE, pengadukan: false });
assert('Outcome = A2', r3.code === 'A2', `got ${r3.code}`);

// ============= TEST 4: GAGAL LANGSUNG - REAKSI BEKU =============
console.log('=== TEST 4: Reaksi Beku (suhu <40) ===');
const r4 = determineOutcome({ ...BASE, suhu: 35 });
assert('Outcome = A3', r4.code === 'A3', `got ${r4.code}`);

// ============= TEST 5: GAGAL AKHIR - JADI SABUN =============
console.log('=== TEST 5: Jadi Sabun (katalis >2%) ===');
const r5 = determineOutcome({ ...BASE, katalis: 2.5 });
assert('Outcome = B1', r5.code === 'B1', `got ${r5.code}`);

// ============= TEST 6: GAGAL AKHIR - REAKSI MATI =============
console.log('=== TEST 6: Reaksi Mati (katalis <0.3%) ===');
const r6 = determineOutcome({ ...BASE, katalis: 0.2 });
assert('Outcome = B2', r6.code === 'B2', `got ${r6.code}`);

// ============= TEST 7: GAGAL AKHIR - MINYAK BERAIR =============
console.log('=== TEST 7: Minyak Berair ===');
const r7 = determineOutcome({ ...BASE, minyakKering: false });
assert('Outcome = B3', r7.code === 'B3', `got ${r7.code}`);

// ============= TEST 8: GAGAL AKHIR - KONVERSI RENDAH (METANOL) =============
console.log('=== TEST 8: Konversi Rendah (metanol <4:1) ===');
const r8 = determineOutcome({ ...BASE, metanol: 3.5 });
assert('Outcome = B4', r8.code === 'B4', `got ${r8.code}`);

// ============= TEST 9: GAGAL AKHIR - KONVERSI RENDAH (WAKTU SINGKAT) =============
console.log('=== TEST 9: Konversi Rendah (waktu <30 menit) ===');
const r9 = determineOutcome({ ...BASE, waktu: 20 });
assert('Outcome = B4 (waktu terlalu singkat)', r9.code === 'B4', `got ${r9.code}`);

// ============= TEST 10: GAGAL AKHIR - MINYAK TUA =============
console.log('=== TEST 10: Minyak Tua (FFA tinggi, katalis standar) ===');
const r10 = determineOutcome({ ...BASE, ffaTinggi: true });
assert('Outcome = B5', r10.code === 'B5', `got ${r10.code}`);

// ============= TEST 11: BERHASIL KUALITAS SEDANG (kekurangan banyak) =============
console.log('=== TEST 11: Berhasil Kualitas Rendah ===');
const r11 = determineOutcome({
  ...BASE,
  katalis: 0.8,        // sedikit kurang
  metanol: 5.0,        // kurang dari ideal
  suhu: 50,            // agak rendah
  waktu: 45,           // kurang lama
  minyakBersih: false, // keruh
  pencucian: 1,        // kurang cuci
  pencucianGentle: false, // kasar
  identifikasiLapisan: 3, // 2x salah
  pengeringan: false,  // tidak dikeringkan
});
assert('Outcome = C2', r11.code === 'C2', `got ${r11.code}`);
assert('Skor rendah (<70)', r11.skor < 70, `got ${r11.skor}`);
console.log(`  skor: ${r11.skor}`);

// ============= TEST 12: PRIORITAS - A1 vs B1 =============
console.log('=== TEST 12: Prioritas (A1 menang dari B1) ===');
const r12 = determineOutcome({ ...BASE, suhu: 85, katalis: 2.5 });
assert('Outcome = A1 (bukan B1)', r12.code === 'A1', `got ${r12.code}`);

// ============= TEST 13: WAKTU OPTIMAL TAPI LAINNYA IDEAL =============
console.log('=== TEST 13: Waktu di luar rentang → skor turun tapi C1 gagal? ===');
const r13 = determineOutcome({ ...BASE, waktu: 100 });
assert('Waktu 100 menit tetap C2 (bukan C1)', r13.code === 'C2', `got ${r13.code}`);
assert('Skor < 100 (penalti waktu)', r13.skor < 100, `got ${r13.skor}`);

// ============= TEST 14: EMULSI (PENCUCIAN KASAR) TURUNKAN SKOR =============
console.log('=== TEST 14: Pencucian kasar menurunkan skor ===');
const r14a = calculateScore({ ...BASE, pencucianGentle: true });
const r14b = calculateScore({ ...BASE, pencucianGentle: false });
assert('Kasar < lembut', r14b < r14a, `${r14b} vs ${r14a}`);

// ============= TEST 15: IDENTIFIKASI LAPISAN SALAH TURUNKAN SKOR =============
console.log('=== TEST 15: Identifikasi lapisan berulang menurunkan skor ===');
const r15a = calculateScore({ ...BASE, identifikasiLapisan: 1 });
const r15b = calculateScore({ ...BASE, identifikasiLapisan: 4 });
assert('4x percobaan < 1x', r15b < r15a, `${r15b} vs ${r15a}`);

console.log(`\n=== RINGKASAN: ${pass} pass, ${fail} fail ===`);
if (fail > 0) process.exit(1);
