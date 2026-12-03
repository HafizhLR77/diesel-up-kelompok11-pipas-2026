import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, GitBranch, Network, ListChecks, Award, ChevronRight, Sparkles, Gem, AlertCircle, CheckCircle } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, Page, InfoBox, StepFooter, Button } from '../components/ui.jsx';
import { computeRarity, RARITY_TIERS, tierForScore } from '../data/rarity.js';
import { determineOutcome } from '../data/biodieselOutcome.js';

const STEP_DETAIL = {
  apd: 'Seluruh APD dikenakan dan diperiksa sistem.',
  alat: 'Semua alat dan bahan dikonfirmasi tersedia.',
  analisis: 'Karakteristik minyak dianalisis; jalur proses ditentukan.',
  penyaringan: 'Minyak disaring; volume minyak ditentukan.',
  methoxide: 'Methoxide terbentuk (takaran divalidasi).',
  esterifikasi: 'Esterifikasi katalis asam menurunkan FFA — lapisan air terbentuk.',
  pemisahan1: 'Lapisan air + sisa katalis asam dibuang lewat corong pisah.',
  reaksi: 'Transesterifikasi katalis basa tuntas — biodiesel mentah + gliserol terbentuk.',
  pemisahan: 'Lapisan biodiesel dan gliserol diidentifikasi & dipisahkan (pemisahan kedua).',
  pencucian: 'Pencucian lembut berhasil; air pencuci dibuang.',
  pengeringan: 'Sisa air diuapkan hingga biodiesel kering.',
};

