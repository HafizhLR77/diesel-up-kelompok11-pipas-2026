import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Droplets, FlaskConical, Zap, Beaker, Timer, CheckCircle2,
  AlertTriangle, Info, ChevronDown, ChevronUp,
} from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, Page, InfoBox, StepFooter, Button } from '../components/ui.jsx';
import { computeTargets, validateDosing } from '../data/rarity.js';

// ---- Komponen beaker kecil ----
function BeakerSVG2({ color, label, danger, w = 56, h = 72 }) {
  return (
    <svg width={w} height={h} viewBox="0 0 80 100">
      <path d="M20 12 h40 v60 a12 12 0 0 1-12 12 h-16 a12 12 0 0 1-12-12 v-60"
        fill="rgba(255,255,255,0.4)" stroke={danger ? '#dc2626' : '#0f766e'} strokeWidth="3" strokeLinecap="round" />
      <path d="M24 46 h32 v26 a8 8 0 0 1-8 8 h-16 a8 8 0 0 1-8-8 z" fill={color} opacity="0.9" />
      {danger && <rect x="26" y="20" width="28" height="16" rx="2" fill="none" stroke="#dc2626" strokeWidth="1.5" />}
    </svg>
  );
}

// ---- Panel Rumus ----
function FormulaPanel({ targets, ffa }) {
  const [open, setOpen] = useState(true);
  if (!targets) return (
    <InfoBox type="warn" title="Volume minyak belum tersedia">
      Kembali ke halaman <b>Penyaringan</b> dan masukkan volume minyak agar rumus patokan dapat ditampilkan.
    </InfoBox>
  );
  return (
    <Card className="p-4">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between text-left">
        <h3 className="font-bold text-green-900 text-sm flex items-center gap-2">
          <Info size={16} className="text-green-600" /> Rumus Patokan Takaran (klik untuk buka/tutup)
        </h3>
        {open ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="mt-3 space-y-3">
              <div className="rounded-xl bg-sky-50 border border-sky-200 p-3">
                <p className="text-xs font-bold text-sky-700 mb-1">Metanol (mL)</p>
                <div className="bg-white rounded-lg p-2.5 font-mono text-sm text-sky-900 border border-sky-100">
                  V<sub>metanol</sub> = 20% × V<sub>minyak (mL)</sub>
                </div>
                <p className="text-[11px] text-slate-600 mt-1.5">
                  = 20% × {targets.volumeML.toFixed(0)} mL
                  = <span className="font-extrabold text-sky-700">{targets.metanolTarget.toFixed(1)} mL</span>
                  <span className="ml-2 text-slate-400">(pendekatan rasio molar 6:1)</span>
                </p>
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3">
                <p className="text-xs font-bold text-amber-700 mb-1">KOH (gram)</p>
                <div className="bg-white rounded-lg p-2.5 font-mono text-sm text-amber-900 border border-amber-100">
                  m<sub>KOH</sub> = 1% × m<sub>minyak (g)</sub>{parseFloat(ffa) > 2 ? ' + koreksi FFA' : ''}
                </div>
                <p className="text-[11px] text-slate-600 mt-1.5">
                  = 1% × {targets.massaMinyak.toFixed(1)} g
                  {parseFloat(ffa) > 2 && ` + koreksi FFA (${ffa}% > 2%)`}
                  = <span className="font-extrabold text-amber-700">{targets.kohTarget.toFixed(2)} g</span>
                </p>
                <p className="text-[10px] text-slate-500 mt-0.5">{targets.kohNote}</p>
              </div>
              <InfoBox type="warn" title="Angka ini hanya patokan edukatif">
                Rumus di atas <b>bukan SOP universal</b>. Angka aktual (rasio molar, persentase katalis) wajib mengikuti
                protokol yang ditetapkan guru/laboratorium.
              </InfoBox>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

// ---- Panel Input Takaran ----
function DosingPanel({ targets, methanol, koh, onChange, onSubmit, locked, result, ffa }) {
  const inputCls = `w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white disabled:bg-slate-50`;
  return (
    <Card className="p-5">
      <h3 className="font-bold text-green-900 mb-4 text-sm flex items-center gap-2">
        <Beaker size={16} className="text-green-600" /> Input Takaran Metanol & KOH
      </h3>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-green-900 mb-1.5">
            Volume Metanol (mL) <span className="text-red-500">*</span>
          </label>
          <input type="number" min="0" step="1" disabled={locked}
            value={methanol} onChange={(e) => onChange('methanol', e.target.value)}
            placeholder={targets ? `Patokan: ${targets.metanolTarget.toFixed(1)} mL` : 'Masukkan volume minyak dulu'}
            className={inputCls} />
          {targets && methanol !== '' && !isNaN(parseFloat(methanol)) && (
            <p className="text-[11px] mt-1">
              {(() => {
                const dev = (parseFloat(methanol) - targets.metanolTarget) / targets.metanolTarget;
                if (dev > 0.1) return <span className="text-red-600 font-bold">⚠ Terlalu banyak ({(dev * 100).toFixed(0)}% di atas patokan)</span>;
                if (dev < -0.1) return <span className="text-orange-600 font-bold">⚠ Terlalu sedikit ({(-dev * 100).toFixed(0)}% di bawah patokan)</span>;
                return <span className="text-green-600 font-bold">✓ Dalam toleransi ±10%</span>;
              })()}
            </p>
          )}
        </div>
        <div>
          <label className="block text-xs font-bold text-green-900 mb-1.5">
            Massa KOH (gram) <span className="text-red-500">*</span>
          </label>
          <input type="number" min="0" step="0.1" disabled={locked}
            value={koh} onChange={(e) => onChange('koh', e.target.value)}
            placeholder={targets ? `Patokan: ${targets.kohTarget.toFixed(2)} g` : 'Masukkan volume minyak dulu'}
            className={inputCls} />
          {targets && koh !== '' && !isNaN(parseFloat(koh)) && (
            <p className="text-[11px] mt-1">
              {(() => {
                const dev = (parseFloat(koh) - targets.kohTarget) / targets.kohTarget;
                if (dev > 0.1) return <span className="text-red-600 font-bold">⚠ Terlalu banyak ({(dev * 100).toFixed(0)}% di atas patokan)</span>;
                if (dev < -0.1) return <span className="text-orange-600 font-bold">⚠ Terlalu sedikit ({(-dev * 100).toFixed(0)}% di bawah patokan)</span>;
                return <span className="text-green-600 font-bold">✓ Dalam toleransi ±10%</span>;
              })()}
            </p>
          )}
        </div>
        {!locked && (
          <Button onClick={onSubmit} className="w-full" disabled={!targets}>
            <Zap size={16} /> Periksa Takaran
          </Button>
        )}
      </div>
    </Card>
  );
}

// ===================== HALAMAN UTAMA =====================
export default function Methoxide() {
  const { goTo, completeStep, showToast, route, process, setProcessField, oil } = useApp();

  const [phase, setPhase] = useState(0); // 0 form, 1 mixing, 2 formed
  const [methanol, setMethanol] = useState(process.methanol || '');
  const [koh, setKoh] = useState(process.koh || '');
  const [dosingResult, setDosingResult] = useState(null);
  const [attempts, setAttempts] = useState(process.methoxideAttempts || 0);
  const [locked, setLocked] = useState(process.methoxideValid || false);
  const [simPhase, setSimPhase] = useState(process.methoxideValid ? 2 : 0);

  const targets = computeTargets(process.oilVolume, oil?.ffa);

  const handleChange = (field, val) => {
    if (field === 'methanol') setMethanol(val);
    else setKoh(val);
  };

  const checkDosing = () => {
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);
    setProcessField({ methanol, koh, methoxideAttempts: newAttempts });
    const r = validateDosing(methanol, koh, targets);
    setDosingResult(r);
    
    // Hitung kohPercentage dan methanolRatio untuk outcome system
    const kohPct = targets ? (parseFloat(koh) / targets.massaMinyak) * 100 : 0;
    const metOH = parseFloat(methanol);
    // methanolRatio: estimasi rasio molar (1 L minyak ≈ 0.88 kg ≈ 1 mol trigliserida, metanol density ≈0.79 g/mL)
    // Simplified: ratio ~ metanol_mL / (oilVolume_L * 1000 * 0.88 / 282) — rough approximation
    // For simplicity: assume metanolTarget is 6:1 molar, so actual = (input / target) * 6
    const metRatio = targets ? (metOH / targets.metanolTarget) * 6.0 : 0;

    if (!r.valid) {
      showToast(`Takaran tidak valid. Periksa isian. (Percobaan ke-${newAttempts})`, 'warning');
    } else if (r.consequences.length > 0) {
      showToast(`Takaran di luar batas toleransi — ada konsekuensi! (Percobaan ke-${newAttempts})`, 'warning');
      setProcessField({ kohPercentage: kohPct, methanolRatio: metRatio });
    } else {
      showToast('Takaran tepat! Lanjutkan ke simulasi pencampuran.', 'ok');
      setLocked(true);
      setProcessField({ 
        methoxideValid: true, 
        methoxideAttempts: newAttempts, 
        doseAccuracy: r.accuracy,
        kohPercentage: kohPct,
        methanolRatio: metRatio,
      });
    }
  };

  // dapat lanjut simulasi jika valid (dengan/tanpa konsekuensi) setelah konfirmasi
  const canSim = dosingResult && dosingResult.problems.length === 0 && (dosingResult.valid || dosingResult.consequences.length > 0);

  const startMix = () => {
    setSimPhase(1);
    setTimeout(() => {
      setSimPhase(2);
      setProcessField({ methoxideValid: true });
      showToast('Methoxide terbentuk — hanya dalam simulasi. Jangan dicoba nyata!', 'ok');
    }, 2600);
  };

  const finish = () => {
    if (simPhase !== 2) return;
    completeStep('methoxide');
    showToast('Methoxide siap (simulasi). Lanjut ke reaksi.', 'ok');
    setTimeout(() => goTo(route === '2-tahap' ? 'esterifikasi' : 'reaksi'), 900);
  };

  return (
    <Page
      title="Tahap 5 — Pembuatan Methoxide"
      subtitle="Masukkan takaran metanol dan KOH. Periksa terhadap rumus patokan, lalu jalankan simulasi pencampuran."
      icon={<Droplets size={22} />}
    >
      {/* Kartu preview bahan */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <Card className="p-4 text-center">
          <div className="h-24 flex items-center justify-center">
            <BeakerSVG2 color="#bae6fd" label="Metanol" danger />
          </div>
          <p className="font-bold text-sky-800 text-sm mt-2">Metanol</p>
          <p className="text-[11px] text-slate-500 mt-1">Reaktor alkohol — pemasok gugus metil untuk metil ester (biodiesel).</p>
        </Card>
        <Card className="p-4 text-center">
          <div className="h-24 flex items-center justify-center">
            <BeakerSVG2 color="#e5e7eb" label="KOH" danger />
          </div>
          <p className="font-bold text-slate-800 text-sm mt-2">KOH (katalis)</p>
          <p className="text-[11px] text-slate-500 mt-1">Mempercepat reaksi; mengubah metanol menjadi methoxide.</p>
        </Card>
        <Card className="p-4 text-center">
          <div className="h-24 flex items-center justify-center">
            <BeakerSVG2 color="#a3e635" label="Methoxide" />
          </div>
          <p className="font-bold text-green-800 text-sm mt-2">Methoxide</p>
          <p className="text-[11px] text-slate-500 mt-1">Campuran aktif yang memecah trigliserida menjadi biodiesel + gliserol.</p>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-5 mb-5">
        {/* Kolom kiri: rumus + input */}
        <div className="space-y-4">
          <FormulaPanel targets={targets} ffa={oil?.ffa} />
          <DosingPanel
            targets={targets}
            methanol={methanol} koh={koh}
            onChange={handleChange}
            onSubmit={checkDosing}
            locked={locked}
            result={dosingResult}
            ffa={oil?.ffa}
          />
        </div>

        {/* Kolom kanan: feedback takaran */}
        <div className="space-y-4">
          <AnimatePresence>
            {dosingResult && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                {dosingResult.problems.length > 0 && (
                  <InfoBox type="danger" title="Data tidak valid">
                    <ul className="list-disc pl-4">{dosingResult.problems.map((p, i) => <li key={i}>{p}</li>)}</ul>
                  </InfoBox>
                )}

                {!dosingResult.valid && dosingResult.problems.length === 0 && dosingResult.consequences.length > 0 && (
                  <Card className="p-4 border-2 border-red-200 bg-red-50">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle size={18} className="text-red-500" />
                      <p className="font-bold text-red-800 text-sm">Takaran di luar batas — Konsekuensi:</p>
                    </div>
                    <ul className="space-y-2">
                      {dosingResult.consequences.map((c, i) => (
                        <li key={i} className="text-sm text-red-800 flex gap-2 items-start">
                          <span className="text-red-500 font-bold mt-0.5">▸</span> {c}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 pt-3 border-t border-red-200">
                      <p className="text-xs font-bold text-slate-500 mb-2">
                        Kamu tetap bisa melanjutkan simulasi (dengan konsekuensi pada rarity akhir), atau perbaiki takaran.
                      </p>
                      <div className="flex gap-2">
                        <Button variant="secondary" className="flex-1 text-xs" onClick={() => { setLocked(false); setDosingResult(null); }}>
                          Perbaiki Takaran
                        </Button>
                        <Button variant="amber" className="flex-1 text-xs" onClick={() => { setLocked(true); setProcessField({ methoxideValid: true, doseAccuracy: 0, methoxideAttempts: attempts }); }}>
                          Lanjutkan (Tanggung Risikonya)
                        </Button>
                      </div>
                    </div>
                  </Card>
                )}

                {dosingResult.valid && dosingResult.consequences.length === 0 && (
                  <Card className="p-4 border-2 border-green-200 bg-green-50">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 size={18} className="text-green-600" />
                      <p className="font-bold text-green-800 text-sm">Takaran tepat!</p>
                    </div>
                    <ul className="space-y-1">
                      {dosingResult.good.map((g, i) => (
                        <li key={i} className="text-sm text-green-700 flex gap-2 items-start">
                          <span className="text-green-500 font-bold">✓</span> {g}
                        </li>
                      ))}
                    </ul>
                    {attempts <= 1 && (
                      <div className="mt-2 text-xs font-bold text-green-700 bg-green-100 rounded-lg px-2 py-1">
                        🌟 Langsung tepat pada percobaan pertama — bonus rarity!
                      </div>
                    )}
                  </Card>
                )}

                {attempts > 1 && (
                  <InfoBox type="info" title={`Percobaan ke-${attempts}`}>
                    Semakin banyak percobaan, semakin kecil bonus akurasi pada rarity akhir.
                    Tapi lebih baik benar walau banyak mencoba daripada salah langsung lanjut!
                  </InfoBox>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Simulasi pencampuran */}
          {locked && (
            <Card className="p-5">
              <h3 className="font-bold text-green-900 mb-4 flex items-center gap-2 text-sm">
                <FlaskConical size={16} className="text-green-600" /> Simulasi Pencampuran
              </h3>
              <div className="relative h-48 rounded-2xl bg-gradient-to-b from-sky-50 to-green-50 border border-green-100 overflow-hidden">
                <div className="absolute left-[14%] bottom-4 text-center">
                  <BeakerSVG2 color="#bae6fd" w={60} h={76} />
                  <p className="text-[9px] font-bold text-sky-700 mt-1">Metanol</p>
                </div>
                <div className={`absolute right-[14%] bottom-4 text-center transition-opacity ${simPhase === 0 ? 'opacity-100' : 'opacity-20'}`}>
                  <BeakerSVG2 color="#e5e7eb" w={60} h={76} />
                  <p className="text-[9px] font-bold text-slate-600 mt-1">KOH</p>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 bottom-2 text-center">
                  <svg width="100" height="115" viewBox="0 0 110 120">
                    <path d="M25 6 h60 v70 a14 14 0 0 1-14 14 h-32 a14 14 0 0 1-14-14 z"
                      fill="rgba(255,255,255,0.5)" stroke="#0f766e" strokeWidth="3" />
                    <clipPath id="mixClip">
                      <path d="M28 9 h54 v67 a11 11 0 0 1-11 11 h-32 a11 11 0 0 1-11-11 z" />
                    </clipPath>
                    <g clipPath="url(#mixClip)">
                      <rect x="28" y="40" width="54" height="48" fill="#bae6fd" opacity="0.85" />
                      {simPhase >= 2 && <rect x="28" y="40" width="54" height="48" fill="#a3e635" opacity="0.9" />}
                    </g>
                    {simPhase === 1 && (
                      <motion.polygon
                        animate={{ y: [-2, 30] }} transition={{ repeat: Infinity, duration: 1 }}
                        points="55,8 48,22 62,22" fill="#e5e7eb" stroke="#94a3b8" strokeWidth="1.5"
                      />
                    )}
                  </svg>
                  <p className="text-[9px] font-bold text-green-700">Wadah Pencampuran</p>
                </div>
                {simPhase === 2 && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                    className="absolute top-3 left-1/2 -translate-x-1/2 bg-green-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                    ✓ Methoxide terbentuk
                  </motion.div>
                )}
              </div>
              <div className="mt-4 flex justify-center">
                {simPhase === 0 && (
                  <Button onClick={startMix} variant="amber"><Zap size={18} /> Mulai Simulasi Pencampuran</Button>
                )}
                {simPhase === 1 && (
                  <div className="flex items-center gap-2 text-sm font-bold text-sky-700">
                    <Timer size={16} className="animate-spin" /> Mengaduk dan melarutkan KOH…
                  </div>
                )}
                {simPhase === 2 && (
                  <div className="flex items-center gap-2 text-sm font-bold text-green-700">
                    <CheckCircle2 size={16} /> Methoxide siap (simulasi).
                  </div>
                )}
              </div>
            </Card>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <InfoBox type="info" title="Tujuan pembentukan methoxide">
          KOH bereaksi dengan metanol menghasilkan ion metoksida — "tangan" kimia yang memutus ikatan ester trigliserida
          minyak, lalu memasangkan gugus metil membentuk metil ester (biodiesel). Inti reaksi transesterifikasi.
        </InfoBox>
        <InfoBox type="danger" title="BAHAN BERBAHAYA — bukan instruksi nyata">
          Campuran methoxide <b>sangat berbahaya</b> (toksik + korosif). Simulasi digital ini <b>tidak boleh dianggap
          instruksi</b> untuk melakukan pencampuran mandiri. Parameter operasional nyata (takaran, suhu, urutan) wajib
          mengikuti <b>SOP laboratorium yang telah divalidasi guru</b>.
        </InfoBox>
      </div>

      <StepFooter
        onBack={() => goTo('penyaringan')}
        onNext={finish}
        nextDisabled={simPhase !== 2}
        nextLabel={simPhase === 2
          ? `Lanjut ke ${route === '2-tahap' ? 'Esterifikasi (tahap 1 dari 2)' : 'Transesterifikasi'}`
          : 'Selesaikan simulasi dulu'
        }
      />
    </Page>
  );
}
