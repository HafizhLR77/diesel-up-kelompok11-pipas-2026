# DIESEL-UP — Laboratorium Virtual Pembuatan Biodiesel dari Minyak Jelantah

**Media pembelajaran praktikum berbasis web untuk siswa SMK Kelas X.**  
Simulasi algoritma keputusan pemilihan jalur proses (1 tahap / 2 tahap) berdasarkan analisis FFA (Free Fatty Acid) minyak jelantah.

## 🚀 Fitur Utama (UPDATE: 5 Fitur Baru + 3 Pembaruan Lanjutan!)

### ✅ Fitur Lama
1. **Decision system otomatis** — input FFA & karakteristik minyak menentukan jalur proses. Ambang FFA dapat diatur guru/administrator (default 2%, contoh literatur; wajib disesuaikan SOP sekolah).
2. **Simulasi laboratorium interaktif** — animasi methoxide, reaksi (1/2 tahap), pemisahan corong pisah dengan identifikasi lapisan, pencucian (dampak emulsi), pengeringan.
3. **Quiz & penilaian otomatis** — 5 soal PG + pembahasan, nilai 0–100, predikat, riwayat, dashboard progres.
4. **Flowchart algoritma** — simbol standar (oval, persegi, jajar genjang, belah ketupat) menyesuaikan hasil keputusan.
5. **Chatbot LabBot** — KB (knowledge base) biodiesel built-in; menjawab APD, FFA, transesterifikasi, esterifikasi, methoxide, gliserol, pencucian, dll.
6. **Tracking progres** — tahapan checklist, progress bar, local storage persisten.
7. **Responsive** — mobile-friendly, animasi Framer Motion, gradien Tailwind.

### 🆕 5 FITUR BARU
1. **Input Volume + Rumus Patokan Takaran** (Tahap Methoxide)  
   - Murid memasukkan volume minyak jelantah (L) di halaman Penyaringan.
   - Rumus otomatis ditampilkan: **Metanol = 20% × volume minyak**, **KOH = 1% × massa minyak** (+ koreksi FFA > 2%).
   - Murid input takaran metanol (mL) dan KOH (gram), lalu sistem validasi dengan toleransi ±10%.

2. **Konsekuensi Takaran Salah**  
   - **Metanol terlalu banyak**: produk tercemar alkohol, titik nyala turun, sukar dipisah, beracun.
   - **Metanol terlalu sedikit**: reaksi tidak tuntas, konversi rendah.
   - **KOH terlalu banyak**: terbentuk sabun & emulsi, pemisahan gliserol sulit.
   - **KOH terlalu sedikit**: reaksi lambat, banyak minyak tak terkonversi.
   - Murid boleh lanjut dengan konsekuensi (rarity turun) atau perbaiki takaran.

3. **Tahap Penyaringan Minyak** (Baru, setelah Analisis, sebelum Methoxide)  
   - Murid pilih jenis saringan: **Kasar** (kain biasa), **Sedang** (katun rapat), **Halus** (kertas saring lab).
   - Visual animasi penyaringan dengan wadah sebelum/sesudah.
   - Penyaringan halus menaikkan rarity; kasar menurunkan (partikel lolos → mengganggu reaksi).

4. **Rarity System Biodiesel** (Halaman Hasil Akhir)  
   - **6 tier rarity** berdasarkan keputusan murid selama proses PRAKTIKUM:
     - 🌌 **SOLUSI MASA DEPAN** (90–99): hampir sempurna, kelas komersial
     - 🚀 **INOVATIF** (76–89): sangat baik, hampir setara riset
     - 💎 **LUAR BIASA** (62–75): sebagian besar keputusan tepat
     - ⭐ **BAGUS** (46–61): berjalan baik, sedikit penyimpangan
     - 🛢️ **STANDAR** (28–45): pas-pasan, beberapa kesalahan
     - 🥴 **JELEK** (0–27): banyak kesalahan, wajib diulang
   - **Komponen penilaian (skor 0–99, TANPA quiz)** _(tidak ada yang sempurna 100)_:
     - Penyaringan minyak (18 poin)
     - Akurasi takaran metanol & KOH + bonus sekali pas (29 poin)
     - Jalur reaksi tepat (12 poin)
     - Identifikasi lapisan pemisahan (12 poin)
     - Teknik pencucian lembut (17 poin)
     - Pengeringan tuntas (11 poin)
   - **Nilai quiz berdiri sendiri** (5 soal PG, skala 0-100, tidak masuk rarity)
   - Display: kartu gradien besar dengan emoji, skor, rincian per-komponen progress bar.

