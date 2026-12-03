# 📖 Panduan Biodiesel Outcome System

## Ringkasan
Sistem untuk menentukan hasil akhir biodiesel berdasarkan parameter proses yang dipilih pemain. Ada **10 kemungkinan dasar** yang dibagi dalam 3 kategori.

---

## 🎯 Alur Kerja

```
Pemain Atur Parameter
         ↓
Jalankan Proses Tahap demi Tahap
         ↓
Sistem Evaluasi (saat proses/di akhir)
         ↓
Tampilkan Hasil + Penjelasan + Solusi
```

---

## 📊 Parameter yang Dievaluasi

| Parameter | Rentang Ideal | Keterangan |
|-----------|---------------|------------|
| **Katalis** | 0,5-1,5% | Persentase dari berat minyak |
| **Metanol** | 5,5-6,5:1 | Rasio molar (ideal 6:1) |
| **Suhu** | 55-65°C | Suhu reaksi |
| **Pengadukan** | Wajib | Boolean (true/false) |
| **Minyak Bersih** | Wajib | Disaring halus |
| **Minyak Kering** | Wajib | Tidak berair |
| **Pencucian** | 3-4 kali | Dengan air hangat |
| **Pengeringan** | Wajib | Boolean (true/false) |
| **FFA Tinggi** | <2% | Asam lemak bebas |

---

## 🔴 A. GAGAL LANGSUNG (3 Kemungkinan)
Proses **berhenti saat itu juga**. Pemain langsung diberi tahu penyebab & solusi.

### A1. Api Kegedean 🔥
- **Kondisi**: Suhu > 80°C
- **Prioritas**: 1 (tertinggi)
- **Penyebab**: Suhu terlalu tinggi
- **Yang Terjadi**: Metanol menguap habis (titik didih 64,7°C), reaksi tidak bisa jalan, uap metanol mudah terbakar
- **Solusi**: Matikan api segera, dinginkan, tambahkan metanol baru, mulai lagi dengan suhu 55-65°C

### A2. Tidak Bercampur 🚫
- **Kondisi**: Tidak diaduk sama sekali
- **Prioritas**: 2
- **Penyebab**: Pengadukan = false
- **Yang Terjadi**: Minyak dan metanol tidak menyatu (berbeda kepolaran), reaksi tidak terjadi
- **Solusi**: Nyalakan pengaduk, aduk terus-menerus sampai campuran merata

### A3. Reaksi Beku 🧊
- **Kondisi**: Suhu < 40°C
- **Prioritas**: 3
- **Penyebab**: Suhu terlalu rendah
- **Yang Terjadi**: Energi tidak cukup untuk reaksi, molekul bergerak lambat
- **Solusi**: Panaskan ke 55-65°C, tambahkan waktu reaksi 30 menit ekstra

---

## 🟠 B. GAGAL DI AKHIR (5 Kemungkinan)
Proses **lanjut dulu**, kegagalan baru terungkap saat hasil keluar.

### B1. Jadi Sabun 🧼
- **Kondisi**: Katalis > 2%
- **Prioritas**: 4
- **Penyebab**: Katalis berlebih
- **Yang Terjadi**: Minyak jadi gel sabun, bukan biodiesel
- **Solusi**: Tidak bisa diperbaiki, buang dan ulangi dengan katalis 0,5-1,5%

### B2. Reaksi Mati 😴
- **Kondisi**: Katalis < 0,3%
- **Prioritas**: 5
- **Penyebab**: Katalis terlalu sedikit
- **Yang Terjadi**: Reaksi sangat lambat atau tidak jalan, minyak tetap berbentuk minyak
- **Solusi**: Tambahkan katalis + metanol 10%, reaksikan ulang 60 menit

### B3. Minyak Berair 💧
- **Kondisi**: Minyak tidak dikeringkan (minyakKering = false)
- **Prioritas**: 6
- **Penyebab**: Minyak mengandung air
- **Yang Terjadi**: Air bereaksi dengan katalis → sabun, biodiesel keruh seperti susu
- **Solusi**: Tidak bisa diperbaiki. Ke depan: keringkan minyak dulu (panaskan 110°C, 15 menit)

### B4. Konversi Rendah 📉
- **Kondisi**: Metanol < 4:1
- **Prioritas**: 7
- **Penyebab**: Metanol terlalu sedikit
- **Yang Terjadi**: Banyak minyak tidak bereaksi, hasil kental (campuran biodiesel & minyak)
- **Solusi**: Tambahkan metanol sampai 6:1 + katalis 0,2%, reaksikan 60 menit

### B5. Minyak Tua 🛢️
- **Kondisi**: FFA tinggi (>2%) + katalis normal (0,5-1,5%)
- **Prioritas**: 8
- **Penyebab**: Asam lemak bebas tinggi
- **Yang Terjadi**: Asam "memakan" katalis → sabun, katalis habis sebelum sempat ubah minyak
- **Solusi**: Pakai jalur 2 tahap (esterifikasi dulu) atau tambahkan katalis ekstra 0,5% per 1% FFA

