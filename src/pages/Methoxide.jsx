import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, FlaskConical, Zap, ArrowDown, Beaker, Timer, CheckCircle2 } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, Page, InfoBox, StepFooter, Button } from '../components/ui.jsx';

export default function Methoxide() {
  const { goTo, completeStep, showToast, route } = useApp();
  const [phase, setPhase] = useState(0); // 0 belum, 1 menuang, 2 terbentuk

  const startMix = () => {
    setPhase(1);
    setTimeout(() => { setPhase(2); showToast('Methoxide terbentuk — hanya dalam simulasi. Jangan dicoba nyata!', 'ok'); }, 2600);
  };

  const finish = () => {
    completeStep('methoxide');
    showToast('Methoxide siap (simulasi). Lanjut ke reaksi.', 'ok');
    setTimeout(() => goTo('reaksi'), 900);
  };

  return (
    <Page title="Tahap 4 — Pembuatan Methoxide" subtitle="Pencampuran metanol dan KOH menghasilkan larutan methoxide, reaktor aktif transesterifikasi (simulasi edukatif)."
      icon={<Droplets size={22} />}>
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <Card className="p-4 text-center">
          <div className="h-24 flex items-center justify-center">
            <div className="relative">
              <BeakerSVG2 color="#bae6fd" label="Metanol" danger />
            </div>
          </div>
          <p className="font-bold text-sky-800 text-sm mt-2">Metanol</p>
          <p className="text-[11px] text-slate-500 mt-1">Pemasok gugus metil pembentuk metil ester (biodiesel). Reaktor alkohol.</p>
        </Card>
        <Card className="p-4 text-center">
          <div className="h-24 flex items-center justify-center">
            <BeakerSVG2 color="#e5e7eb" label="KOH" danger />
          </div>
          <p className="font-bold text-slate-800 text-sm mt-2">KOH (katalis)</p>
          <p className="text-[11px] text-slate-500 mt-1">Mempercepat reaksi; mengubah metanol menjadi methoxide yang menyerang trigliserida.</p>
        </Card>
        <Card className="p-4 text-center">
          <div className="h-24 flex items-center justify-center">
            <BeakerSVG2 color="#a3e635" label="Methoxide" />
          </div>
          <p className="font-bold text-green-800 text-sm mt-2">Methoxide</p>
          <p className="text-[11px] text-slate-500 mt-1">Campuran aktif yang memecah minyak menjadi biodiesel dan gliserol.</p>
        </Card>
      </div>

      {/* SIMULASI PENCAMPURAN */}
      <Card className="p-6 md:p-8">
        <h3 className="font-bold text-green-900 mb-4 flex items-center gap-2"><FlaskConical size={18} className="text-green-600" /> Simulasi Pencampuran</h3>
        <div className="relative h-56 rounded-2xl bg-gradient-to-b from-sky-50 to-green-50 border border-green-100 overflow-hidden">
          {/* beaker metanol */}
          <div className="absolute left-[14%] bottom-4 text-center">
            <BeakerSVG2 color="#bae6fd" w={64} h={80} />
            <p className="text-[10px] font-bold text-sky-700 mt-1">Metanol</p>
          </div>
          {/* beaker KOH */}
          <div className={`absolute right-[14%] bottom-4 text-center transition-opacity ${phase === 0 ? 'opacity-100' : 'opacity-20'}`}>
            <BeakerSVG2 color="#e5e7eb" w={64} h={80} />
            <p className="text-[10px] font-bold text-slate-600 mt-1">KOH</p>
          </div>

          {/* wadah pencampuran */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-2 text-center">
            <svg width="110" height="120" viewBox="0 0 110 120">
              <path d="M25 6 h60 v70 a14 14 0 0 1-14 14 h-32 a14 14 0 0 1-14-14 z" fill="rgba(255,255,255,0.5)" stroke="#0f766e" strokeWidth="3" />
              <clipPath id="mixClip"><path d="M28 9 h54 v67 a11 11 0 0 1-11 11 h-32 a11 11 0 0 1-11-11 z" /></clipPath>
              <g clipPath="url(#mixClip)">
                <rect x="28" y="40" width="54" height="48" fill="#bae6fd" opacity="0.85" />
                {phase >= 2 && <rect x="28" y="40" width="54" height="48" fill="#a3e635" opacity="0.9" className="liquid-swirl" />}
              </g>
              {phase === 1 && (
                <motion.polygon
                  animate={{ y: [-2, 30] }} transition={{ repeat: Infinity, duration: 1 }}
                  points="55,8 48,22 62,22" fill="#e5e7eb" stroke="#94a3b8" strokeWidth="1.5"
                />
              )}
            </svg>
            <p className="text-[10px] font-bold text-green-700">Wadah Pencampuran</p>
          </div>

          {/* aliran tuang */}
          <AnimatePresence>
            {phase === 1 && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute left-[26%] top-8">
                <svg width="140" height="60" viewBox="0 0 140 60">
                  <path d="M10 8 Q70 4 100 40" stroke="#bae6fd" strokeWidth="5" fill="none" strokeLinecap="round" className="flow-line" />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>

          {phase === 2 && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-4 left-1/2 -translate-x-1/2 bg-green-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
              ✓ Methoxide terbentuk
            </motion.div>
          )}
        </div>

        <div className="mt-4 flex justify-center">
          {phase === 0 && (
            <Button onClick={startMix} variant="amber"><Zap size={18} /> Mulai Simulasi Pencampuran</Button>
          )}
          {phase === 1 && (
            <div className="flex items-center gap-2 text-sm font-bold text-sky-700"><Timer size={16} className="animate-spin" /> Mengaduk dan melarutkan KOH…</div>
          )}
          {phase === 2 && (
            <div className="flex items-center gap-2 text-sm font-bold text-green-700"><CheckCircle2 size={16} /> Methoxide siap untuk reaksi (simulasi).</div>
          )}
        </div>
      </Card>

      <div className="mt-5 space-y-4">
        <InfoBox type="info" title="Tujuan pembentukan methoxide">
          KOH bereaksi dengan metanol menghasilkan ion metoksida — “tangan” kimia yang memutus ikatan ester trigliserida
          minyak, lalu memasangkan gugus metil untuk membentuk metil ester (biodiesel). Inilah inti reaksi transesterifikasi.
        </InfoBox>
        <InfoBox type="danger" title="BAHAN BERBAHAYA — bukan instruksi nyata">
          Campuran methoxide <b>sangat berbahaya</b> (toksik + korosif). Simulasi digital ini <b>tidak boleh dianggap
          instruksi</b> untuk melakukan pencampuran secara mandiri. Parameter operasional nyata (takaran, suhu, urutan)
          wajib mengikuti <b>SOP laboratorium yang telah divalidasi guru</b>.
        </InfoBox>
      </div>

      <StepFooter onBack={() => goTo('analisis')} onNext={finish} nextDisabled={phase !== 2} nextLabel={phase === 2 ? `Lanjut ke Reaksi (${route === '2-tahap' ? 'Esterifikasi dulu' : 'Transesterifikasi'})` : 'Selesaikan simulasi dulu'} />
    </Page>
  );
}

// Beaker kecil parametrik
function BeakerSVG2({ color, label, danger, w = 56, h = 72 }) {
  return (
    <svg width={w} height={h} viewBox="0 0 80 100">
      <path d="M20 12 h40 v60 a12 12 0 0 1-12 12 h-16 a12 12 0 0 1-12-12 v-60" fill="rgba(255,255,255,0.4)" stroke={danger ? '#dc2626' : '#0f766e'} strokeWidth="3" strokeLinecap="round" />
      <path d="M24 46 h32 v26 a8 8 0 0 1-8 8 h-16 a8 8 0 0 1-8-8 z" fill={color} opacity="0.9" />
      {danger && <rect x="26" y="20" width="28" height="16" rx="2" fill="none" stroke="#dc2626" strokeWidth="1.5" />}
    </svg>
  );
}