5. **Eskalasi AI Chatbot — Tambah Materi Kustom**  
   - Tab baru "Tambah Materi" di panel LabBot.
   - Guru/murid bisa menambahkan materi biodiesel baru: topik + konten.
   - Chatbot menjawab pertanyaan tentang materi kustom (cek topik/kata kunci).
   - Materi ditandai asal (👨‍🏫 Guru / 👤 Murid), bisa dihapus.
   - Materi tersimpan di local storage, persisten antar-sesi.
   - Fitur tambahan KB: rarity, penyaringan, rumus takaran, konsekuensi.

### 🆕 3 PEMBARUAN LANJUTAN
6. **Login Screen (Nama + NIS)**  
   - Layar login sederhana muncul pada kunjungan pertama atau setelah reset.
   - Murid memasukkan Nama Lengkap dan NIS (Nomor Induk Siswa).
   - Data tersimpan di local storage perangkat, tidak dikirim ke server.
   - Identitas tampil di Dashboard dan pada label botol biodiesel di halaman Hasil Akhir.

7. **Sistem Indeks / ID Biodiesel**  
   - Setiap biodiesel yang berhasil dibuat mendapat ID unik: format `BIO-{NIS}-{nomor urut}-{tahun}`.
   - ID tampil di botol hasil biodiesel dan di riwayat Dashboard.
   - Riwayat semua biodiesel yang pernah dibuat tersimpan dan ditampilkan di Dashboard.

8. **Rarity Maks 99 — "Kesempurnaan Tidak Ada"**  
   - Skor maksimum sistem rarity diubah dari 85 menjadi **99** (bukan 100).
   - Filosofi: tidak ada yang sempurna — selalu ada ruang untuk belajar lebih jauh.
   - Distribusi skor diubah proporsional: 15+25+10+11+11+15+12 = 99 (tambahan: **suhu & waktu reaksi 10 poin**).

### 🔥 3 FITUR TERBARU (UPDATE 2)
9. **Toleransi Error — Lanjut Meski Salah**  
   - Navigasi bebas: murid bisa melanjutkan proses ke tahap berikutnya meski ada kesalahan di tahap sebelumnya.
   - Fitur "lanjutkan meski belum sempurna" dipertahankan selamanya — biodiesel bisa dibuat dengan berbagai kualitas (jelek hingga solusi masa depan).
   - Sistem tidak mem-blok akses tahap berikutnya; setiap kesalahan menurunkan skor rarity akhir, bukan menghentikan proses.

10. **Galeri Biodiesel dengan Filter Rarity**  
   - Halaman baru: **Galeri** yang menampilkan semua biodiesel yang pernah dibuat oleh user.
   - Kartu expandable dengan thumbnail, skor, tier rarity, waktu pembuatan, jalur, parameter proses.
   - Filter berdasarkan tier rarity (SOLUSI MASA DEPAN, INOVATIF, LUAR BIASA, dll).
   - Dashboard menampilkan biodiesel terbaru + tombol "Lihat Galeri Lengkap".

11. **Pengaturan Suhu & Waktu Reaksi (Gate)**  
   - Panel pengaturan suhu dan waktu di halaman Reaksi (Transesterifikasi).
   - Murid **WAJIB** memasukkan suhu (°C) dan waktu (menit) sebelum tombol "Jalankan Reaksi" aktif.
   - Sistem validasi suhu optimal (55–65°C) dan waktu optimal (60–90 menit), tapi menerima nilai di luar range (dengan konsekuensi pada rarity).
   - Konsekuensi dijelaskan real-time: suhu terlalu rendah/tinggi, waktu terlalu singkat/lama → biodiesel tetap terbentuk, kualitas turun.

### 🔥 2 FITUR TERBARU (UPDATE 3)
12. **Sign Out dengan Peringatan Data Hilang**  
   - Tombol "Sign Out" di navbar (desktop & mobile), dengan ikon `LogOut` dari Lucide.
   - Klik Sign Out memicu dialog konfirmasi native browser (`confirm()`) dengan peringatan keras:  
     _"⚠️ PERINGATAN: Jika kamu Sign Out, akun dan semua data praktikum akan HILANG PERMANEN karena website ini tidak memiliki database server. Semua biodiesel yang telah dibuat, riwayat quiz, dan progres akan terhapus. Apakah kamu yakin ingin melanjutkan Sign Out?"_
   - Jika user memilih OK, semua data user (biodiesel history, progres, quiz) dihapus dari localStorage, kembali ke halaman login.

