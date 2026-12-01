import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Repeat, Thermometer, Magnet, ArrowDown, Play, CheckCircle2, Flame, Info } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, Page, InfoBox, StepFooter, Button, Modal } from '../components/ui.jsx';

const L = ({ t }) => <div className="flex justify-center"><span className="text-green-600">↓</span></div>;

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
  const { route, goTo, completeStep, showToast } = useApp();
  const two = route === '2-tahap';

  const [estRun, setEstRun] = useState(false);
  const [estProg, setEstProg] = useState(0);
  const [estDone, setEstDone] = useState(false);

  const [trRun, setTrRun] = useState(false);
  const [trProg, setTrProg] = useState(0);
  const [trDone, setTrDone] = useState(false);

  const [theory, setTheory] = useState(false);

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

  const canRunTr = two ? estDone : true;
  const allDone = trDone;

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
              onRun={() => setEstRun(true)} />
          </div>
        )}
        <div>
          <h3 className="font-extrabold text-green-800 mb-2 flex items-center gap-2"><FlaskConical size={17} /> {two ? 'Tahap 2: ' : ''}Transesterifikasi (katalis basa)</h3>
          <ReaksiBench stage="tr" temp="60–65" progress={trProg} running={trRun} done={trDone}
            label="Transesterifikasi" color="#fde047"
            catalyst="Minyak + methoxide → biodiesel (metil ester) + gliserol — parameter sesuai SOP."
            onRun={() => { if (!canRunTr) { showToast('Selesaikan esterifikasi dulu!', 'warning'); return; } setTrRun(true); }} />
          {!canRunTr && <p className="text-xs font-bold text-amber-600 mt-2 text-center">Selesaikan esterifikasi terlebih dahulu untuk membuka tahap ini.</p>}
        </div>
      </div>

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
          <p><b>Transesterifikasi</b> (kedua jalur): trigliserida + 3 metanol → 3 metil ester + gliserol, dengan katalis <b>basa</b> (KOH).
          Biodiesel yang terbentuk bercampur gliserol, dipisahkan lewat corong pisah.</p>
          <InfoBox type="warn">Suhu, takaran, dan durasi pada simulasi bersifat edukatif — praktikum nyata wajib mengikuti SOP guru.</InfoBox>
        </div>
      </Modal>
    </Page>
  );
}
