import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitBranch, Eye, Tag, ArrowRight, CheckCircle2, XCircle, ArrowDown } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, Page, InfoBox, StepFooter, Button, FunnelSepSVG } from '../components/ui.jsx';

export default function Pemisahan() {
  const { goTo, completeStep, showToast, process, setProcessField, route, steps } = useApp();
  const two = route === '2-tahap';
  const stepNo = steps.findIndex((s) => s.path === 'pemisahan') + 1 || 6;

  const [settled, setSettled] = useState(false); // amati pemisahan
  const [identOpen, setIdentOpen] = useState(false);
  const [answer, setAnswer] = useState(null); // {layer, choice}
  const [correct, setCorrect] = useState(false);
  const [drained, setDrained] = useState(false);

  const observe = () => {
    setSettled(true);
    showToast('Campuran mengendap 30 menit (simulasi dipercepat). Dua lapisan terbentuk!', 'info');
  };

  const choose = (layer, choice) => {
    setAnswer({ layer, choice });
    // lapisan atas = biodiesel, bawah = gliserol
    const ok = (layer === 'atas' && choice === 'biodiesel') || (layer === 'bawah' && choice === 'gliserol');
    setCorrect(ok);
    // catat jumlah percobaan untuk rarity
    setProcessField({ layerCorrectAttempts: (process.layerCorrectAttempts || 0) + 1 });
    if (ok) showToast('Benar! Lapisan atas biodiesel (densitas kecil), bawah gliserol (densitas besar).', 'ok');
    else showToast('Belum tepat. Perhatikan perbedaan densitas: biodiesel ±0,88 g/mL, gliserol ±1,26 g/mL.', 'warning');
  };

  const drain = () => {
    if (!correct) { showToast('Identifikasi lapisan dengan benar dulu sebelum mengeluarkan gliserol.', 'warning'); return; }
    setDrained(true);
    showToast('Gliserol dikeluarkan lewat keran bawah. Biodiesel tersisa di corong.', 'ok');
  };

  const finish = () => {
    if (!drained) return;
    completeStep('pemisahan');
    showToast('Pemisahan selesai. Lanjut ke pencucian biodiesel.', 'ok');
    setTimeout(() => goTo('pencucian'), 900);
  };

  return (
    <Page title={`Tahap ${stepNo} — Pemisahan Gliserol & Biodiesel${two ? ' (Pemisahan Kedua)' : ''}`} subtitle="Gunakan corong pisah: endapkan, identifikasi, lalu keluarkan lapisan bawah melalui keran."
      icon={<GitBranch size={22} />}>
      <div className="grid md:grid-cols-2 gap-5">
        {/* VISUAL */}
        <Card className="p-6 bg-gradient-to-b from-white to-sky-50/60">
          <div className="flex justify-center relative">
            <motion.div animate={settled ? { y: [0, 4, 0] } : {}} transition={settled ? { repeat: Infinity, duration: 4 } : {}}>
              <FunnelSepSVG
                className="w-44 md:w-52"
                topColor={drained ? '#4ade80' : '#a3e635'}
                bottomColor={drained ? 'rgba(255,255,255,0.15)' : '#78350f'}
                top={settled ? 0.42 : 0.7}
              />
            </motion.div>
            {/* label lapisan */}
            <AnimatePresence>
              {settled && !drained && (
                <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="absolute top-8 -left-1 md:left-2">
                  <div className="bg-green-600 text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow">Lapisan ATAS — ±0,88 g/mL</div>
                </motion.div>
              )}
              {settled && !drained && (
                <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="absolute bottom-20 -right-1 md:right-2">
                  <div className="bg-amber-800 text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow">Lapisan BAWAH — ±1,26 g/mL</div>
                </motion.div>
              )}
              {drained && (
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="absolute top-4 left-1/2 -translate-x-1/2 bg-green-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                  ✓ Gliserol dikeluarkan
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {!settled && (
            <p className="text-center text-xs text-slate-500 mt-4">Campuran reaksi masih teraduk rata. Klik “Amati Hasil Pemisahan”.</p>
          )}
        </Card>

        {/* KONTROL */}
        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="font-bold text-green-900 mb-3">Langkah Pemisahan</h3>
            <div className="space-y-2.5">
              <Button variant={settled ? 'secondary' : 'primary'} disabled={settled} onClick={observe} className="w-full">
                <Eye size={17} /> Amati Hasil Pemisahan
              </Button>
              <Button variant={settled && !correct ? 'primary' : 'secondary'} disabled={!settled || correct} onClick={() => setIdentOpen(true)} className="w-full">
                <Tag size={17} /> Identifikasi Lapisan
              </Button>
              <Button variant={correct && !drained ? 'primary' : 'secondary'} disabled={!correct || drained} onClick={drain} className="w-full">
                <ArrowDown size={17} /> Keluarkan Gliserol (keran bawah)
              </Button>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[{ l: 'Amati', d: settled }, { l: 'Identifikasi', d: correct }, { l: 'Buang gliserol', d: drained }].map((s, i) => (
                <div key={i} className={`rounded-xl p-2 text-[10px] font-bold border-2 ${s.d ? 'border-green-500 bg-green-50 text-green-700' : 'border-slate-200 text-slate-400'}`}>
                  {s.d ? '✓ ' : ''}{s.l}
                </div>
              ))}
            </div>
          </Card>

          <InfoBox type="info" title="Prinsip pemisahan">
            Biodiesel dan gliserol <b>tidak bercampur</b> karena beda kepolaran. Gliserol memiliki <b>densitas lebih besar</b>
            (±1,26 g/mL) sehingga mengendap di bawah; biodiesel (±0,88 g/mL) mengapung di atas. Corong pisah memisahkan keduanya
            dengan membuka keran bawah secara bertahap — pemisahan berbasis <b>perbedaan massa jenis</b>.
          </InfoBox>
        </div>
      </div>

      {/* MODAL identifikasi */}
      <AnimatePresence>
        {identOpen && !correct && (
          <motion.div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIdentOpen(false)}>
            <motion.div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl"
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} onClick={(e) => e.stopPropagation()}>
              <h3 className="font-bold text-green-900 mb-1">Identifikasi Lapisan</h3>
              <p className="text-sm text-slate-600 mb-4">Pilih identitas yang benar untuk masing-masing lapisan. Kamu harus benar untuk melanjutkan.</p>

              {[
                { layer: 'atas', q: 'Lapisan ATAS (hijau, mengapung) adalah…', opts: ['biodiesel', 'gliserol'] },
                { layer: 'bawah', q: 'Lapisan BAWAH (cokelat, mengendap) adalah…', opts: ['biodiesel', 'gliserol'] },
              ].map((it) => {
                const sel = answer?.layer === it.layer ? answer.choice : null;
                return (
                  <div key={it.layer} className="mb-4">
                    <p className="text-sm font-bold text-slate-700 mb-2">{it.q}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {it.opts.map((o) => (
                        <button key={o} onClick={() => choose(it.layer, o)}
                          className={`py-2.5 rounded-xl border-2 font-bold text-sm capitalize transition ${
                            sel === o
                              ? o === (it.layer === 'atas' ? 'biodiesel' : 'gliserol')
                                ? 'border-green-500 bg-green-50 text-green-700'
                                : 'border-red-400 bg-red-50 text-red-600'
                              : 'border-slate-200 text-slate-600 hover:border-sky-400'
                          }`}>
                        {o}
                      </button>
                      ))}
                    </div>
                  </div>
                );
              })}
              {answer && !correct && (
                <p className="text-xs font-bold text-red-600">Belum tepat — ingat: yang lebih ringan (densitas kecil) berada di atas.</p>
              )}
              {correct && <p className="text-xs font-bold text-green-700">✓ Identifikasi benar! Klik di luar untuk menutup, lalu keluarkan gliserol.</p>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <StepFooter onBack={() => goTo('reaksi')} onNext={finish} nextDisabled={!drained} nextLabel={drained ? 'Lanjut ke Pencucian' : 'Selesaikan pemisahan'} />
    </Page>
  );
}