13. **Placeholder Login Diperbaiki**  
   - Placeholder name di halaman Login diubah dari "Budi Santoso" → **"Muhammad Dido Luthfi Lie"**
   - Placeholder NIS diubah dari "12345678" → **"12611529"**

### 🔥 FITUR TERBARU (UPDATE 4) — SISTEM OUTCOME BIODIESEL
14. **10 Kemungkinan Hasil Biodiesel (Outcome System)**  
   - Sistem baru menggantikan sistem matching outcome lama yang kompleks.
   - **3 kategori outcome:**
     - **A. Gagal Langsung (3)**: proses berhenti total  
       - A1: Api Kegedean (suhu >80°C → metanol menguap)
       - A2: Tidak Bercampur (tidak diaduk → reaktan terpisah)
       - A3: Reaksi Beku (suhu <40°C → energi tak cukup)
     - **B. Gagal di Akhir (5)**: proses lanjut, kegagalan terungkap saat hasil  
       - B1: Jadi Sabun (katalis >2%)
       - B2: Reaksi Mati (katalis <0,3%)
       - B3: Minyak Berair (tidak dikeringkan → sabun terbentuk)
       - B4: Konversi Rendah (metanol <4:1 → minyak tidak habis bereaksi)
       - B5: Minyak Tua / FFA Tinggi (FFA >2% + katalis standar → katalis habis dimakan asam)
     - **C. Berhasil (2)**: biodiesel terbentuk dengan skor 0-100  
       - C1: Biodiesel Berhasil (Kualitas Tinggi) — parameter ideal, skor 80-100
       - C2: Biodiesel Berhasil (Kualitas Sedang/Rendah) — ada kekurangan, skor 0-79
   - **Parameter yang dianalisis:** `katalis`, `metanol`, `suhu`, `pengadukan`, `minyakBersih` (penyaringan halus), `minyakKering` (tidak berair), `pencucian` (jumlah kali), `pengeringan`, `ffaTinggi`
   - **Halaman Hasil Akhir menampilkan:**
     - **Outcome Card** (posisi paling atas): menampilkan kode outcome (A1-C2), nama, visual (emoji), penyebab, penjelasan ilmiah, dan solusi perbaikan (jika gagal) atau skor + tier rarity (jika berhasil)
     - **Rarity Card** (hanya muncul jika berhasil): gradien besar dengan tier rarity berdasarkan skor outcome (0-100 dari outcome system → dipetakan ke tier rarity existing)
     - **Rincian Penilaian Rarity** (breakdown 7 komponen praktikum): tetap tampil untuk transparansi keputusan proses
   - **File baru:**
     - `src/data/biodieselOutcome.js` — definisi 10 outcome, `determineOutcome()`, `calculateScore()`, parameter ideal
     - `src/data/biodieselOutcome.test.js` — 7 test case untuk outcome system
     - `OUTCOME_GUIDE.md` — dokumentasi lengkap outcome system untuk developer
   - **Integrasi:**
     - `AppContext.jsx` menambahkan field: `stirring`, `oilDry`, `kohPercentage`, `methanolRatio`, `ffaTinggi`, `washCount`
     - `Methoxide.jsx` menghitung `kohPercentage` dan `methanolRatio` saat validasi takaran
     - `Pencucian.jsx` menghitung `washCount` setiap kali pencucian
     - `Hasil.jsx` memanggil `determineOutcome()` dengan parameter lengkap, menampilkan outcome card + integrasi dengan rarity system

15. **Pemisahan Terpisah pada Jalur 2 Tahap** (UPDATE 6 — halaman sendiri)  
   Jalur **2 tahap** kini dipisah menjadi halaman terpisah, urutan lengkap:
   1. Methoxide
   2. **Halaman Esterifikasi** (katalis asam) — FFA + metanol → ester + air
   3. **Halaman Pemisahan 1** — amati pengendapan, identifikasi lapisan (ester vs air), buang lapisan air + sisa katalis asam lewat keran corong pisah
   4. **Halaman Transesterifikasi** (katalis basa) — terkunci sampai Esterifikasi & Pemisahan 1 selesai
   5. **Halaman Pemisahan (Kedua)** — identifikasi & pisahkan gliserol
   - Jalur **1 tahap** tetap: Methoxide → Transesterifikasi → Pemisahan
   - Daftar langkah (StepBar, Dashboard, Panduan, Hasil) menyesuaikan jalur otomatis (`getSteps(route)`)
   - Nomor tahap di judul halaman dihitung dinamis dari urutan langkah
   - State baru: `estDone`, `estLayerAttempts`, `estSeparated` (semua persisten & direset saat logout)
   - Outcome **B5 (FFA Tinggi)** hanya "diselamatkan" jalur 2 tahap jika `estSeparated = true` (esterifikasi + pemisahan benar-benar dijalankan)
   - Biodiesel tetap terbentuk, namun **kualitas (rarity) turun** akibat keputusan yang kurang tepat.
   - Ini memungkinkan murid mendapatkan biodiesel dengan **semua jenis rarity** (dari JELEK 🥴 hingga SOLUSI MASA DEPAN 🌌).
   - Cocok untuk pembelajaran: murid bisa melihat konsekuensi langsung dari kesalahan prosedural.

