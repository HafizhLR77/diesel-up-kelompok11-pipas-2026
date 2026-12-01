import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Beaker, Magnet, Thermometer, Repeat, Filter, Scale, Droplet, FlaskRound, Zap, Waves, Droplets, FlaskConicalOff, CheckCircle2, Wrench, Package } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { TOOLS, MATERIALS } from '../data/labData.js';
import { Card, Page, InfoBox, Modal, StepFooter, BeakerSVG, Flask3SVG, ErlenmeyerSVG, FunnelSepSVG } from '../components/ui.jsx';

const T_ICONS = {
  beaker: Beaker, 'flask-conical': FlaskConical, magnet: Magnet, thermometer: Thermometer, repeat: Repeat,
  filter: Filter, scale: Scale, droplet: Droplet, 'flask-round': FlaskRound,
  'flask-conical-off': FlaskConicalOff, droplets: Droplets, zap: Zap, waves: Waves,
};

const SVG = {
  beker: (on) => <BeakerSVG className="w-24" liquid={on ? '#a3e635' : '#e2e8f0'} bubbles />,
  labu3: () => <Flask3SVG className="w-24" liquid="#facc15" heat />,
  erlenmeyer: () => <ErlenmeyerSVG className="w-24" liquid="#4ade80" drying />,
  corong: () => <FunnelSepSVG className="w-24" top={0.55} />,
  minyak: () => <BeakerSVG className="w-24" liquid="#b45309" />,
  metanol: () => <BeakerSVG className="w-24" liquid="#bae6fd" />,
  koh: () => <BeakerSVG className="w-24" liquid="#e5e7eb" bubbles />,
  air: () => <BeakerSVG className="w-24" liquid="#7dd3fc" bubbles />,
  stirrer: () => <Magnet className="w-16 h-16 text-sky-600 mx-auto" strokeWidth={1.4} />,
  termometer: () => <Thermometer className="w-16 h-16 text-red-500 mx-auto" strokeWidth={1.4} />,
  kondensor: () => <Repeat className="w-16 h-16 text-sky-600 mx-auto" strokeWidth={1.4} />,
  timbangan: () => <Scale className="w-16 h-16 text-green-700 mx-auto" strokeWidth={1.4} />,
  waterpump: () => <Droplet className="w-16 h-16 text-sky-600 mx-auto" strokeWidth={1.4} />,
};

function ItemCard({ item, on, onToggle, onDetail, type }) {
  const Icon = T_ICONS[item.icon] || Beaker;
  const isBahan = type === 'bahan';
  return (
    <Card
      onClick={onToggle}
      className={`p-4 cursor-pointer transition-all text-center ${on ? 'ring-2 ' + (isBahan ? 'ring-amber-500 bg-amber-50/50' : 'ring-green-500 bg-green-50/50') : 'hover:shadow-lg'}`}
    >
      <div className="h-24 flex items-center justify-center mb-2">
        {SVG[item.id] ? SVG[item.id](on) : <Icon size={52} strokeWidth={1.3} className="text-sky-700" />}
      </div>
      <p className="font-bold text-sm text-green-900 leading-tight">{item.name}</p>
      <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{item.func}</p>
      <div className="flex gap-1.5 justify-center mt-2">
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${on ? (isBahan ? 'bg-amber-500 text-white' : 'bg-green-500 text-white') : 'bg-slate-100 text-slate-500'}`}>
          {on ? '✓ Tersedia' : 'Belum dicek'}
        </span>
        <button
          onClick={(e) => { e.stopPropagation(); onDetail(item); }}
          className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-sky-100 text-sky-700 hover:bg-sky-200"
        >
          Info
        </button>
      </div>
    </Card>
  );
}

export default function AlatBahan() {
  const { goTo, completeStep, showToast } = useApp();
  const [checked, setChecked] = useState({});
  const [detail, setDetail] = useState(null);

  const all = [...TOOLS.map((t) => ({ ...t, type: 'alat' })), ...MATERIALS.map((m) => ({ ...m, type: 'bahan' }))];
  const count = all.filter((i) => checked[i.id]).length;
  const complete = count === all.length;

  const toggle = (id) => setChecked((c) => ({ ...c, [id]: !c[id] }));

  const finish = () => {
    if (!complete) {
      showToast(`Masih ada ${all.length - count} alat/bahan belum dikonfirmasi tersedia.`, 'warning');
      return;
    }
    completeStep('alat');
    showToast('Semua alat dan bahan siap. Lanjut ke analisis minyak jelantah!', 'ok');
    setTimeout(() => goTo('analisis'), 900);
  };

  return (
    <Page title="Tahap 2 — Persiapan Alat & Bahan" subtitle='Klik setiap kartu untuk menandai tersedia, dan tombol Info untuk fungsi, cara pakai, serta peringatan keselamatan.'
      icon={<Wrench size={22} />}>
      <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
        <p className="text-sm font-bold text-green-800">Dikonfirmasi: {count}/{all.length}</p>
        <div className="flex gap-2 text-[11px] font-bold">
          <span className="bg-green-100 text-green-700 px-2.5 py-1 rounded-full flex items-center gap-1"><Wrench size={12} /> Alat ({TOOLS.length})</span>
          <span className="bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full flex items-center gap-1"><Package size={12} /> Bahan ({MATERIALS.length})</span>
        </div>
      </div>

      <h3 className="font-extrabold text-green-900 mb-3 flex items-center gap-2"><Wrench size={18} className="text-green-600" /> Alat</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {TOOLS.map((t, i) => (
          <motion.div key={t.id} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }}>
            <ItemCard item={t} on={!!checked[t.id]} onToggle={() => toggle(t.id)} onDetail={setDetail} type="alat" />
          </motion.div>
        ))}
      </div>

      <h3 className="font-extrabold text-green-900 mt-8 mb-3 flex items-center gap-2"><Package size={18} className="text-amber-500" /> Bahan</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {MATERIALS.map((m, i) => (
          <motion.div key={m.id} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }}>
            <ItemCard item={m} on={!!checked[m.id]} onToggle={() => toggle(m.id)} onDetail={setDetail} type="bahan" />
          </motion.div>
        ))}
      </div>

      {!complete && (
        <div className="mt-5">
          <InfoBox type="warn">Tombol lanjut baru aktif setelah seluruh <b>{all.length}</b> alat dan bahan dikonfirmasi tersedia. Klik kartu untuk mencentang, tombol <b>Info</b> untuk detail.</InfoBox>
        </div>
      )}
      {complete && <div className="mt-5"><InfoBox type="ok" title="Semua kebutuhan praktikum terkonfirmasi">Meja kerjamu siap. Lanjutkan ke analisis karakteristik minyak jelantah.</InfoBox></div>}

      <StepFooter onBack={() => goTo('apd')} onNext={finish} nextDisabled={!complete} nextLabel={complete ? 'Lanjut ke Analisis Minyak' : 'Lengkapi checklist'} />

      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail?.name}>
        {detail && (
          <div className="space-y-3 text-sm text-slate-700">
            <div className="h-28 flex items-center justify-center bg-gradient-to-b from-sky-50 to-white rounded-xl">
              {SVG[detail.id] ? SVG[detail.id](true) : null}
            </div>
            <p><b className="text-green-800">Fungsi:</b> {detail.func}</p>
            <p><b className="text-green-800">Penggunaan:</b> {detail.use}</p>
            <InfoBox type="warn" title="Peringatan keselamatan">{detail.warn}</InfoBox>
          </div>
        )}
      </Modal>
    </Page>
  );
}
