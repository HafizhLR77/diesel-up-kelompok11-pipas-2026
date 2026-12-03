import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Waves, Droplet, Hand, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, Page, InfoBox, StepFooter, Button } from '../components/ui.jsx';

export default function Pencucian() {
  const { goTo, completeStep, showToast, process, setProcessField, steps } = useApp();
  const stepNo = steps.findIndex((s) => s.path === 'pencucian') + 1 || 8;

  const [method, setMethod] = useState(null); // 'gentle' | 'rough'
  const [emulsion, setEmulsion] = useState(false);
  const [washing, setWashing] = useState(false);
  const [washed, setWashed] = useState(false);
  const [drained, setDrained] = useState(false);
  const [washCycles, setWashCycles] = useState(0); // jumlah siklus pencucian

  const chooseMethod = (m) => {
    setMethod(m);
    setEmulsion(false);
    if (m === 'rough') {
      setWashing(false);
      setEmulsion(true);
      setProcessField({ washGentle: false });
      showToast('Terlalu kasar! Terbentuk emulsi (sabun + air + biodiesel menyatu) yang sulit dipisah.', 'warning');
    } else {
      setEmulsion(false);
      setProcessField({ washGentle: true });
    }
  };

  const wash = () => {
    setWashing(true);
    setTimeout(() => {
      setWashing(false);
      setWashed(true);
      const newCount = washCycles + 1;
      setWashCycles(newCount);
      // Update total washCount di process state
      setProcessField({ washCount: newCount });
      if (newCount < 3) {
        showToast(`Pencucian ke-${newCount} berhasil. Disarankan 3-4 kali pencucian untuk hasil optimal.`, 'info');
      } else {
        showToast(`Pencucian ke-${newCount} berhasil: katalis, sabun, metanol, dan pengotor larut ke air.`, 'ok');
      }
    }, 3000);
  };

  const drain = () => {
    setDrained(true);
    showToast('Air pencuci (bawah) dipisahkan. Biodiesel bersih siap dikeringkan.', 'ok');
  };

  const finish = () => {
    completeStep('pencucian');
    showToast(`Pencucian tuntas (${washCycles}x). Lanjut ke pengeringan.`, 'ok');
    setTimeout(() => goTo('pengeringan'), 900);
  };

  // warna emulsi vs bersih
  const bioColor = emulsion ? '#d9a441' : washed ? '#4ade80' : '#a3e635';
  const waterColor = '#7dd3fc';

  return (
    <Page title={`Tahap ${stepNo} — Pencucian Biodiesel`} subtitle="Biodiesel mentah masih mengandung sisa katalis, sabun, metanol, dan pengotor — pencucian dengan air hangat mengangkatnya."
      icon={<Waves size={22} />}>
      <div className="grid md:grid-cols-2 gap-5">
        {/* VISUAL */}
        <Card className="p-6 bg-gradient-to-b from-white to-sky-50/60">
          <div className="flex justify-center">
            <svg width="180" height="230" viewBox="0 0 180 230">
              {/* wadah */}
              <path d="M45 8 h90 v150 a20 20 0 0 1-20 20 h-50 a20 20 0 0 1-20-20 z"
                fill="rgba(255,255,255,0.45)" stroke="#0f766e" strokeWidth="3" />
              <clipPath id="washClip"><path d="M50 13 h80 v145 a15 15 0 0 1-15 15 h-50 a15 15 0 0 1-15-15 z" /></clipPath>
              <g clipPath="url(#washClip)">
                {/* biodiesel */}
                <rect x="45" y="40" width="95" height="70" fill={bioColor} opacity="0.9" />
                {washing && <g className="liquid-swirl" style={{ transformOrigin: '90px 100px' }}><circle cx="90" cy="95" r="30" fill="#fff" opacity="0.18" /></g>}
                {emulsion && [0, 1, 2, 3, 4].map((i) => (
                  <circle key={i} cx={60 + i * 15} cy={70} r="8" fill="#fde68a" opacity="0.5" />
                ))}
                {/* air di bawah */}
                {washed && <rect x="45" y="110" width="95" height="60" fill={waterColor} opacity="0.85" />}
                {drained && <rect x="45" y="110" width="95" height="60" fill="#e2f8ff" opacity="0.4" />}
              </g>
              {/* gayung air */}
              <g transform="translate(140, 10)">
                <path d="M0 0 h24 v14 q6 14 -12 14 q-18 0 -12-14 z" fill={waterColor} stroke="#0284c7" strokeWidth="2" />
                {washing && <rect x="8" y="26" width="4" height="40" fill={waterColor} opacity="0.7" className="flow-line" />}
              </g>
              {drained && (
                <g>
                  <rect x="84" y="178" width="12" height="30" fill={waterColor} stroke="#0284c7" strokeWidth="2" />
                  <text x="120" y="200" fontSize="9" fontWeight="bold" fill="#0369a1">air dibuang</text>
                </g>
              )}
            </svg>
          </div>
          <p className="text-center text-[11px] text-slate-500 mt-3">
            {emulsion ? 'EMULSI: lapisan menyatu, sulit dipisah (akibat pencucian kasar)' :
             washed ? 'Air pencuci (biru, bawah) melarutkan pengotor; biodiesel (hijau, atas) memisah' :
             'Biodiesel mentah + air pencuci hangat'}
          </p>
        </Card>

        {/* KONTROL */}
        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="font-bold text-green-900 mb-3">Pilih Teknik Pencucian</h3>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => chooseMethod('gentle')}
                className={`p-3 rounded-xl border-2 font-bold text-xs text-center transition ${method === 'gentle' ? 'border-green-500 bg-green-50 text-green-700' : 'border-slate-200 text-slate-600 hover:border-green-300'}`}>
                <Hand size={20} className="mx-auto mb-1.5 text-green-600" />
                Perlahan / Lembut<br />(tuang air hangat pelan-pelan)
              </button>
              <button onClick={() => chooseMethod('rough')}
                className={`p-3 rounded-xl border-2 font-bold text-xs text-center transition ${method === 'rough' ? 'border-red-400 bg-red-50 text-red-600' : 'border-slate-200 text-slate-600 hover:border-red-300'}`}>
                <AlertTriangle size={20} className="mx-auto mb-1.5 text-red-500" />
                Kasar / Diaduk<br />(cepat dan bergejolak)
              </button>
            </div>
            <AnimatePresence>
              {emulsion && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-3">
                  <InfoBox type="danger" title="Terbentuk emulsi!">
                    Sabun + air + biodiesel menyatu menjadi emulsi krem yang sangat sulit dipisah. Ini alasan pencucian
                    harus hati-hati. <button className="font-bold underline text-amber-800" onClick={() => chooseMethod('gentle')}>Coba ulang dengan cara lembut</button>.
                  </InfoBox>
                </motion.div>
              )}
            </AnimatePresence>
            <div className="mt-4 flex gap-2">
              <Button disabled={method !== 'gentle' || washing} onClick={wash} variant="primary" className="flex-1">
                <Droplet size={16} /> {washing ? 'Mencuci...' : 'Lakukan Pencucian'}
              </Button>
              {washed && !drained && (
                <Button onClick={drain} variant="secondary" className="flex-1">
                  Pisahkan Air
                </Button>
              )}
            </div>
            
            {/* Counter pencucian */}
            {washCycles > 0 && (
              <div className="mt-3 bg-sky-50 border-2 border-sky-300 rounded-xl p-3">
                <p className="text-sm font-bold text-sky-800 text-center">
                  Pencucian: {washCycles}x {washCycles >= 3 ? '✓ Optimal (3-4x)' : '⚠️ Kurang (minimal 3x)'}
                </p>
                {washed && drained && washCycles < 4 && (
                  <Button onClick={() => { setWashed(false); setDrained(false); }} variant="secondary" className="w-full mt-2 text-xs">
                    Cuci Lagi (untuk hasil lebih baik)
                  </Button>
                )}
              </div>
            )}
          </Card>

          <InfoBox type="info" title="Mengapa biodiesel perlu dicuci?">
            <ul className="list-disc pl-4 space-y-0.5">
              <li>Sisa <b>katalis (KOH)</b> korosif terhadap mesin dan tangki.</li>
              <li><b>Sabun</b> terbentuk dari FFA + katalis; menyumbat filter.</li>
              <li><b>Metanol</b> sisa menurunkan titik nyala dan beracun.</li>
              <li>Pengotor lain ikut terlarut ke air pencuci.</li>
            </ul>
          </InfoBox>
          <InfoBox type="warn" title="Dampak pencucian tidak sempurna">
            Biodiesel yang masih mengandung katalis, sabun, dan metanol berkualitas buruk, cepat rusak saat disimpan,
            dan merusak komponen mesin diesel. Air pencuci mudah dikenali: lapisan biru transparan di bawah biodiesel.
          </InfoBox>
        </div>
      </div>

      <StepFooter onBack={() => goTo('pemisahan')} onNext={finish} nextDisabled={!drained || washCycles < 1} nextLabel={drained ? 'Lanjut ke Pengeringan' : 'Selesaikan pencucian'} />
    </Page>
  );
}
