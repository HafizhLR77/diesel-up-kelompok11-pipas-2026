import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Repeat, Thermometer, Magnet, ArrowDown, Play, CheckCircle2, Flame, Info, Clock, AlertTriangle } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, Page, InfoBox, StepFooter, Button, Modal } from '../components/ui.jsx';
import { validateReaction, TEMP_OPTIMAL, TIME_OPTIMAL } from '../data/rarity.js';

const L = ({ t }) => <div className="flex justify-center"><span className="text-green-600">↓</span></div>;

// ============ PANEL PEMISAHAN PERTAMA (air hasil esterifikasi) ============
function PemisahanAwal({ observed, onObserve, drained, onDrain }) {
  return (
    <div className="rounded-2xl border-2 border-sky-200 bg-gradient-to-b from-sky-50 to-white p-5">
      <h4 className="font-extrabold text-sky-900 mb-1 flex items-center gap-2">
        <ArrowDown size={17} /> Tahap 2: Pemisahan 1 — Buang Air Hasil Esterifikasi
      </h4>
      <p className="text-xs text-slate-600 mb-4">
        Esterifikasi (FFA + metanol → ester + <b>air</b>) menghasilkan lapisan air yang mengendap di bawah.
        Air ini <b>wajib dibuang</b> sebelum transesterifikasi — jika tidak, air akan mengubah katalis basa menjadi sabun.
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-6">
        {/* Visual corong pisah */}
        <div className="text-center">
          <svg width="110" height="170" viewBox="0 0 110 170">
            {/* batang atas */}
            <rect x="48" y="4" width="14" height="26" rx="3" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
            {/* badan corong */}
            <path d="M40 30 h30 v58 l22 34 a8 8 0 0 1-7 12 h-60 a8 8 0 0 1-7-12 l22-34 z"
              fill="rgba(255,255,255,0.5)" stroke="#0f766e" strokeWidth="2.5" />
            <clipPath id="estSepClip"><path d="M43 33 h24 v56 l20 32 a6 6 0 0 1-5 9 h-54 a6 6 0 0 1-5-9 l20-32 z" /></clipPath>
            <g clipPath="url(#estSepClip)">
              {/* minyak/ester (atas) */}
              <rect x="35" y="48" width="40" height="55" fill="#fbbf24" opacity="0.85" />
              {/* lapisan air (bawah) */}
              {!drained && <rect x="35" y="103" width="40" height="45" fill="#7dd3fc" opacity="0.9" />}
              {/* garis antarmuka */}
              <line x1="35" y1="103" x2="75" y2="103" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3,2" />
            </g>
            {/* keran bawah */}
            <rect x="50" y="132" width="10" height="14" rx="2" fill={drained ? '#94a3b8' : '#0284c7'} />
            {drained && <rect x="53" y="146" width="4" height="18" fill="#7dd3fc" opacity="0.7" className="flow-line" />}
          </svg>
          <p className="text-[10px] font-bold text-slate-600 mt-1">
            {drained ? 'Lapisan air sudah dibuang ✓' : observed ? 'Lapisan air (biru) di bawah' : 'Campuran hasil esterifikasi'}
          </p>
        </div>
        {/* Label + kontrol */}
        <div className="flex-1 space-y-3">
          {!observed && (
            <Button variant="primary" onClick={onObserve} className="w-full sm:w-auto">
              <Play size={16} /> Amati Campuran (Diamkan 15 Menit)
            </Button>
          )}
          {observed && !drained && (
            <>
              <div className="rounded-xl bg-white border-2 border-sky-200 p-3 text-xs space-y-1.5">
                <p>🟡 <b>Lapisan atas:</b> minyak + ester (FFA sudah turun) — <b>dipertahankan</b></p>
                <p>🔵 <b>Lapisan bawah:</b> air + sisa katalis asam (H₂SO₄) — <b>dibuang</b></p>
                <p className="text-slate-500">Prinsip: air (densitas ±1,0 g/mL) lebih berat dari minyak (±0,88 g/mL) → mengendap di bawah.</p>
              </div>
              <Button variant="amber" onClick={onDrain} className="w-full sm:w-auto">
                <ArrowDown size={16} /> Buang Lapisan Air (Keran Bawah)
              </Button>
            </>
          )}
          {drained && (
            <div className="rounded-xl bg-green-50 border-2 border-green-300 p-3 text-sm font-bold text-green-800 flex items-center gap-2">
              <CheckCircle2 size={18} /> Air hasil esterifikasi sudah dibuang — minyak siap untuk transesterifikasi (katalis basa)!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ReaksiBench({ stage, temp, progress, color, onRun, running, done, label, catalyst }) {
  return (
    <div className="rounded-2xl border-2 border-green-100 bg-gradient-to-b from-sky-50/70 to-white p-5">
      {/* setup labu leher tiga */}
      <div className="flex items-end justify-center gap-4">
        {/* kondensor */}
        <div className="text-center">
          <svg width="52" height="90" viewBox="0 0 52 90">
            <rect x="8" y="2" width="36" height="70" rx="10" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.5" />
            <path d="M2 14 q10 8 0 18 M50 14 q-10 8 0 18 M2 42 q10 8 0 18 M50 42 q-10 8 0 18" stroke="#0284c7" strokeWidth="2" fill="none" className="flow-line" />
          </svg>
          <p className="text-[9px] font-bold text-sky-700">Kondensor</p>
        </div>
        {/* labu 3 */}
        <div className="text-center relative">
          <svg width="130" height="150" viewBox="0 0 130 150">
            <rect x="28" y="2" width="6" height="34" fill="none" stroke="#0f766e" strokeWidth="2.5" />
            <rect x="50" y="2" width="6" height="34" fill="none" stroke="#0f766e" strokeWidth="2.5" />
            <rect x="72" y="2" width="6" height="34" fill="none" stroke="#0f766e" strokeWidth="2.5" />
            {/* termometer */}
            <line x1="53" y1="0" x2="53" y2="70" stroke="#ef4444" strokeWidth="3" />
            <circle cx="53" cy="72" r="4" fill="#ef4444" />
            <path d="M26 36 v6 l-14 46 a10 10 0 0 0 9 14 h88 a10 10 0 0 0 9-14 l-14-46 v-6" fill="rgba(255,255,255,0.4)" stroke="#0f766e" strokeWidth="3" strokeLinejoin="round" />
            <clipPath id={`flaskClip-${stage}`}><path d="M18 82 h94 l8 16 a10 10 0 0 1-9 10 h-92 a10 10 0 0 1-9-10 z" /></clipPath>
            <g clipPath={`url(#flaskClip-${stage})`}>
              <rect x="12" y="80" width="106" height="42" fill={color} opacity="0.88" />
              {running && [0, 1, 2].map((i) => (
                <circle key={i} cx={45 + i * 20} cy={118} r="3" fill="#fff" opacity="0.7" className="bubble" style={{ animationDelay: `${i * 0.45}s` }} />
              ))}
            </g>
            {/* stir bar */}
            {running && (
              <g className="stir-bar">
                <rect x="52" y="112" width="22" height="7" rx="3.5" fill="#facc15" stroke="#a16207" />
              </g>
            )}
          </svg>
          <p className="text-[9px] font-bold text-green-700">Labu Leher Tiga + Termometer</p>
        </div>
        {/* magnetic stirrer + water bath */}
        <div className="text-center">
          <div className="w-20 h-12 rounded-t-xl bg-gradient-to-b from-amber-300 to-amber-500 border-2 border-amber-600 flex items-center justify-center">
            <Flame size={20} className={running ? 'text-red-600 animate-pulse' : 'text-amber-800'} />
          </div>
          <div className="w-24 h-14 rounded-xl bg-slate-800 flex items-center justify-center">
            <Magnet size={18} className={running ? 'text-amber-300' : 'text-slate-400'} />
          </div>
          <p className="text-[9px] font-bold text-slate-600 mt-1">Stirrer + Pemanas</p>
        </div>
      </div>

      {/* panel suhu & progress */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="bg-white rounded-xl border border-red-200 p-3 text-center">
          <p className="text-[10px] font-bold text-slate-500 flex items-center justify-center gap-1"><Thermometer size={12} className="text-red-500" /> SUHU (SOP)</p>
          <p className="text-2xl font-extrabold text-red-600">{temp}°C</p>
          <p className="text-[9px] text-slate-400">sesuai SOP lab</p>
        </div>
        <div className="bg-white rounded-xl border border-green-200 p-3">
          <p className="text-[10px] font-bold text-slate-500 mb-1.5">PROGRES {label}</p>
          <div className="h-3 bg-green-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-[10px] font-bold text-green-700 mt-1">{progress}%</p>
        </div>
      </div>

      <div className="mt-4 flex justify-center">
        {!running && !done && <Button variant="amber" onClick={onRun}><Play size={16} /> Jalankan {label}</Button>}
        {running && <p className="text-sm font-bold text-sky-700 animate-pulse">Reaksi berlangsung… pengadukan merata, suhu terkontrol.</p>}
        {done && <p className="text-sm font-bold text-green-700 flex items-center gap-1.5"><CheckCircle2 size={16} /> {label} selesai!</p>}
      </div>
      {catalyst && <p className="text-center text-[10px] text-slate-500 mt-2">{catalyst}</p>}
    </div>
  );
}

export default function Reaksi() {
  const { route, goTo, completeStep, showToast, process, setProcessField } = useApp();
  const two = route === '2-tahap';

  // State untuk input suhu & waktu
  const [inputTemp, setInputTemp] = useState(process.reactionTemp || '');
  const [inputTime, setInputTime] = useState(process.reactionTime || '');
  const [stirring, setStirring] = useState(process.stirring !== false); // default true
  const [showSettings, setShowSettings] = useState(false);
  const [validation, setValidation] = useState(null);

  const [estRun, setEstRun] = useState(false);
  const [estProg, setEstProg] = useState(0);
  const [estDone, setEstDone] = useState(false);

  // Pemisahan pertama (jalur 2 tahap)
  const [estObserved, setEstObserved] = useState(false);
  const [estSeparated, setEstSeparated] = useState(process.estSeparated === true);

  const [trRun, setTrRun] = useState(false);
  const [trProg, setTrProg] = useState(0);
  const [trDone, setTrDone] = useState(false);

  const [theory, setTheory] = useState(false);

  // Validasi suhu & waktu
  const handleValidate = () => {
    const v = validateReaction(inputTemp, inputTime);
    setValidation(v);
    setProcessField({ 
      reactionTemp: inputTemp, 
      reactionTime: inputTime,
      reactionTempOk: v.tempOk,
      reactionTimeOk: v.timeOk,
      stirring, // simpan apakah diaduk
    });
    
    if (!stirring) {
      showToast('Peringatan: Tanpa pengadukan, minyak dan metanol tidak akan bercampur!', 'warning');
      setShowSettings(false);
      return;
    }
    if (v.tempOk && v.timeOk) {
      showToast('Suhu & waktu sudah optimal! Reaksi siap dijalankan.', 'ok');
      setShowSettings(false);
    } else {
      // Meski tidak optimal, pengaturan tetap disimpan & form tetap ditutup
      showToast('Pengaturan disimpan. Suhu/waktu tidak optimal — biodiesel akan terbentuk dengan kualitas lebih rendah.', 'warning');
      setShowSettings(false);
    }
  };

  useEffect(() => {
    if (!estRun) return;
    const t = setInterval(() => setEstProg((p) => {
      if (p >= 100) { clearInterval(t); setEstRun(false); setEstDone(true); showToast('Esterifikasi selesai — FFA minyak sudah diturunkan.', 'ok'); return 100; }
      return p + 4;
    }), 130);
    return () => clearInterval(t);
  }, [estRun]);

  useEffect(() => {
    if (!trRun) return;
    const t = setInterval(() => setTrProg((p) => {
      if (p >= 100) { clearInterval(t); setTrRun(false); setTrDone(true); showToast('Transesterifikasi selesai — biodiesel mentah terbentuk!', 'ok'); return 100; }
      return p + 4;
    }), 130);
    return () => clearInterval(t);
  }, [trRun]);

  // Jalur 2 tahap: transesterifikasi baru bisa jalan setelah esterifikasi
  // SELESAI dan air hasil esterifikasi SUDAH DIBUANG (pemisahan pertama)
  const canRunTr = two ? (estDone && estSeparated) : true;
  // Reaksi hanya bisa dijalankan jika suhu & waktu sudah diisi (meski tidak optimal)
  const heatingConfigured = !!(process.reactionTemp && process.reactionTime);
  const allDone = trDone;

  // Handler pemisahan pertama
  const handleEstObserve = () => {
    setEstObserved(true);
    showToast('Campuran mengendap — dua lapisan terbentuk (ester di atas, air di bawah).', 'info');
  };
  const handleEstDrain = () => {
    setEstSeparated(true);
    setProcessField({ estSeparated: true });
    showToast('Lapisan air hasil esterifikasi dibuang. Minyak siap untuk transesterifikasi katalis basa!', 'ok');
  };

  const finish = () => {
    completeStep('reaksi');
    showToast('Reaksi tuntas. Lanjut ke pemisahan gliserol.', 'ok');
    setTimeout(() => goTo('pemisahan'), 900);
  };

  return (
    <Page
      title={two ? 'Tahap 5 — Reaksi 2 Tahap' : 'Tahap 5 — Transesterifikasi'}
      subtitle={`Jalur: ${two ? 'ESTERIFIKASI (praperlakuan) lalu TRANSESTERIFIKASI' : 'TRANSESTERIFIKASI langsung (proses basa)'} — sesuai hasil analisis FFA.`}
      icon={<FlaskConical size={22} />}
    >
      {/* Panel pengaturan suhu & waktu */}
      <Card className="mb-5 p-5 bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-orange-900 flex items-center gap-2">
            <Flame size={18} className="text-orange-600" /> Pengaturan Suhu, Waktu & Pengadukan Reaksi
          </h3>
          {!showSettings && (
            <Button variant="amber" className="text-xs" onClick={() => setShowSettings(true)}>
              {process.reactionTemp && process.reactionTime ? 'Ubah Pengaturan' : 'Atur Sekarang'}
            </Button>
          )}
        </div>

        {showSettings ? (
          <div className="space-y-3">
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                  <Thermometer size={14} className="text-red-500" /> Suhu Reaksi (°C)
                </label>
                <input
                  type="number"
                  value={inputTemp}
                  onChange={(e) => setInputTemp(e.target.value)}
                  placeholder={`Optimal: ${TEMP_OPTIMAL.min}–${TEMP_OPTIMAL.max}°C`}
                  className="w-full px-3 py-2 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                  <Clock size={14} className="text-blue-500" /> Waktu Reaksi (menit)
                </label>
                <input
                  type="number"
                  value={inputTime}
                  onChange={(e) => setInputTime(e.target.value)}
                  placeholder={`Optimal: ${TIME_OPTIMAL.min}–${TIME_OPTIMAL.max} menit`}
                  className="w-full px-3 py-2 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
            </div>

            {/* Pengadukan toggle */}
            <div className="bg-white rounded-xl border-2 border-blue-200 p-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={stirring}
                  onChange={(e) => setStirring(e.target.checked)}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-400"
                />
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Magnet size={16} className="text-blue-600" /> Aktifkan Magnetic Stirrer (Pengadukan)
                  </p>
                  <p className="text-xs text-slate-500">Tanpa pengadukan, minyak dan metanol tidak akan bercampur — reaksi tidak terjadi!</p>
                </div>
              </label>
            </div>

            {!stirring && (
              <InfoBox type="danger" title="⚠️ Tanpa Pengadukan">
                Jika pengadukan dimatikan, minyak (non-polar) dan metanol (polar) akan tetap terpisah seperti air dan minyak. 
                Tanpa kontak molekuler, <b>reaksi transesterifikasi tidak dapat terjadi</b> — hasil: biodiesel gagal total (outcome A2).
              </InfoBox>
            )}

            {validation && (
              <div className="space-y-2">
                {validation.tempConsequences.length > 0 && (
                  <InfoBox type="warn">
                    <ul className="list-disc pl-4 space-y-1">
                      {validation.tempConsequences.map((c, i) => <li key={i}>{c}</li>)}
                    </ul>
                  </InfoBox>
                )}
                {validation.timeConsequences.length > 0 && (
                  <InfoBox type="warn">
                    <ul className="list-disc pl-4 space-y-1">
                      {validation.timeConsequences.map((c, i) => <li key={i}>{c}</li>)}
                    </ul>
                  </InfoBox>
                )}
              </div>
            )}

            <div className="flex gap-2">
              <Button onClick={handleValidate} disabled={!inputTemp || !inputTime}>
                Validasi & Simpan Pengaturan
              </Button>
              <Button variant="secondary" onClick={() => setShowSettings(false)}>Batal</Button>
            </div>

            <InfoBox type="info" title="Toleransi pengaturan">
              Murid boleh memilih suhu & waktu di luar rentang optimal — biodiesel tetap bisa dibuat, namun <b>kualitas (rarity) akan turun</b> akibat konsekuensi kimia yang dijelaskan di atas.
            </InfoBox>
          </div>
        ) : (
          <div>
            {process.reactionTemp && process.reactionTime ? (
              <>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className={`p-3 rounded-xl border-2 ${process.reactionTempOk ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}`}>
                    <p className="text-xs font-bold text-slate-600 flex items-center gap-1 mb-1">
                      <Thermometer size={12} /> Suhu
                    </p>
                    <p className="text-2xl font-extrabold text-slate-800">{process.reactionTemp}°C</p>
                    <p className="text-[10px] text-slate-500">{process.reactionTempOk ? '✓ Optimal' : '✗ Tidak optimal'}</p>
                  </div>
                  <div className={`p-3 rounded-xl border-2 ${process.reactionTimeOk ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}`}>
                    <p className="text-xs font-bold text-slate-600 flex items-center gap-1 mb-1">
                      <Clock size={12} /> Waktu
                    </p>
                    <p className="text-2xl font-extrabold text-slate-800">{process.reactionTime} menit</p>
                    <p className="text-[10px] text-slate-500">{process.reactionTimeOk ? '✓ Optimal' : '✗ Tidak optimal'}</p>
                  </div>
                </div>
                {/* Stirring status */}
                <div className={`mt-3 p-3 rounded-xl border-2 ${process.stirring !== false ? 'bg-blue-50 border-blue-300' : 'bg-red-50 border-red-300'}`}>
                  <p className="text-xs font-bold text-slate-600 flex items-center gap-1 mb-1">
                    <Magnet size={12} /> Pengadukan
                  </p>
                  <p className="text-sm font-bold text-slate-800">
                    {process.stirring !== false ? '✓ Aktif (Magnetic Stirrer ON)' : '✗ Tidak aktif — reaksi tidak akan terjadi!'}
                  </p>
                </div>
              </>
            ) : (
              <p className="text-sm text-amber-700 font-semibold">Suhu, waktu & pengadukan belum diatur. Klik "Atur Sekarang" untuk memulai.</p>
            )}
          </div>
        )}
      </Card>

      <div className="flex justify-end mb-3">
        <Button variant="ghost" className="text-xs" onClick={() => setTheory(true)}><Info size={14} /> Teori Reaksi</Button>
      </div>

      <div className={two ? 'grid lg:grid-cols-2 gap-4' : ''}>
        {two && (
          <div>
            <h3 className="font-extrabold text-sky-800 mb-2 flex items-center gap-2"><Repeat size={17} /> Tahap 1: Esterifikasi (katalis asam)</h3>
            <ReaksiBench stage="est" temp="60–65" progress={estProg} running={estRun} done={estDone}
              label="Esterifikasi" color="#93c5fd"
              catalyst="Asam lemak bebas + metanol → ester (menurunkan FFA) — detail takaran sesuai SOP."
              onRun={() => {
                if (!heatingConfigured) {
                  showToast('Atur suhu & waktu reaksi terlebih dahulu!', 'warning');
                  setShowSettings(true);
                  return;
                }
                setEstRun(true);
              }} />
          </div>
        )}
        <div>
          <h3 className="font-extrabold text-green-800 mb-2 flex items-center gap-2"><FlaskConical size={17} /> {two ? 'Tahap 3: ' : ''}Transesterifikasi (katalis basa)</h3>
          <ReaksiBench stage="tr" temp="60–65" progress={trProg} running={trRun} done={trDone}
            label="Transesterifikasi" color="#fde047"
            catalyst="Minyak + methoxide → biodiesel (metil ester) + gliserol — parameter sesuai SOP."
            onRun={() => {
              if (!heatingConfigured) {
                showToast('Atur suhu & waktu reaksi terlebih dahulu!', 'warning');
                setShowSettings(true);
                return;
              }
              if (!canRunTr) {
                showToast(!estDone
                  ? 'Selesaikan esterifikasi dulu!'
                  : 'Buang lapisan air hasil esterifikasi (Pemisahan 1) dulu!', 'warning');
                return;
              }
              setTrRun(true);
            }} />
          {!canRunTr && (
            <p className="text-xs font-bold text-amber-600 mt-2 text-center">
              {!estDone
                ? 'Selesaikan esterifikasi terlebih dahulu untuk membuka tahap ini.'
                : '⚠️ Buang dulu lapisan air hasil esterifikasi (Pemisahan 1) di bawah!'}
            </p>
          )}
          {!heatingConfigured && <p className="text-xs font-bold text-red-600 mt-2 text-center">⚠️ Atur suhu & waktu reaksi terlebih dahulu sebelum menjalankan proses!</p>}
        </div>
      </div>

      {/* ===== PEMISAHAN PERTAMA: hanya jalur 2 tahap, setelah esterifikasi, sebelum transesterifikasi ===== */}
      {two && estDone && !estSeparated && (
        <div className="mt-4">
          <PemisahanAwal
            observed={estObserved}
            onObserve={handleEstObserve}
            drained={estSeparated}
            onDrain={handleEstDrain}
          />
          <InfoBox type="warn" title="Kenapa air harus dibuang sebelum tahap basa?">
            Air hasil esterifikasi akan bereaksi dengan katalis basa (KOH) membentuk <b>sabun</b> (saponifikasi),
            memakan katalis yang seharusnya memecah trigliserida. Selain itu, sisa katalis asam (H₂SO₄)
            akan menetralkan katalis basa. Pemisahan ini adalah syarat mutlak keberhasilan tahap transesterifikasi.
          </InfoBox>
        </div>
      )}
      {two && estSeparated && estDone && (
        <div className="mt-4 rounded-xl bg-sky-50 border-2 border-sky-200 p-3 text-sm font-bold text-sky-800 flex items-center gap-2">
          <CheckCircle2 size={16} /> Pemisahan 1 selesai — air hasil esterifikasi sudah dibuang, transesterifikasi (tahap 3) terbuka.
        </div>
      )}

      <div className="mt-5 grid sm:grid-cols-2 gap-3">
        <InfoBox type="info" title="Pengertian transesterifikasi">
          Reaksi trigliserida (minyak) dengan metanol berkatalis basa (KOH) yang menghasilkan <b>metil ester (biodiesel)</b>
          dan <b>gliserol</b>. Alat: labu leher tiga (reaksi), magnetic stirrer (pengadukan), termometer (suhu), kondensor
          (menahan uap metanol), water bath/pemanas (sumber panas).
        </InfoBox>
        <div className="space-y-3">
          <InfoBox type="info" title="Fungsi tiap komponen">
            <ul className="list-disc pl-4 space-y-0.5">
              <li><b>Metanol:</b> pemasok gugus metil.</li>
              <li><b>KOH:</b> katalis — mempercepat pemecahan trigliserida.</li>
              <li><b>Pengadukan:</b> minyak dan metanol tidak menyatu; pengadukan memperluas kontak reaksi.</li>
              <li><b>Suhu:</b> menjaga reaksi optimal tanpa kehilangan metanol (menguap).</li>
              <li><b>Hasil:</b> biodiesel + gliserol (kemudian dipisahkan).</li>
            </ul>
          </InfoBox>
        </div>
      </div>

      <StepFooter onBack={() => goTo('methoxide')} onNext={finish} nextDisabled={!allDone} nextLabel={allDone ? 'Lanjut ke Pemisahan' : 'Selesaikan reaksi'} />

      <Modal open={theory} onClose={() => setTheory(false)} title="Teori: Esterifikasi vs Transesterifikasi">
        <div className="space-y-3 text-sm text-slate-700">
          <p><b>Esterifikasi</b> (jalur 2 tahap): FFA + metanol → ester + air, dengan katalis <b>asam</b>. Tujuannya menurunkan FFA
          supaya katalis basa tidak “dimakan” asam dan membentuk sabun.</p>
          <p><b>Pemisahan 1</b> (hanya jalur 2 tahap): air + sisa katalis asam hasil esterifikasi diendapkan lalu dibuang lewat
          keran bawah corong pisah. Tanpa langkah ini, air memicu saponifikasi dan katalis asam menetralkan basa — reaksi tahap
          berikutnya gagal.</p>
          <p><b>Transesterifikasi</b> (kedua jalur): trigliserida + 3 metanol → 3 metil ester + gliserol, dengan katalis <b>basa</b> (KOH).
          Biodiesel yang terbentuk bercampur gliserol, dipisahkan lewat corong pisah (Tahap 6).</p>
          <InfoBox type="warn">Suhu, takaran, dan durasi pada simulasi bersifat edukatif — praktikum nyata wajib mengikuti SOP guru.</InfoBox>
        </div>
      </Modal>
    </Page>
  );
}
