import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Droplets, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, Page, InfoBox, StepFooter, Button } from '../components/ui.jsx';

const FILTER_OPTIONS = [
  {
    id: 'kasar',
    label: 'Saringan Kasar',
    desc: 'Kain biasa / kasa berlubang besar. Partikel makanan besar tersaring, partikel halus (arang, debu) masih lolos.',
    warn: 'Minyak masih kotor. Reaksi terganggu: partikel mengonsumsi katalis dan menurunkan konversi. Rarity berkurang.',
    icon: '🕸️',
    quality: 'kasar',
    color: 'border-amber-400 bg-amber-50',
    activeColor: 'border-amber-500 bg-amber-100 ring-2 ring-amber-400',
  },
  {
    id: 'sedang',
    label: 'Saringan Sedang',
    desc: 'Kain katun rapat atau kertas saring biasa. Sebagian besar partikel tersaring, beberapa partikel halus masih lolos.',
    warn: 'Cukup baik, namun ada residu kecil yang mungkin mengganggu pemisahan gliserol.',
    icon: '📄',
    quality: 'sedang',
    color: 'border-sky-400 bg-sky-50',
    activeColor: 'border-sky-500 bg-sky-100 ring-2 ring-sky-400',
  },
  {
    id: 'halus',
    label: 'Saringan Halus',
    desc: 'Kertas saring laboratorium atau filter nilon halus. Hampir semua partikel dan koloid tersaring, minyak bersih.',
    warn: null,
    icon: '🔬',
    quality: 'halus',
    color: 'border-green-400 bg-green-50',
    activeColor: 'border-green-500 bg-green-100 ring-2 ring-green-400',
  },
];

const OIL_VOLUME_OPTS = [0.5, 1, 2, 3];