---

## 🟢 C. BERHASIL (2 Kemungkinan)
Biodiesel terbentuk dengan **skor kualitas 0-100**.

### C1. Kualitas Tinggi ✨
- **Kondisi**: Semua parameter mendekati ideal
- **Skor**: 80-100
- **Yang Terjadi**: Biodiesel jernih, bebas air, bebas sabun, siap dipakai

### C2. Kualitas Sedang/Rendah ⚠️
- **Kondisi**: Proses jalan, tapi ada kekurangan
- **Skor**: 0-79
- **Yang Terjadi**: Biodiesel terbentuk dengan kualitas bervariasi
- **Contoh kekurangan**: 
  - Metanol sedikit kurang (4:1-5:1)
  - Minyak keruh (tidak disaring halus)
  - Suhu agak rendah (40-50°C) atau tinggi (65-80°C)
  - Tidak dicuci atau dicuci sedikit
  - Tidak dikeringkan

---

## 🧮 Sistem Scoring (Hanya untuk Berhasil)

**Bobot penilaian:**
- Metanol: **15 poin**
- Katalis: **15 poin**
- Suhu: **10 poin**
- Waktu reaksi: **10 poin** (terlalu singkat lebih berat dari terlalu lama)
- Minyak Kering: **12 poin** (sangat penting!)
- Pencucian (jumlah): **10 poin**
- Pencucian (teknik lembut): **10 poin** (kasar = emulsi)
- Identifikasi lapisan: **10 poin** (1x benar = penuh, salah berulang = berkurang)
- Pengeringan: **10 poin**
- Minyak Bersih: **8 poin**

**Total: 100 poin**

**Cara hitung:**
1. Mulai dari 100
2. Kurangi sesuai deviasi dari ideal (semakin jauh, semakin besar pengurang)
3. Skor minimum = 0

**Mapping ke Rarity** (skor outcome → tier rarity game):
- 90-100 → SOLUSI MASA DEPAN 🌌
- 76-89 → INOVATIF 🚀
- 62-75 → LUAR BIASA 💎
- 46-61 → BAGUS ⭐
- 28-45 → STANDAR 🛢️
- 0-27 → JELEK 🥴

---

## ⚙️ Prioritas Pengecekan

Sistem mengecek outcome dengan urutan prioritas:

```
1. Gagal Langsung (A1 → A2 → A3)
     ↓ (jika tidak)
2. Gagal di Akhir (B1 → B2 → B3 → B4 → B5)
     ↓ (jika tidak)
3. Berhasil (C1 atau C2 + hitung skor)
```

**Contoh**: Jika suhu >80°C DAN katalis >2%, yang muncul adalah **A1 (Api Kegedean)** karena prioritasnya lebih tinggi.

---

## 💻 Cara Pakai di Kode

### 1. Import
```javascript
import { determineOutcome, calculateScore } from './data/biodieselOutcome.js';
```

### 2. Siapkan Parameter dari State Game
```javascript
const params = {
  katalis: 1.0,              // dari input murid (% dari berat minyak)
  metanol: 6.0,              // dihitung dari volume input (rasio molar)
  suhu: 60,                  // dari input suhu reaksi
  waktu: 75,                 // dari input waktu reaksi (menit)
  pengadukan: true,          // boolean (magnetic stirrer aktif?)
  minyakBersih: true,        // boolean (penyaringan halus?)
  minyakKering: true,        // boolean (tidak berair?)
  pencucian: 3,              // jumlah kali cuci (ideal 3-4)
  pencucianGentle: true,     // boolean (teknik lembut? kasar = emulsi)
  identifikasiLapisan: 1,    // percobaan ke-N benar (1 = sempurna)
  pengeringan: true,         // boolean (apakah dikeringkan)
  ffaTinggi: false,          // boolean (FFA > 2% DAN tidak lewat jalur 2 tahap?)
};
```

> **Catatan koneksi antar-tahap:** `ffaTinggi` otomatis `false` jika murid menempuh **jalur 2 tahap** (esterifikasi sudah menurunkan FFA). `waktu < 30 menit` juga memicu **B4 (Konversi Rendah)** selain metanol kurang.

### 3. Tentukan Hasil
```javascript
const outcome = determineOutcome(params);

console.log(outcome.name);        // Nama hasil
console.log(outcome.kategori);    // 'gagal-langsung', 'gagal-akhir', atau 'berhasil'
console.log(outcome.penyebab);    // Penyebab (untuk gagal)
console.log(outcome.penjelasan);  // Penjelasan lengkap
console.log(outcome.solusi);      // Cara memperbaiki (untuk gagal)
console.log(outcome.skor);        // Skor 0-100 (untuk berhasil) atau null (untuk gagal)
console.log(outcome.visual);      // Emoji visual
```

