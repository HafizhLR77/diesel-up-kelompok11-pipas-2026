# DIESEL-UP — Virtual Laboratory Biodiesel

Simulasi algoritma proses pembuatan biodiesel dari minyak jelantah — media pembelajaran praktikum berbasis algoritma untuk siswa SMK kelas X.

## Menjalankan

```bash
npm install      # sekali saja
npm run dev      # mode pengembangan → http://localhost:5173
npm run build    # build produksi ke dist/
npm run preview  # pratinjau build produksi → http://localhost:4173
```

## Alur Praktikum

START → APD → Alat & Bahan → Input & Analisis Minyak (FFA) → Keputusan jalur
(1 tahap / 2 tahap: esterifikasi + transesterifikasi) → Methoxide → Reaksi →
Pemisahan Gliserol/Biodiesel → Pencucian → Pengeringan → Hasil → Quiz (5 soal, skala 0–100) → FINISH.

## Teknologi

- React 19 + Vite 7
- Tailwind CSS v4
- Framer Motion (animasi)
- Lucide Icons
- @xyflow/react (flowchart algoritma)
- LabBot: chatbot asisten berbasis basis pengetahuan lokal

## Fitur Inti

1. **Decision system otomatis** — input FFA & karakteristik minyak menentukan jalur proses. Ambang FFA dapat diatur guru/administrator (default 2%, contoh literatur; wajib disesuaikan SOP sekolah).
2. **Simulasi laboratorium interaktif** — animasi methoxide, reaksi (1/2 tahap), pemisahan corong pisah dengan identifikasi lapisan, pencucian (dampak emulsi), pengeringan.
3. **Quiz & penilaian otomatis** — 5 soal PG + pembahasan, nilai 0–100, predikat, riwayat, dashboard progres.
4. **Flowchart algoritma** — simbol standar (oval, persegi, jajar genjang, belah ketupat) menyesuaikan hasil keputusan.

## Catatan Keselamatan

Metanol bersifat toksik dan mudah terbakar; KOH korosif. Simulasi ini adalah media belajar konsep, bukan instruksi eksperimen. Praktikum nyata hanya boleh dilakukan di bawah pengawasan guru dengan SOP dan fasilitas keselamatan laboratorium.

## Uji

- Smoke test SSR semua halaman (`ssr-entry.js` + `vite build --ssr`): seluruh halaman render tanpa error.
- Uji logika keputusan FFA, chatbot, dan struktur quiz: lulus semua.