export default function Penyaringan() {
  const { goTo, completeStep, showToast, process, setProcessField, oil } = useApp();
  const [filtering, setFiltering] = useState(false);
  const [filtered, setFiltered] = useState(process.filtered && process.oilVolume ? true : false);
  const [chosen, setChosen] = useState(process.filterQuality || null);
  const [oilVol, setOilVol] = useState(process.oilVolume || '');

  const startFilter = () => {
    if (!oilVol || isNaN(parseFloat(oilVol)) || parseFloat(oilVol) <= 0) {
      showToast('Masukkan volume minyak jelantah terlebih dahulu.', 'warning');
      return;
    }
    if (!chosen) {
      showToast('Pilih jenis saringan terlebih dahulu.', 'warning');
      return;
    }
    setFiltering(true);
    setTimeout(() => {
      setFiltering(false);
      setFiltered(true);
      const opt = FILTER_OPTIONS.find((o) => o.id === chosen);
      setProcessField({ filtered: true, filterQuality: chosen, oilVolume: oilVol });
      showToast(
        opt.id === 'halus' ? 'Penyaringan halus berhasil — minyak bersih dan siap diproses!' :
        opt.id === 'sedang' ? 'Penyaringan sedang selesai. Ada residu kecil tersisa.' :
        'Penyaringan kasar selesai. Minyak masih mengandung partikel halus.',
        opt.id === 'halus' ? 'ok' : opt.id === 'sedang' ? 'info' : 'warning'
      );
    }, 2800);
  };

  const finish = () => {
    if (!filtered) {
      showToast('Selesaikan penyaringan dulu.', 'warning');
      return;
    }
    completeStep('penyaringan');
    showToast('Penyaringan selesai. Lanjut ke pembuatan methoxide.', 'ok');
    setTimeout(() => goTo('methoxide'), 900);
  };

  const selectedOpt = FILTER_OPTIONS.find((o) => o.id === chosen);
  const oilColorBefore = oil?.kondisi === 'sangat-kotor' ? '#78350f' : oil?.kondisi === 'keruh' ? '#a16207' : '#d97706';
  const oilColorAfter = chosen === 'halus' ? '#fbbf24' : chosen === 'sedang' ? '#d97706' : '#a16207';
  const oilOpacityAfter = chosen === 'halus' ? 0.7 : chosen === 'sedang' ? 0.8 : 0.9;

  return (
    <Page
      title="Tahap 3b — Penyaringan Minyak Jelantah"
      subtitle="Minyak jelantah mengandung sisa partikel makanan dan koloid. Penyaringan sebelum reaksi menentukan kualitas biodiesel."
      icon={<Filter size={22} />}
    >
      <div className="grid md:grid-cols-2 gap-5 mb-5">
        {/* VISUAL */}
        <Card className="p-6 bg-gradient-to-b from-amber-50 to-white">
          <h3 className="font-bold text-amber-900 mb-4 text-sm flex items-center gap-2"><Droplets size={16} className="text-amber-600" /> Visual Penyaringan</h3>
          <div className="flex justify-center items-end gap-6">
            {/* Wadah sebelum */}
            <div className="text-center">
              <svg width="80" height="110" viewBox="0 0 80 110">
                <path d="M10 10 h60 v70 a12 12 0 0 1-12 12 h-36 a12 12 0 0 1-12-12 z" fill="rgba(255,255,255,0.4)" stroke="#92400e" strokeWidth="2.5" />
                <clipPath id="preClip"><path d="M13 12 h54 v68 a9 9 0 0 1-9 9 h-36 a9 9 0 0 1-9-9 z" /></clipPath>
                <g clipPath="url(#preClip)">
                  <rect x="10" y="30" width="60" height="62" fill={oilColorBefore} opacity="0.9" />
                  {/* partikel */}
                  {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={18 + i * 11} cy={55 + (i % 2) * 12} r="3.5" fill="#451a03" opacity="0.8" />)}
                </g>
              </svg>
              <p className="text-[10px] font-bold text-amber-800 mt-1">Sebelum</p>
            </div>

            {/* Corong/filter */}
            <AnimatePresence>
              <div className="text-center">
                <svg width="60" height="80" viewBox="0 0 60 80">
                  <path d="M5 5 h50 l-20 40 v20 l-5 8 l-5-8 v-20 z" fill="#fff" stroke="#16a34a" strokeWidth="2.5" />
                  <text x="30" y="22" fontSize="14" textAnchor="middle">{chosen ? selectedOpt?.icon : '?'}</text>
                  {filtering && (
                    <motion.line animate={{ y2: [45, 65, 45] }} transition={{ repeat: Infinity, duration: 0.8 }}
                      x1="30" y1="45" x2="30" y2="65" stroke={oilColorAfter} strokeWidth="4" strokeLinecap="round" />
                  )}
                  {filtered && (
                    <motion.line initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      x1="30" y1="45" x2="30" y2="68" stroke={oilColorAfter} strokeWidth="3" strokeLinecap="round" />
                  )}
                </svg>
                <p className="text-[9px] font-bold text-green-700">Filter</p>
              </div>
            </AnimatePresence>

            {/* Wadah sesudah */}
            <div className="text-center">
              <svg width="80" height="110" viewBox="0 0 80 110">
                <path d="M10 10 h60 v70 a12 12 0 0 1-12 12 h-36 a12 12 0 0 1-12-12 z" fill="rgba(255,255,255,0.4)" stroke="#15803d" strokeWidth="2.5" />
                <clipPath id="postClip"><path d="M13 12 h54 v68 a9 9 0 0 1-9 9 h-36 a9 9 0 0 1-9-9 z" /></clipPath>
                <g clipPath="url(#postClip)">
                  {filtered
                    ? <rect x="10" y="30" width="60" height="62" fill={oilColorAfter} opacity={oilOpacityAfter} />
                    : <rect x="10" y="80" width="60" height="12" fill={oilColorBefore} opacity="0.3" />}
                </g>
                {filtered && chosen !== 'halus' && (
                  <g>
                    {(chosen === 'kasar' ? [0, 1, 2] : [0]).map((i) => (
                      <circle key={i} cx={22 + i * 16} cy={58} r="2.5" fill="#451a03" opacity="0.6" />
                    ))}
                  </g>
                )}
              </svg>
              <p className="text-[10px] font-bold text-green-700 mt-1">Sesudah</p>
            </div>
          </div>

          {/* Indikator status */}
          <div className="mt-4 text-center">
            {filtering && <p className="text-sm font-bold text-amber-700 animate-pulse">🔄 Menyaring minyak…</p>}
            {filtered && !filtering && (
              <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="inline-flex items-center gap-2 bg-green-100 border border-green-300 rounded-xl px-4 py-2 text-sm font-bold text-green-800">
                <CheckCircle2 size={16} /> Penyaringan Selesai — {selectedOpt?.label}
              </motion.div>
            )}
          </div>
        </Card>

        {/* KONTROL */}
        <div className="space-y-4">
          {/* Volume minyak */}
          <Card className="p-5">
            <h3 className="font-bold text-green-900 mb-3 text-sm">Masukkan Volume Minyak Jelantah</h3>
            <div className="flex items-center gap-3">
              <input
                type="number" min="0.1" max="10" step="0.1"
                value={oilVol}
                disabled={filtered}
                onChange={(e) => setOilVol(e.target.value)}
                placeholder="contoh: 1 (dalam Liter)"
                className="flex-1 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white disabled:bg-slate-50"
              />
              <span className="text-sm font-bold text-slate-500">Liter</span>
            </div>
            <div className="flex gap-1.5 mt-2 flex-wrap">
              {OIL_VOLUME_OPTS.map((v) => (
                <button key={v} onClick={() => !filtered && setOilVol(String(v))}
                  disabled={filtered}
                  className={`text-xs px-3 py-1 rounded-lg font-bold border-2 transition ${parseFloat(oilVol) === v ? 'border-green-600 bg-green-50 text-green-700' : 'border-slate-200 text-slate-500 hover:border-green-300'} disabled:opacity-40`}>
                  {v} L
                </button>
              ))}
            </div>
            {oilVol && !isNaN(parseFloat(oilVol)) && parseFloat(oilVol) > 0 && (
              <p className="text-[11px] text-slate-500 mt-2">
                ≈ {(parseFloat(oilVol) * 1000).toFixed(0)} mL | ≈ {(parseFloat(oilVol) * 1000 * 0.88).toFixed(0)} gram
                <span className="ml-1 text-green-600 font-semibold">(asumsi densitas 0,88 g/mL)</span>
              </p>
            )}
          </Card>

          {/* Pilih filter */}
          <Card className="p-5">
            <h3 className="font-bold text-green-900 mb-3 text-sm">Pilih Jenis Saringan</h3>
            <div className="space-y-2">
              {FILTER_OPTIONS.map((opt) => (
                <button key={opt.id} disabled={filtered}
                  onClick={() => !filtered && setChosen(opt.id)}
                  className={`w-full text-left rounded-xl border-2 p-3 transition text-sm font-semibold flex items-start gap-2.5 ${chosen === opt.id ? opt.activeColor : opt.color} disabled:opacity-60`}>
                  <span className="text-xl mt-0.5">{opt.icon}</span>
                  <div>
                    <p className="font-bold text-green-900">{opt.label}</p>
                    <p className="text-[11px] font-normal text-slate-600 mt-0.5">{opt.desc}</p>
                  </div>
                </button>
              ))}
            </div>
            <Button
              className="w-full mt-4"
              onClick={startFilter}
              disabled={filtered || filtering}
            >
              <Filter size={16} />
              {filtering ? 'Menyaring…' : filtered ? 'Penyaringan Selesai ✓' : 'Mulai Penyaringan'}
            </Button>
          </Card>
        </div>
      </div>

      {/* Konsekuensi pilihan */}
      <AnimatePresence>
        {filtered && selectedOpt?.warn && (
          <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-4">
            <InfoBox type="warn" title={`Dampak ${selectedOpt.label}`}>
              {selectedOpt.warn}
            </InfoBox>
          </motion.div>
        )}
        {filtered && !selectedOpt?.warn && (
          <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-4">
            <InfoBox type="ok" title="Penyaringan halus — optimal!">
              Minyak bersih dari partikel. Reaksi transesterifikasi akan berjalan efisien, pemisahan gliserol mudah, dan produk biodiesel berkualitas lebih baik.
            </InfoBox>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edukatif */}
      <div className="space-y-3">
        <InfoBox type="info" title="Mengapa harus disaring?">
          Partikel makanan dan koloid dalam minyak jelantah:
          <ul className="list-disc pl-4 mt-1 space-y-0.5">
            <li>Mengonsumsi sebagian katalis KOH — efisiensi reaksi menurun.</li>
            <li>Mengotori biodiesel mentah, membuat pemisahan gliserol lebih sulit.</li>
            <li>Mengurangi umur simpan biodiesel dan berpotensi menyumbat filter mesin.</li>
          </ul>
        </InfoBox>
        <InfoBox type="info" title="Hubungan dengan volume minyak">
          Volume minyak yang kamu masukkan di sini akan menjadi dasar perhitungan <b>takaran metanol dan KOH</b> pada tahap Methoxide berikutnya.
        </InfoBox>
      </div>

      <StepFooter
        onBack={() => goTo('analisis')}
        onNext={finish}
        nextDisabled={!filtered}
        nextLabel={filtered ? 'Lanjut ke Pembuatan Methoxide' : 'Selesaikan penyaringan dulu'}
      />
    </Page>
  );
}