export default function Hasil() {
  const { goTo, route, done, oil, settings, completeStep, showToast, process, saveBiodiesel, biodieselHistory, user, steps } = useApp();
  const stepNo = steps.findIndex((s) => s.path === 'hasil') + 1 || 10;

  // Build params untuk determineOutcome — TIDAK pakai fallback agar terlihat jika ada yang belum diisi
  const outcomeParams = {
    katalis: process.kohPercentage !== null ? process.kohPercentage : 1.0, // % dari massa minyak
    metanol: process.methanolRatio !== null ? process.methanolRatio : 6.0, // rasio molar
    suhu: process.reactionTemp ? parseFloat(process.reactionTemp) : 60, // dari reaksi
    waktu: process.reactionTime ? parseFloat(process.reactionTime) : 60, // dari reaksi
    pengadukan: process.stirring !== false, // set di Reaksi, default true
    minyakBersih: process.filterQuality === 'halus', // dari Penyaringan
    minyakKering: oil?.air !== 'berair', // dari Analisis (oil.air)
    pencucian: process.washCount >= 1 ? process.washCount : 0, // dari Pencucian (0 jika belum cuci)
    pencucianGentle: process.washGentle !== false, // dari Pencucian (rough = emulsi)
    identifikasiLapisan: process.layerCorrectAttempts >= 1 ? process.layerCorrectAttempts : 0, // dari Pemisahan
    pengeringan: process.dried === true, // dari Pengeringan
    // FFA tinggi hanya "berbahaya" jika jalur 2-tahap TIDAK ditempuh
    // (esterifikasi tahap 1 sudah menurunkan FFA sebelum transesterifikasi).
    // Jalur 2 tahap hanya dihitung "menyelamatkan" jika pemisahan air hasil
    // esterifikasi benar-benar sudah dilakukan (bukan cuma dipilih routenya).
    ffaTinggi: process.ffaTinggi === true && !(route === '2-tahap' && process.estSeparated === true),
  };

  // Determine outcome
  const outcome = determineOutcome(outcomeParams);

  // Hitung rarity (tanpa quiz)
  const { score: rarityScore, parts: rarityParts, tier } = computeRarity(process, route);

  // Jika berhasil, map skor outcome ke rarity tier
  const finalScore = outcome.skor !== null ? outcome.skor : rarityScore;
  const finalTier = outcome.skor !== null ? tierForScore(outcome.skor) : tier;

  // Tandai tahap hasil selesai saat halaman dibuka setelah pengeringan
  // DAN simpan ke biodiesel history (hanya sekali per sesi)
  const hasSaved = React.useRef(false);
  React.useEffect(() => {
    if (!hasSaved.current) {
      hasSaved.current = true;
      completeStep('hasil');
      saveBiodiesel({ score: finalScore, tier: finalTier, parts: rarityParts });
    }
  }, []);

  return (
    <Page title={`Tahap ${stepNo} — Hasil Akhir Biodiesel`} subtitle="Seluruh tahapan praktikum virtual telah kamu selesaikan." icon={<Trophy size={22} />}>
      
      {/* ===== OUTCOME CARD (BARU!) ===== */}
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 120, delay: 0.1 }}>
        <Card className={`mb-6 p-6 border-4 ${outcome.kategori === 'gagal-langsung' ? 'bg-red-50 border-red-400' : outcome.kategori === 'gagal-akhir' ? 'bg-orange-50 border-orange-400' : 'bg-green-50 border-green-400'}`}>
          <div className="flex items-center gap-3 mb-3">
            {outcome.kategori === 'gagal-langsung' && <AlertCircle size={28} className="text-red-600" />}
            {outcome.kategori === 'gagal-akhir' && <AlertCircle size={28} className="text-orange-600" />}
            {outcome.kategori === 'berhasil' && <CheckCircle size={28} className="text-green-600" />}
            <div>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-wide">Hasil Proses: {outcome.code}</p>
              <h3 className={`text-2xl font-extrabold ${outcome.kategori === 'gagal-langsung' ? 'text-red-800' : outcome.kategori === 'gagal-akhir' ? 'text-orange-800' : 'text-green-800'}`}>
                {outcome.name}
              </h3>
            </div>
          </div>
          
          <div className="mb-3">
            <p className="text-3xl mb-2">{outcome.visual}</p>
            {outcome.penyebab && <p className="text-sm font-bold text-slate-700 mb-1">🔍 Penyebab: <span className="font-normal">{outcome.penyebab}</span></p>}
            <p className="text-sm text-slate-700"><b>Penjelasan:</b> {outcome.penjelasan}</p>
          </div>

          {outcome.kategori !== 'berhasil' && outcome.solusi && (
            <InfoBox type="warn" title="💡 Solusi Perbaikan">
              {outcome.solusi}
            </InfoBox>
          )}

          {outcome.kategori === 'berhasil' && outcome.skor !== null && (
            <div className="grid sm:grid-cols-2 gap-3 mt-4">
              <div className="bg-white rounded-xl p-3 border-2 border-green-200">
                <p className="text-xs font-bold text-slate-500 uppercase">Skor Biodiesel</p>
                <p className="text-4xl font-extrabold text-green-700">{outcome.skor}</p>
                <p className="text-[10px] text-slate-500">dari 100 (kualitas proses)</p>
              </div>
              <div className={`rounded-xl p-3 border-2 bg-gradient-to-r ${finalTier.color}`}>
                <p className="text-xs font-bold text-white/90 uppercase">Rarity Biodiesel</p>
                <p className="text-2xl font-extrabold text-white drop-shadow flex items-center gap-2">{finalTier.emoji} {finalTier.name}</p>
                <p className="text-[10px] text-white/80">{finalTier.desc.substring(0, 60)}...</p>
              </div>
            </div>
          )}
        </Card>
      </motion.div>

      {/* ===== RARITY CARD ===== */}
      {outcome.kategori === 'berhasil' && (
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}>
          <Card className={`mb-6 p-6 bg-gradient-to-r ${finalTier.color} border-4 border-white shadow-2xl relative overflow-hidden`}>
            {/* Sparkles dekoratif */}
            <div className="absolute top-2 right-4 opacity-20 text-7xl select-none pointer-events-none" aria-hidden>✨</div>
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <div className="text-center min-w-[100px]">
                <div className="text-6xl">{finalTier.emoji}</div>
                <p className="text-xs font-bold text-white/80 mt-1 uppercase tracking-wide">Jenis Biodiesel</p>
                <div className="mt-2 bg-white/25 backdrop-blur rounded-xl px-3 py-1">
                  <p className={`text-lg font-extrabold ${finalTier.text} drop-shadow`}>{finalTier.name}</p>
                </div>
              </div>
              <div className="flex-1">
                <p className="text-white font-extrabold text-2xl drop-shadow">{finalTier.desc}</p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="bg-white/30 rounded-xl px-5 py-2 text-center">
                    <p className="text-3xl font-extrabold text-white drop-shadow">{finalScore}</p>
                    <p className="text-[10px] text-white/80 font-bold">SKOR TOTAL</p>
                  </div>
                  <div className="flex-1 space-y-1">
                    {RARITY_TIERS.map((t) => (
                      <div key={t.name} className="flex items-center gap-1.5">
                        <div className={`h-1.5 rounded-full flex-1 ${finalScore >= t.min ? `bg-gradient-to-r ${t.color}` : 'bg-white/20'}`} />
                        <span className="text-[9px] font-bold text-white/70 w-20 shrink-0 truncate">{t.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* ===== RINCIAN SKOR ===== */}
      {outcome.kategori === 'berhasil' && (
        <Card className="mb-6 p-5">
          <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2 text-sm">
            <Gem size={16} className="text-purple-500" /> Rincian Penilaian Rarity (dari keputusan praktikum)
          </h3>
          <div className="space-y-2">
            {rarityParts.map((p) => (
              <div key={p.label} className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex justify-between text-xs mb-0.5">
                    <span className="font-semibold text-slate-700">{p.label}</span>
                    <span className="font-bold text-green-700">{p.score}/{p.max}</span>
                  </div>
                  <div className="h-2 bg-green-50 rounded-full overflow-hidden border border-green-100">
                    <div
                      className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all"
                      style={{ width: `${(p.score / p.max) * 100}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-0.5">{p.note}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* ===== PARAMETER DETAIL — selalu tampil, terlepas gagal/berhasil ===== */}
      <Card className="mb-6 p-5">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2 text-sm">
          <ListChecks size={16} className="text-blue-500" /> Bagaimana Keputusanmu Mempengaruhi Hasil
        </h3>
        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          {/* Minyak */}
          <div className={`rounded-xl p-3 border-2 ${outcomeParams.minyakBersih ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'}`}>
            <p className="font-bold text-slate-700 mb-1">🫙 Penyaringan Minyak</p>
            <p><b>Pilihan:</b> {process.filterQuality === 'halus' ? 'Saringan Halus' : process.filterQuality === 'sedang' ? 'Saringan Sedang' : process.filterQuality === 'kasar' ? 'Saringan Kasar' : 'Tidak disaring'}</p>
            <p><b>Efek:</b> {outcomeParams.minyakBersih ? '✓ Minyak bersih, reaksi efisien' : '✗ Partikel menyebabkan katalis terbuang'}</p>
          </div>
          {/* Air minyak */}
          <div className={`rounded-xl p-3 border-2 ${outcomeParams.minyakKering ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <p className="font-bold text-slate-700 mb-1">💧 Kandungan Air Minyak</p>
            <p><b>Kondisi:</b> {oil?.air === 'berair' ? 'Minyak Berair' : 'Minyak Kering'}</p>
            <p><b>Efek:</b> {outcomeParams.minyakKering ? '✓ Aman, tidak ada sabunifikasi dari air' : '✗ Air → pembentukan sabun → kualitas buruk (B3)'}</p>
          </div>
          {/* Katalis */}
          <div className={`rounded-xl p-3 border-2 ${outcomeParams.katalis >= 0.5 && outcomeParams.katalis <= 1.5 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <p className="font-bold text-slate-700 mb-1">⚗️ Takaran KOH (Katalis)</p>
            <p><b>Nilai:</b> {process.kohPercentage !== null ? `${process.kohPercentage.toFixed(2)}% dari massa minyak` : 'Belum diatur (pakai default 1%)'}</p>
            <p><b>Ideal:</b> 0,5–1,5% | <b>Efek:</b> {outcomeParams.katalis > 2 ? '✗ Terlalu banyak → sabun (B1)' : outcomeParams.katalis < 0.3 ? '✗ Terlalu sedikit → reaksi mati (B2)' : '✓ Dalam rentang aman'}</p>
          </div>
          {/* Metanol */}
          <div className={`rounded-xl p-3 border-2 ${outcomeParams.metanol >= 5.5 && outcomeParams.metanol <= 6.5 ? 'bg-green-50 border-green-200' : outcomeParams.metanol < 4 ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'}`}>
            <p className="font-bold text-slate-700 mb-1">🧪 Rasio Metanol</p>
            <p><b>Nilai:</b> {process.methanolRatio !== null ? `${process.methanolRatio.toFixed(1)}:1 (molar)` : 'Belum diatur (pakai default 6:1)'}</p>
            <p><b>Ideal:</b> 5,5–6,5:1 | <b>Efek:</b> {outcomeParams.metanol < 4 ? '✗ Terlalu sedikit → konversi rendah (B4)' : outcomeParams.metanol > 7 ? '⚠ Berlebih → titik nyala turun' : '✓ Dalam rentang aman'}</p>
          </div>
          {/* Suhu */}
          <div className={`rounded-xl p-3 border-2 ${outcomeParams.suhu >= 55 && outcomeParams.suhu <= 65 ? 'bg-green-50 border-green-200' : outcomeParams.suhu > 80 || outcomeParams.suhu < 40 ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'}`}>
            <p className="font-bold text-slate-700 mb-1">🌡️ Suhu Reaksi</p>
            <p><b>Nilai:</b> {process.reactionTemp ? `${process.reactionTemp}°C` : 'Belum diatur (default 60°C)'}</p>
            <p><b>Ideal:</b> 55–65°C | <b>Efek:</b> {outcomeParams.suhu > 80 ? '✗ Metanol menguap → gagal (A1)' : outcomeParams.suhu < 40 ? '✗ Reaksi beku → gagal (A3)' : outcomeParams.suhu >= 55 && outcomeParams.suhu <= 65 ? '✓ Optimal' : '⚠ Kurang optimal'}</p>
          </div>
          {/* Waktu */}
          <div className={`rounded-xl p-3 border-2 ${outcomeParams.waktu >= 60 && outcomeParams.waktu <= 90 ? 'bg-green-50 border-green-200' : outcomeParams.waktu < 30 ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'}`}>
            <p className="font-bold text-slate-700 mb-1">⏱️ Waktu Reaksi</p>
            <p><b>Nilai:</b> {process.reactionTime ? `${process.reactionTime} menit` : 'Belum diatur (default 60 menit)'}</p>
            <p><b>Ideal:</b> 60–90 menit | <b>Efek:</b> {outcomeParams.waktu < 30 ? '✗ Terlalu singkat → konversi rendah (B4)' : outcomeParams.waktu > 90 ? '⚠ Terlalu lama → reaksi balik/sabun' : outcomeParams.waktu >= 60 ? '✓ Optimal' : '⚠ Kurang optimal'}</p>
          </div>
          {/* Identifikasi lapisan */}
          <div className={`rounded-xl p-3 border-2 ${outcomeParams.identifikasiLapisan === 1 ? 'bg-green-50 border-green-200' : outcomeParams.identifikasiLapisan >= 1 ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200'}`}>
            <p className="font-bold text-slate-700 mb-1">🧫 Identifikasi Lapisan (Pemisahan)</p>
            <p><b>Benar pada percobaan ke:</b> {outcomeParams.identifikasiLapisan >= 1 ? outcomeParams.identifikasiLapisan : 'belum diidentifikasi'}</p>
            <p><b>Efek:</b> {outcomeParams.identifikasiLapisan === 1 ? '✓ Langsung benar — gliserol terpisah bersih' : outcomeParams.identifikasiLapisan >= 1 ? `⚠ Salah ${outcomeParams.identifikasiLapisan - 1}x — sebagian gliserol terbawa` : '✗ Lapisan tidak diidentifikasi — gliserol bercampur biodiesel'}</p>
          </div>
          {/* Pengadukan */}
          <div className={`rounded-xl p-3 border-2 ${outcomeParams.pengadukan ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <p className="font-bold text-slate-700 mb-1">🧲 Pengadukan (Stirrer)</p>
            <p><b>Status:</b> {outcomeParams.pengadukan ? 'Aktif' : 'Tidak Aktif'}</p>
            <p><b>Efek:</b> {outcomeParams.pengadukan ? '✓ Minyak & metanol tercampur merata' : '✗ Reaktan terpisah → tidak bercampur → gagal (A2)'}</p>
          </div>
          {/* Pencucian */}
          <div className={`rounded-xl p-3 border-2 ${outcomeParams.pencucian >= 3 && outcomeParams.pencucianGentle !== false ? 'bg-green-50 border-green-200' : outcomeParams.pencucian >= 1 ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200'}`}>
            <p className="font-bold text-slate-700 mb-1">🫧 Pencucian</p>
            <p><b>Jumlah:</b> {outcomeParams.pencucian}x | <b>Teknik:</b> {process.washGentle === true ? '✓ Lembut' : process.washGentle === false ? '✗ Kasar (emulsi!)' : 'Belum dilakukan'}</p>
            <p><b>Ideal:</b> 3–4x lembut | <b>Efek:</b> {outcomeParams.pencucian >= 3 && process.washGentle !== false ? '✓ Katalis, sabun, metanol terangkat bersih' : process.washGentle === false ? '✗ Emulsi terbentuk → biodiesel terkontaminasi sabun' : outcomeParams.pencucian >= 1 ? '⚠ Kurang bersih, pengotor masih ada' : '✗ Tidak dicuci → kualitas buruk'}</p>
          </div>
          {/* Pengeringan */}
          <div className={`rounded-xl p-3 border-2 ${outcomeParams.pengeringan ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <p className="font-bold text-slate-700 mb-1">💨 Pengeringan</p>
            <p><b>Status:</b> {outcomeParams.pengeringan ? 'Selesai dikeringkan' : 'Belum dikeringkan'}</p>
            <p><b>Efek:</b> {outcomeParams.pengeringan ? '✓ Biodiesel jernih, bebas air' : '✗ Biodiesel keruh, mudah terkontaminasi'}</p>
          </div>
          {/* Pemisahan 1 (jalur 2 tahap) */}
          {route === '2-tahap' && (
            <div className={`rounded-xl p-3 border-2 ${process.estSeparated === true ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
              <p className="font-bold text-slate-700 mb-1">🫗 Pemisahan 1 (Air Hasil Esterifikasi)</p>
              <p><b>Status:</b> {process.estSeparated === true ? '✓ Lapisan air dibuang sebelum transesterifikasi' : '✗ Tidak dilakukan'}</p>
              <p><b>Efek:</b> {process.estSeparated === true ? 'Katalis basa bekerja tanpa gangguan air/asam — FFA rendah aman (B5 tidak aktif)' : 'Air + sisa asam masuk reaksi basa → sabun terbentuk (B5 aktif)'}</p>
            </div>
          )}
          {/* FFA */}
          {process.ffaTinggi === true && (
            <div className={`rounded-xl p-3 border-2 sm:col-span-2 ${route === '2-tahap' ? 'bg-green-50 border-green-200' : 'bg-orange-50 border-orange-200'}`}>
              <p className="font-bold text-slate-700 mb-1">{route === '2-tahap' ? '✅ FFA Tinggi — Ditangani dengan Jalur 2 Tahap' : '⚠️ FFA Tinggi (dari Analisis Minyak)'}</p>
              <p><b>FFA minyak:</b> {oil?.ffa}% — melebihi ambang {settings?.ffaThreshold}%</p>
              <p><b>Efek:</b> {route === '2-tahap'
                ? 'Karena kamu memilih jalur 2 tahap, esterifikasi (katalis asam) sudah menurunkan FFA sebelum transesterifikasi — katalis basa aman dari saponifikasi. ✓'
                : 'Minyak jelantah FFA tinggi tanpa esterifikasi membutuhkan katalis ekstra. Jika tidak, katalis habis bereaksi dengan FFA → sabun terbentuk sebelum biodiesel (B5)'}</p>
            </div>
          )}
        </div>
      </Card>

      <div className="grid md:grid-cols-3 gap-5">
        {/* BOTOL */}
        <Card className="p-6 flex flex-col items-center bg-gradient-to-b from-green-50 to-amber-50/50">
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 120, delay: 0.3 }}>
            <svg width="130" height="180" viewBox="0 0 130 180">
              <rect x="48" y="4" width="34" height="18" rx="4" fill="#166534" />
              <rect x="52" y="18" width="10" height="14" fill="#94a3b8" />
              <rect x="68" y="18" width="10" height="14" fill="#94a3b8" />
              <path d="M40 32 h50 v110 a16 16 0 0 1-16 16 h-18 a16 16 0 0 1-16-16 z"
                fill="rgba(255,255,255,0.5)" stroke="#166534" strokeWidth="3" />
              <clipPath id="bottle"><path d="M43 35 h44 v107 a13 13 0 0 1-13 13 h-18 a13 13 0 0 1-13-13 z" /></clipPath>
              <g clipPath="url(#bottle)">
                <rect x="41" y="55" width="50" height="100" fill={outcome.kategori === 'berhasil' ? '#facc15' : '#94a3b8'} opacity="0.45" />
                <rect x="41" y="55" width="50" height="100" fill={outcome.kategori === 'berhasil' ? '#86efac' : '#fca5a5'} opacity="0.5" />
              </g>
              <rect x="46" y="80" width="38" height="30" rx="4" fill="#fff" stroke="#166534" strokeWidth="1.5" />
              <text x="65" y="93" fontSize="9" fontWeight="bold" fill="#166534" textAnchor="middle">BIODIESEL</text>
              <text x="65" y="104" fontSize="7" fill="#4d7c0f" textAnchor="middle">{outcome.kategori === 'berhasil' ? finalTier.name : outcome.code}</text>
            </svg>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className={`mt-3 bg-gradient-to-r ${outcome.kategori === 'berhasil' ? finalTier.color : 'from-red-400 to-red-600'} text-white text-xs font-bold px-4 py-1.5 rounded-full shadow flex items-center gap-1.5`}>
            <Award size={14} /> {outcome.kategori === 'berhasil' ? `${finalTier.name} — ${finalTier.emoji}` : `${outcome.name}`}
          </motion.div>
          {/* Biodiesel ID */}
          {biodieselHistory.length > 0 && (
            <div className="mt-3 bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-center w-full">
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">ID Biodiesel</p>
              <p className="text-xs font-extrabold text-green-800 font-mono mt-0.5">{biodieselHistory.at(-1).id}</p>
              {user && <p className="text-[10px] text-slate-500 mt-0.5">{user.name} · NIS {user.nis}</p>}
            </div>
          )}
          <p className="text-[11px] text-slate-500 mt-2 text-center">Biodiesel hasil minyak jelantah melalui jalur {route === '2-tahap' ? '2 tahap' : '1 tahap'}.</p>
        </Card>

        {/* RINGKASAN */}
        <Card className="p-5 md:col-span-2">
          <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2"><ListChecks size={18} className="text-green-600" /> Ringkasan & Checklist Tahapan</h3>
          <div className="mb-4 rounded-xl border-2 border-sky-300 bg-sky-50 p-3 flex items-center gap-3">
            <GitBranch size={22} className="text-sky-600" />
            <div className="text-sm">
              <b>Jalur yang digunakan: {route === '2-tahap' ? 'TRANSESTERIFIKASI 2 TAHAP' : 'TRANSESTERIFIKASI 1 TAHAP'}</b>
              <p className="text-xs text-slate-600">
                FFA input: <b>{oil.ffa}%</b> • ambang SOP: <b>{settings.ffaThreshold}%</b> → {route === '2-tahap' ? 'melebihi ambang, perlu esterifikasi dulu' : 'memenuhi batas proses basa langsung'}.
              </p>
            </div>
          </div>
          <ul className="space-y-2">
            {steps.filter((s) => s.id !== 'quiz').map((s) => (
              <li key={s.id} className="flex items-start gap-2.5 text-sm">
                <span className="w-5 h-5 mt-0.5 shrink-0 rounded-full bg-green-500 text-white flex items-center justify-center text-[11px]">✓</span>
                <div>
                  <b className="text-green-900">{s.label}</b>
                  <span className="text-slate-500"> — {STEP_DETAIL[s.id]}</span>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* KESIMPULAN */}
      <Card className="mt-5 p-6">
        <h3 className="font-bold text-green-900 mb-2 flex items-center gap-2"><Award size={18} className="text-amber-500" /> Kesimpulan Proses</h3>
        <p className="text-sm text-slate-700 leading-relaxed">
          Minyak jelantah dengan FFA {oil.ffa}% diproses melalui jalur <b>{route === '2-tahap' ? 'dua tahap: esterifikasi (katalis asam) menurunkan FFA, lalu transesterifikasi' : 'satu tahap: transesterifikasi langsung dengan katalis basa'}</b>.
          Methoxide (metanol + KOH) memecah trigliserida menjadi metil ester dan gliserol. Gliserol dipisahkan lewat corong pisah
          (prinsip beda densitas), biodiesel dicuci dengan air hangat untuk mengangkat sisa katalis, sabun, dan metanol, lalu
          dikeringkan agar bebas air. <b>Hasil: {outcome.name} ({outcome.visual})</b> {outcome.kategori === 'berhasil' && <span>dengan skor <b>{outcome.skor}/100</b> yang setara dengan rarity <b>{finalTier.name} ({finalTier.emoji})</b></span>}.
        </p>
      </Card>

      <div className="mt-5">
        <InfoBox type="info" title="Simulasi edukatif">
          <p className="text-sm">
            <b>Sistem outcome</b> menentukan 10 kemungkinan hasil biodiesel berdasarkan parameter proses (suhu, takaran, pencucian, dll). Kategori: 
            <b> Gagal Langsung</b> (3 skenario), <b>Gagal di Akhir</b> (5 skenario), dan <b>Berhasil</b> (2 skenario dengan skor 0-100).
          </p>
          <p className="text-sm mt-2">
            <b>Rarity biodiesel</b> dinilai murni dari keputusan praktikum (penyaringan, takaran, teknik pencucian, dll) — skor maksimal <b>99 poin</b> (tidak ada yang sempurna 100).
          </p>
          <p className="text-sm mt-2">
            <b>Nilai quiz</b> (5 soal PG) berdiri sendiri dengan skala 0–100 dan predikat tersendiri. Quiz mengukur pemahaman teori, sedangkan rarity mengukur kualitas keputusan proses.
          </p>
          <p className="text-xs text-slate-600 mt-2">
            Seluruh parameter nyata (takaran, suhu, waktu) tetap mengikuti SOP laboratorium yang divalidasi guru.
          </p>
        </InfoBox>
      </div>

      <div className="mt-6 flex flex-wrap gap-3 justify-center">
        <Button variant="secondary" onClick={() => goTo('flowchart', { force: true })}>
          <Network size={18} /> Lihat Diagram Algoritma
        </Button>
        <Button onClick={() => goTo('quiz')}>
          Lanjut ke Quiz Evaluasi <ChevronRight size={18} />
        </Button>
      </div>
    </Page>
  );
}