### 4. Tampilkan ke Pemain
```javascript
if (outcome.tipe === 'gagal-langsung') {
  // Hentikan proses, tampilkan modal error
  showModal({
    title: outcome.name,
    icon: outcome.visual,
    message: outcome.penjelasan,
    solution: outcome.solusi,
    type: 'error',
  });
  
} else if (outcome.tipe === 'gagal-akhir') {
  // Lanjut sampai akhir, baru tampilkan gagal di halaman hasil
  showResultPage({
    success: false,
    title: outcome.name,
    icon: outcome.visual,
    message: outcome.penjelasan,
    solution: outcome.solusi,
  });
  
} else {
  // Berhasil - tampilkan skor & rarity
  const rarity = mapScoreToRarity(outcome.skor);
  showResultPage({
    success: true,
    title: outcome.name,
    score: outcome.skor,
    rarity: rarity,
    message: outcome.penjelasan,
  });
}
```

---

## ➕ Cara Menambah Outcome Baru

Sistem dirancang **mudah ditambah**. Contoh menambah outcome gagal baru:

```javascript
// Di biodieselOutcome.js, tambahkan ke array yang sesuai:

// Contoh: Gagal baru di kategori END_FAILURES
export const END_FAILURES = [
  // ... outcome lama ...
  
  // OUTCOME BARU
  {
    id: 'pengadukan-lambat',
    code: 'B6',
    name: 'Gagal - Pengadukan Terlalu Lambat',
    kategori: 'gagal-akhir',
    kondisi: (params) => params.kecepatan_aduk < 300, // RPM
    prioritas: 9,
    penyebab: 'Pengadukan terlalu lambat (<300 RPM)',
    penjelasan: 'Minyak dan metanol tidak tercampur merata. Reaksi hanya terjadi di permukaan kontak yang sedikit.',
    solusi: 'Naikkan kecepatan pengaduk ke 400-600 RPM. Reaksikan ulang 30 menit.',
    visual: '🌀 Pengadukan kurang kencang!',
  },
];
```

**Hanya 3 langkah:**
1. Tambah object outcome baru ke array yang sesuai
2. Tentukan `kondisi` (fungsi yang return true/false)
3. Isi properti lain (nama, penjelasan, solusi, dll)

Sistem akan otomatis mengecek outcome baru sesuai prioritas!

---

## 📝 Properti Outcome

| Properti | Tipe | Wajib | Keterangan |
|----------|------|-------|------------|
| `id` | string | ✅ | Identifier unik (kebab-case) |
| `code` | string | ✅ | Kode singkat (A1, B2, C1) |
| `name` | string | ✅ | Nama outcome (ditampilkan ke pemain) |
| `kategori` | string | ✅ | 'gagal-langsung', 'gagal-akhir', atau 'berhasil' |
| `kondisi` | function | ✅ | Fungsi cek parameter → return boolean |
| `prioritas` | number | ✅ | 1 = tertinggi, 10 = terendah |
| `penyebab` | string | Gagal saja | Penyebab singkat |
| `penjelasan` | string | ✅ | Penjelasan lengkap untuk pemain |
| `solusi` | string | Gagal saja | Cara memperbaiki |
| `visual` | string | ✅ | Emoji/visual indicator |
| `skorMin` | number | Berhasil saja | Rentang skor minimum |
| `skorMax` | number | Berhasil saja | Rentang skor maksimum |

---

## 🧪 Testing

File `biodieselOutcome.test.js` berisi 7 contoh test case:
1. Parameter ideal → Berhasil tinggi (skor ~100)
2. Suhu >80°C → Gagal langsung (Api Kegedean)
3. Tidak diaduk → Gagal langsung (Tidak Bercampur)
4. Katalis >2% → Gagal akhir (Jadi Sabun)
5. Minyak berair → Gagal akhir (Minyak Berair)
6. Parameter kurang ideal → Berhasil rendah (skor ~40-60)
7. Dua masalah sekaligus → Prioritas tertinggi yang muncul

Jalankan test: 
```bash
node src/data/biodieselOutcome.test.js
```

---

## ✅ Catatan Penting

1. **Fitur "Lanjut Meski Belum Sempurna" TIDAK DIUBAH** — sistem outcome hanya evaluasi hasil, tidak memblokir navigasi
2. **Gagal langsung** = proses berhenti saat deteksi (implementasi UI: modal error)
3. **Gagal akhir** = proses lanjut sampai selesai, baru tampil gagal (implementasi UI: halaman hasil dengan status gagal)
4. **Berhasil** = selalu dapat skor 0-100, dipetakan ke rarity yang sudah ada
5. **Prioritas** penting saat ada multiple masalah (cek yang prioritas tinggi dulu)
6. Sistem **mudah ditambah** outcome baru tanpa ubah logika inti

---

**File terkait:**
- `src/data/biodieselOutcome.js` — Logika utama
- `src/data/biodieselOutcome.test.js` — Test & contoh
- `OUTCOME_GUIDE.md` — Dokumentasi ini
