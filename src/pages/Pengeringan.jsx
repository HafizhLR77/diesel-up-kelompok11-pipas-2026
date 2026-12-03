import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Wind, Flame, Droplet, Droplets, CheckCircle2 } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, Page, InfoBox, StepFooter, Button, ErlenmeyerSVG } from '../components/ui.jsx';

export default function Pengeringan() {
  const { goTo, completeStep, showToast, setProcessField, steps } = useApp();
  const stepNo = steps.findIndex((s) => s.path === 'pengeringan') + 1 || 9;
  const [heater, setHeater] = useState(false);
  const [dryness, setDryness] = useState(0); // 0 = masih berair, 100 = kering
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!heater) return;
    const t = setInterval(() => setDryness((d) => {
      if (d >= 100) { clearInterval(t); setHeater(false); setDone(true); setProcessField({ dried: true }); showToast('Biodiesel kering — produk siap!', 'ok'); return 100; }
      return d + 4;
    }), 150);
    return () => clearInterval(t);
  }, [heater]);

  const finish = () => {
    if (!done) return;
    completeStep('pengeringan');
    showToast('Pengeringan tuntas. Biodiesel selesai diproses!', 'ok');
    setTimeout(() => goTo('hasil'), 900);
  };

  return (
    <Page title={`Tahap ${stepNo} — Pengeringan Biodiesel`} subtitle="Menguapkan sisa air setelah pencucian agar biodiesel murni dan berkualitas."
      icon={<Wind size={22} />}>
      <div className="grid md:grid-cols-2 gap-5">
        <Card className="p-6 bg-gradient-to-b from-white to-amber-50/50">
          <div className="flex justify-center gap-6 items-end">
            {/* sebelum */}
            <div className="text-center">
              <ErlenmeyerSVG className="w-28" liquid={dryness < 100 ? '#84cc16' : '#4ade80'} drying={heater && dryness < 100} />
              <p className="text-[10px] font-bold mt-1 text-slate-600">
                {dryness < 100 ? `Masih mengandung air (${100 - dryness}%)` : 'Bersih & kering'}
              </p>
            </div>
            {/* pemanas */}
            <div className="text-center pb-2">
              <div className={`w-24 h-14 rounded-xl flex items-center justify-center border-2 transition ${heater ? 'border-red-400 bg-red-50' : 'border-slate-300 bg-slate-50'}`}>
                <Flame size={26} className={heater ? 'text-red-500 animate-pulse' : 'text-slate-400'} />
              </div>
              <p className="text-[9px] font-bold text-slate-500 mt-1">Pemanas lembut<br />(sesuai SOP)</p>
              <button onClick={() => setHeater((h) => !h)} disabled={done}
                className={`mt-2 text-xs font-bold px-4 py-2 rounded-xl shadow transition ${heater ? 'bg-red-500 text-white' : 'bg-amber-400 text-amber-950 hover:bg-amber-300'}`}>
                {heater ? 'Matikan' : 'Nyalakan Pemanas'}
              </button>
            </div>
          </div>

          <div className="mt-5">
            <div className="flex justify-between text-[10px] font-bold text-slate-500 mb-1">
              <span>Kelembapan</span><span>{100 - dryness}% air</span>
            </div>
            <div className="h-3 bg-sky-100 rounded-full overflow-hidden border border-sky-200">
              <div className="h-full bg-gradient-to-r from-sky-500 to-sky-300 rounded-full transition-all" style={{ width: `${100 - dryness}%` }} />
            </div>
            <div className="flex justify-between text-[10px] font-bold text-slate-500 mt-2 mb-1">
              <span>Kekeringan</span><span>{dryness}%</span>
            </div>
            <div className="h-3 bg-green-100 rounded-full overflow-hidden border border-green-200">
              <div className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all" style={{ width: `${dryness}%` }} />
            </div>
          </div>

          {done && (
            <motion.p initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="text-center text-sm font-bold text-green-700 mt-4 flex items-center justify-center gap-1.5">
              <CheckCircle2 size={16} /> Biodiesel telah melalui proses pengeringan
            </motion.p>
          )}
        </Card>

        <div className="space-y-4">
          <InfoBox type="info" title="Tujuan pengeringan">
            Air sisa pencucian membuat biodiesel keruh, menurunkan nilai kalor, memicu pertumbuhan mikroba di tangki,
            dan menyebabkan korosi. Pengeringan menguapkan air hingga biodiesel jernih dan stabil.
          </InfoBox>
          <InfoBox type="info" title="Mengenali hasil">
            <div className="grid grid-cols-2 gap-3 mt-1">
              <div className="rounded-xl overflow-hidden border border-slate-200 text-center">
                <div className="h-14 bg-[#84cc16]/70 flex items-center justify-center"><Droplets size={20} className="text-white" /></div>
                <p className="text-[10px] font-bold p-1.5 text-slate-600">Sebelum: keruh, ada titik air</p>
              </div>
              <div className="rounded-xl overflow-hidden border border-slate-200 text-center">
                <div className="h-14 bg-gradient-to-b from-green-300 to-green-500 flex items-center justify-center"><Droplet size={18} className="text-white" /></div>
                <p className="text-[10px] font-bold p-1.5 text-slate-600">Sesudah: jernih kekuningan</p>
              </div>
            </div>
          </InfoBox>
          <InfoBox type="danger" title="Bahaya pemanasan nyata">
            Biodiesel mentah dapat masih mengandung <b>uap metanol yang mudah terbakar</b>. Pengeringan nyata wajib
            mengikuti <b>SOP</b> dan <b>tidak boleh menggunakan sumber pemanasan berisiko memicu kebakaran</b> (mis. api
            terbuka). Gunakan pemanasan terkontrol di area berventilasi dengan pengawasan guru.
          </InfoBox>
        </div>
      </div>

      <StepFooter onBack={() => goTo('pencucian')} onNext={finish} nextDisabled={!done} nextLabel={done ? 'Lanjut ke Hasil Akhir' : 'Selesaikan pengeringan'} />
    </Page>
  );
}