10. **Pengaturan Suhu & Waktu Reaksi + Konsekuensi**  
   - Murid mengatur **suhu (°C)** dan **waktu (menit)** sebelum menjalankan reaksi transesterifikasi.
   - Rentang optimal: **55–65°C** dan **60–90 menit** (bersifat edukatif, ikuti SOP guru untuk praktikum nyata).
   - **Konsekuensi suhu terlalu rendah**: reaksi lambat & tidak tuntas, biodiesel kental.
   - **Konsekuensi suhu terlalu tinggi**: metanol menguap (titik didih 64,7°C), yield turun drastis, berbahaya (uap mudah terbakar).
   - **Konsekuensi waktu terlalu singkat**: konversi rendah, banyak minyak tidak terkonversi.
   - **Konsekuensi waktu terlalu lama**: reaksi balik (saponifikasi) → sabun meningkat, emulsi saat pencucian.
   - Suhu & waktu mempengaruhi **skor rarity** (10 poin dari total 99).
   - **WAJIB diisi sebelum reaksi bisa berjalan** — reaksi tidak bisa dimulai tanpa pengaturan suhu & waktu.

11. **Galeri Biodiesel**  
   - Halaman baru: **Galeri** menyimpan koleksi semua biodiesel yang pernah dibuat.
   - Setiap kartu biodiesel menampilkan: ID, emoji tier, skor, tanggal, jalur proses, FFA, volume, suhu, waktu.
   - Fitur **expand detail**: lihat rincian scoring per-komponen (penyaringan, takaran, suhu/waktu, lapisan, pencucian, pengeringan).
   - **Filter by rarity tier**: tampilkan hanya biodiesel dengan tier tertentu (SOLUSI MASA DEPAN, INOVATIF, dst).
   - Riwayat biodiesel dipindahkan dari Dashboard ke Galeri (Dashboard hanya menampilkan biodiesel terakhir + link ke Galeri).
   - Galeri bisa diakses via navbar: **Beranda | Dashboard | Galeri | Petunjuk**.

### ⚡ FITUR UPDATE 3 (TERBARU!)
12. **Sign Out dengan Peringatan**  
   - Tombol **Sign Out** di navbar (desktop & mobile).
   - Peringatan: "⚠️ Semua data akan HILANG PERMANEN karena website tidak punya database."
   - Konfirmasi 2x sebelum logout → semua biodiesel, quiz, progres direset.

13. **Biodiesel Outcome System (10 Kemungkinan Dasar)**  
   - Sistem baru untuk menentukan hasil biodiesel berdasarkan parameter proses.
   - **Alur**: Pemain atur parameter → jalankan proses tahap demi tahap → sistem evaluasi hasil akhir.
   
   **Parameter yang dievaluasi:**
   - Katalis (0,5-1,5% ideal)
   - Metanol (rasio 6:1 ideal)
   - Suhu (55-65°C ideal)
   - Pengadukan (wajib)
   - Minyak bersih (disaring halus)
   - Minyak kering (tidak berair)
   - Pencucian (3-4 kali ideal)
   - Pengeringan (wajib)

   **10 Kemungkinan Hasil:**
   
   **A. Gagal Langsung (Proses Berhenti)** — Pemain langsung diberi tahu penyebab & solusi:
   1. **Api Kegedean** (>80°C): Metanol menguap, berisiko meledak 🔥
   2. **Tidak Bercampur** (tidak diaduk): Minyak & metanol pisah, reaksi tidak jalan 🚫
   3. **Reaksi Beku** (<40°C): Energi tidak cukup, reaksi tidak jalan 🧊

   **B. Gagal di Akhir** — Proses lanjut, kegagalan terungkap saat hasil keluar:
   4. **Jadi Sabun** (katalis >2%): Minyak jadi gel sabun, bukan biodiesel 🧼
   5. **Reaksi Mati** (katalis <0,3%): Minyak tidak berubah 😴
   6. **Minyak Berair** (tidak dikeringkan): Air bikin sabun 💧
   7. **Konversi Rendah** (metanol <4:1): Minyak tidak habis bereaksi 📉
   8. **Minyak Tua** (FFA tinggi): Asam lemak habiskan katalis → sabun 🛢️

   **C. Berhasil** — Biodiesel terbentuk dengan skor kualitas 0-100:
   9. **Kualitas Tinggi** (80-100): Semua parameter ideal ✨
   10. **Kualitas Sedang/Rendah** (0-79): Ada kekurangan (metanol kurang, suhu tidak pas, tidak dicuci, dll) ⚠️

   **Sistem Scoring (hanya untuk berhasil):**
   - Bobot: Metanol (20), Katalis (15), Suhu (15), Minyak Kering (15), Pencucian (15), Pengeringan (10), Minyak Bersih (10)
   - Skor 0-100 dihitung dari seberapa dekat parameter dengan ideal
   - Skor ini kemudian dipetakan ke sistem rarity yang sudah ada

   **Prioritas Pengecekan:**
   1. Gagal langsung (prioritas tertinggi)
   2. Gagal di akhir
   3. Berhasil dengan skor

   **File:** `src/data/biodieselOutcome.js`
   - Fungsi `determineOutcome(params)` → return outcome dengan detail
   - Fungsi `calculateScore(params)` → return skor 0-100
   - Mudah ditambah outcome baru (tinggal tambah ke array)

