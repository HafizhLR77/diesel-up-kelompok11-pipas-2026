import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Shirt, Glasses, Hand, Footprints, Wind, CheckCircle2, ChevronRight } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { APD_ITEMS } from '../data/labData.js';
import { Card, Page, Button, InfoBox, Modal, StepFooter, StudentSVG } from '../components/ui.jsx';

const ICONS = { shirt: Shirt, glasses: Glasses, hand: Hand, footprints: Footprints, wind: Wind };

export default function Apd() {
  const { goTo, done, completeStep, showToast } = useApp();
  const [checked, setChecked] = useState({});
  const [detail, setDetail] = useState(null);

  const count = Object.values(checked).filter(Boolean).length;
  const complete = count === APD_ITEMS.length;

  const toggle = (id) => setChecked((c) => ({ ...c, [id]: !c[id] }));

  const finish = () => {
    if (!complete) {
      showToast(`APD belum lengkap (${count}/${APD_ITEMS.length}). Centak semua perlengkapan terlebih dahulu.`, 'warning');
      return;
    }
    completeStep('apd');
    showToast('Persiapan keselamatan selesai. Kamu boleh masuk laboratorium! ✅', 'ok');
    setTimeout(() => goTo('alat'), 900);
  };

  return (
    <Page title="Tahap 1 — Penggunaan APD" subtitle="Kenakan seluruh Alat Pelindung Diri sebelum memasuki laboratorium. Sistem memeriksa kelengkapannya."
      icon={<ShieldCheck size={22} />}>
      <div className="grid md:grid-cols-3 gap-5">
        {/* karakter */}
        <Card className="p-5 flex flex-col items-center justify-center bg-gradient-to-b from-sky-50 to-white">
          <motion.div animate={complete ? { scale: [1, 1.06, 1] } : {}} transition={{ repeat: complete ? Infinity : 0, duration: 2 }}>
            <StudentSVG className="w-40 md:w-48" />
          </motion.div>
          <p className={`mt-3 text-sm font-bold px-3 py-1 rounded-full ${complete ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
            {complete ? '✓ APD Lengkap' : `Kelengkapan: ${count}/${APD_ITEMS.length}`}
          </p>
          <p className="text-[11px] text-slate-500 mt-2 text-center">Ilustrasi siswa SMK dengan APD lengkap: jas lab, kacamata, masker, sarung tangan, sepatu tertutup.</p>
        </Card>

        {/* checklist */}
        <div className="md:col-span-2 space-y-3">
          {APD_ITEMS.map((item, i) => {
            const Icon = ICONS[item.icon];
            const on = !!checked[item.id];
            return (
              <motion.div key={item.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>
                <Card className={`p-4 flex items-center gap-4 cursor-pointer transition-all ${on ? 'ring-2 ring-green-500 bg-green-50/60' : 'hover:shadow-lg'}`}
                  onClick={() => toggle(item.id)}>
                  <button className={`w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 transition ${on ? 'bg-green-500 border-green-500 text-white' : 'border-slate-300 bg-white'}`}
                    aria-checked={on} role="checkbox">
                    {on && <CheckCircle2 size={16} />}
                  </button>
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${on ? 'bg-green-500 text-white' : 'bg-sky-100 text-sky-700'}`}>
                    <Icon size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-green-900 text-sm">{item.name}</p>
                    <p className="text-xs text-slate-500 line-clamp-1">{item.desc}</p>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); setDetail(item); }}
                    className="text-sky-600 hover:bg-sky-50 rounded-lg px-2.5 py-1.5 text-xs font-bold shrink-0">
                    Detail <ChevronRight size={12} className="inline" />
                  </button>
                </Card>
              </motion.div>
            );
          })}

          {!complete && (
            <InfoBox type="warn" title="APD belum lengkap">
              Tombol lanjut praktikum baru aktif setelah seluruh APD dikenakan. Klik tiap kartu untuk mencentang.
            </InfoBox>
          )}
          {complete && (
            <InfoBox type="ok" title="Persiapan keselamatan selesai">
              Seluruh APD sudah dikenakan. Simulasi bisa dilanjutkan ke persiapan alat dan bahan.
            </InfoBox>
          )}
        </div>
      </div>

      <div className="mt-5">
        <InfoBox type="danger" title="Bahaya bahan — wajib dipahami">
          <ul className="list-disc pl-4 space-y-1">
            <li><b>Metanol: TOKSIK dan MUDAH TERBAKAR.</b> Uapnya berbahaya bila terhirup.</li>
            <li><b>KOH: KOROSIF.</b> Menyebabkan luka bakar kimia pada kulit dan mata.</li>
          </ul>
          <p className="mt-2">Praktikum nyata hanya boleh dilakukan dengan <b>pengawasan guru</b>, fasilitas keselamatan (eyewash, APAR, ventilasi), dan <b>SOP laboratorium</b>.</p>
        </InfoBox>
      </div>

      <StepFooter
        onBack={() => goTo('home')}
        onNext={finish}
        nextDisabled={!complete}
        nextLabel={complete ? 'Lanjut ke Alat & Bahan' : 'APD belum lengkap'}
      />

      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail?.name}>
        {detail && (
          <div className="space-y-3 text-sm text-slate-700">
            <p><b className="text-green-800">Fungsi:</b> {detail.desc}</p>
            <InfoBox type="warn" title="Peringatan keselamatan">{detail.warning}</InfoBox>
          </div>
        )}
      </Modal>
    </Page>
  );
}