---

## 📂 Struktur Alur Praktikum

**START** → APD → Alat & Bahan → Input & Analisis Minyak (FFA) → Keputusan jalur (1 tahap / 2 tahap: esterifikasi + transesterifikasi) → **Penyaringan Minyak (BARU)** → **Methoxide (input volume + rumus + validasi takaran)** → Reaksi → Pemisahan Gliserol/Biodiesel → Pencucian → Pengeringan → **Hasil + Rarity System (BARU)** → Quiz (5 soal, skala 0–100) → FINISH.

**11 tahapan + quiz** (sebelumnya 10 tahapan; +1 penyaringan).

---

## 🎓 Untuk Guru

- **Ambang FFA dapat diatur** lewat panel "Pengaturan Guru" di halaman Analisis Minyak (default 2%). Sesuaikan dengan SOP praktikum sekolah.
- **Rumus takaran bersifat edukatif** (20% volume metanol, 1% massa KOH) — bukan SOP universal. Angka aktual wajib mengikuti protokol laboratorium yang divalidasi.
- **Tambah materi kustom** untuk memperkaya KB chatbot sesuai kurikulum lokal.
- **Rarity system** memotivasi murid mencapai skor sempurna dengan keputusan tepat di setiap tahap.

---

## 🧪 Teknologi

- **React 19** + **Vite 7** (HMR)
- **Framer Motion 12** (animasi smooth)
- **Tailwind CSS 4** (styling modern)
- **React Flow / XYFlow** (flowchart interaktif)
- **Lucide React** (ikon)
- State management: React Context API + local storage persisten

---

## 🛠️ Instalasi & Development

```bash
npm install
npm run dev      # Dev server: http://localhost:5173
npm run build    # Build produksi ke folder dist/
npm run preview  # Preview build produksi
```

---

## 📜 Catatan Penting — DISCLAIMER

**Simulasi ini bersifat EDUKATIF dan TIDAK BOLEH dianggap instruksi eksperimen nyata.**  
Praktikum pembuatan biodiesel nyata:
- Hanya dilakukan di laboratorium dengan **pengawasan guru** dan **SOP keselamatan**.
- Metanol **TOKSIK & MUDAH TERBAKAR**, KOH **KOROSIF**. APD wajib lengkap.
- Parameter (takaran, suhu, waktu, peralatan) wajib mengikuti **protokol yang telah divalidasi**.
- Angka-angka dalam simulasi (rasio molar, persentase katalis, toleransi) hanyalah **contoh literatur umum**, bukan standar universal.

Sekolah wajib menyesuaikan ambang FFA, rumus takaran, dan keputusan jalur dengan SOP masing-masing.

---

## 👥 Kelompok 11 — PIPAS 2026 (SMK)

Praktikum virtual ini dibangun untuk pembelajaran algoritma keputusan proses pembuatan biodiesel dari minyak jelantah.  
*Biodiesel: mengubah limbah dapur menjadi energi terbarukan!* 🌱🔋

---

## 📄 Lisensi

Proyek ini dibuat untuk tujuan pendidikan. Silakan sesuaikan SOP dengan kebijakan sekolah masing-masing.
