import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, Settings, GitBranch, CheckCircle2, XCircle, ArrowDown } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, Page, InfoBox, Modal, StepFooter, Button } from '../components/ui.jsx';

const KONDISI = [
  { v: 'jernih', l: 'Jernih' },
  { v: 'keruh', l: 'Keruh' },
  { v: 'sangat-kotor', l: 'Sangat Kotor' },
];
const AIR = [
  { v: 'kering', l: 'Kering (tidak mengandung air)' },
  { v: 'berair', l: 'Masih mengandung air' },
];
const RIWAYAT = [
  { v: 'sekali', l: 'Penggunaan tunggal (1× penggorengan)' },
  { v: 'berkali-kali', l: 'Digunakan berkali-kali' },
  { v: 'tidak-diketahui', l: 'Tidak diketahui / tidak pasti' },
];

function Field({ label, children, req }) {
  return (
    <div>
      <label className="block text-xs font-bold text-green-900 mb-1.5">
        {label} {req !== false && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls = 'w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white';

export default function Analisis() {
  const { oil, setOil, route, routeReason, decideRoute, settings, setSettings, goTo, done, showToast } = useApp();
  const [errors, setErrors] = useState([]);
  const [result, setResult] = useState(null);
  const [showTree, setShowTree] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const submit = () => {
    const r = decideRoute(oil);
    if (!r.valid) {
      setErrors(r.problems);
      setResult(null);
      showToast('Data belum lengkap atau tidak valid. Periksa kembali isianmu.', 'warning');
      return;
    }
    setErrors([]);
    setResult(r);
    setShowTree(true);
    showToast(`Analisis selesai: jalur ${r.route.toUpperCase()} direkomendasikan.`, 'ok');
  };

  const proceed = () => {
    if (!route) return;
    goTo('penyaringan');
  };

  return (
    <Page
      title="Tahap 3 — Input & Analisis Minyak Jelantah"
      subtitle="Masukkan karakteristik minyak. Sistem menganalisis FFA untuk menentukan jalur: transesterifikasi 1 tahap atau 2 tahap (esterifikasi + transesterifikasi)."
      icon={<Search size={22} />}
    >
      <div className="flex justify-end gap-2 mb-3">
        <Button variant="ghost" className="text-xs" onClick={() => setShowSettings(true)}>
          <Settings size={14} /> Pengaturan Guru (Ambang FFA: {settings.ffaThreshold}%)
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* FORM */}
        <Card className="p-5">
          <h3 className="font-bold text-green-900 mb-4">Data Karakteristik Minyak</h3>
          <div className="space-y-4">
            <Field label="Nilai Asam Lemak Bebas (FFA) — %">
              <input type="number" min="0" max="100" step="0.01" value={oil.ffa}
                onChange={(e) => setOil({ ...oil, ffa: e.target.value })} placeholder="contoh: 1.5" className={inputCls} />
            </Field>
            <Field label="Bilangan Asam (mg KOH/g) — opsional" req={false}>
              <input type="number" min="0" step="0.01" value={oil.acidNumber}
                onChange={(e) => setOil({ ...oil, acidNumber: e.target.value })} placeholder="contoh: 3.2 (kosongkan bila tidak tersedia)" className={inputCls} />
            </Field>
            <Field label="Kondisi Minyak">
              <select value={oil.kondisi} onChange={(e) => setOil({ ...oil, kondisi: e.target.value })} className={inputCls}>
                <option value="">— Pilih kondisi —</option>
                {KONDISI.map((k) => <option key={k.v} value={k.v}>{k.l}</option>)}
              </select>
            </Field>
            <Field label="Kandungan Air">
              <select value={oil.air} onChange={(e) => setOil({ ...oil, air: e.target.value })} className={inputCls}>
                <option value="">— Pilih —</option>
                {AIR.map((k) => <option key={k.v} value={k.v}>{k.l}</option>)}
              </select>
            </Field>
            <Field label="Riwayat Penggunaan Minyak">
              <select value={oil.riwayat} onChange={(e) => setOil({ ...oil, riwayat: e.target.value })} className={inputCls}>
                <option value="">— Pilih —</option>
                {RIWAYAT.map((k) => <option key={k.v} value={k.v}>{k.l}</option>)}
              </select>
            </Field>
            <Button onClick={submit} className="w-full">
              <Search size={18} /> Analisis FFA & Tentukan Jalur
            </Button>
          </div>
        </Card>

        {/* DECISION TREE VISUAL */}
        <Card className="p-5 bg-gradient-to-b from-white to-sky-50/50">
          <h3 className="font-bold text-green-900 mb-4 flex items-center gap-2"><GitBranch size={18} className="text-sky-600" /> Decision Tree Sistem</h3>
          <div className="text-sm space-y-2">
            <div className="flex items-center gap-2 bg-white rounded-lg border border-sky-200 px-3 py-2 font-semibold text-sky-800">
              <CheckCircle2 size={15} className="text-sky-600" /> Input karakteristik minyak
            </div>
            <ArrowDown size={16} className="mx-auto text-green-600" />
            <div className="flex items-center gap-2 bg-white rounded-lg border border-sky-200 px-3 py-2 font-semibold text-sky-800">
              <Search size={15} className="text-sky-600" /> Analisis FFA
            </div>
            <ArrowDown size={16} className="mx-auto text-green-600" />
            <div className="rounded-xl border-2 border-amber-400 bg-amber-50 p-3">
              <p className="font-bold text-amber-900 text-center text-xs mb-2">FFA &gt; {settings.ffaThreshold}% (ambang SOP) ?</p>
              <div className="grid grid-cols-2 gap-2">
                <div className={`rounded-lg p-2 text-center text-[11px] font-bold border-2 transition ${showTree && result?.route === '1-tahap' ? 'border-green-500 bg-green-100 text-green-800 scale-105' : 'border-slate-200 bg-white text-slate-500'}`}>
                  TIDAK<br />↓<br />1 Tahap<br />Transesterifikasi
                </div>
                <div className={`rounded-lg p-2 text-center text-[11px] font-bold border-2 transition ${showTree && result?.route === '2-tahap' ? 'border-sky-500 bg-sky-100 text-sky-800 scale-105' : 'border-slate-200 bg-white text-slate-500'}`}>
                  YA<br />↓<br />2 Tahap<br />Esterifikasi + Transesterifikasi
                </div>
              </div>
            </div>
            <ArrowDown size={16} className="mx-auto text-green-600" />
            <div className="bg-green-100 rounded-lg border border-green-300 px-3 py-2 font-semibold text-green-800 text-center">
              Reaksi → Pemisahan → Pencucian → Pengeringan
            </div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3">Diagram menyoroti jalur keputusan setelah analisis dilakukan.</p>
        </Card>
      </div>

      {/* ERROR */}
      <AnimatePresence>
        {errors.length > 0 && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4">
            <InfoBox type="danger" title="Data belum lengkap / tidak valid">
              <ul className="list-disc pl-4">{errors.map((e, i) => <li key={i}>{e}</li>)}</ul>
              <p className="mt-1.5">Lengkapi dulu seluruh data wajib sebelum sistem menentukan jalur proses.</p>
            </InfoBox>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HASIL */}
      <AnimatePresence>
        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-6 space-y-4">
            <div className={`rounded-2xl p-6 border-2 ${result.route === '1-tahap' ? 'border-green-400 bg-green-50' : 'border-sky-400 bg-sky-50'}`}>
              <div className="flex items-center gap-3 flex-wrap">
                {result.route === '1-tahap'
                  ? <CheckCircle2 size={30} className="text-green-600" />
                  : <GitBranch size={28} className="text-sky-600" />}
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase">Hasil Keputusan Sistem</p>
                  <p className="text-xl md:text-2xl font-extrabold text-green-900">
                    Status: {result.route === '1-tahap' ? 'Proses 1 Tahap — Transesterifikasi Langsung' : 'Proses 2 Tahap — Esterifikasi + Transesterifikasi'}
                  </p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <p className="font-bold text-green-900 text-sm">Alasan pemilihan:</p>
                <ul className="space-y-1.5">
                  {result.reasons.map((r, i) => (
                    <li key={i} className="text-sm text-slate-700 flex gap-2"><span className="text-green-600 font-bold">›</span> {r}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 grid sm:grid-cols-2 gap-3">
                <div className="bg-white rounded-xl p-4 border border-slate-200">
                  <p className="text-[11px] font-bold text-slate-500 uppercase mb-2">Diagram Alur {result.route === '1-tahap' ? '1 Tahap' : '2 Tahap'}</p>
                  <div className="text-[11px] font-semibold flex flex-col items-center gap-1 text-slate-700">
                    <span className="bg-amber-100 border border-amber-300 rounded-full px-3 py-0.5">Minyak Jelantah</span>
                    <span>↓</span>
                    {result.route === '2-tahap' && (<>
                      <span className="bg-sky-100 border border-sky-300 rounded-lg px-3 py-0.5">Esterifikasi (praperlakuan)</span>
                      <span>↓</span>
                    </>)}
                    <span className="bg-green-100 border border-green-300 rounded-lg px-3 py-0.5">Transesterifikasi</span>
                    <span>↓</span>
                    <span className="bg-white border border-slate-300 rounded-lg px-3 py-0.5">Pemisahan → Pencucian → Pengeringan</span>
                    <span>↓</span>
                    <span className="bg-green-600 text-white rounded-full px-3 py-0.5">Biodiesel</span>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 border border-slate-200">
                  <p className="text-[11px] font-bold text-slate-500 uppercase mb-2">Penjelasan singkat proses</p>
                  {result.route === '1-tahap' ? (
                    <p className="text-sm text-slate-700 leading-relaxed">Minyak langsung bereaksi dengan methoxide (metanol + KOH) dalam labu leher tiga: trigliserida dipecah menjadi metil ester (biodiesel) dan gliserol. Pengadukan merata dan suhu terkontrol membuat reaksi optimal.</p>
                  ) : (
                    <div className="text-sm text-slate-700 leading-relaxed space-y-2">
                      <p><b>Tahap 1 — Esterifikasi:</b> FFA tinggi direaksikan dengan metanol berkatalis asam menjadi ester, menurunkan keasaman minyak.</p>
                      <p><b>Tahap 2 — Transesterifikasi:</b> Setelah FFA turun, minyak diproses dengan methoxide (katalis basa KOH) menjadi biodiesel dan gliserol.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <StepFooter onBack={() => goTo('alat')} onNext={proceed} nextDisabled={!route} nextLabel={route ? `Lanjut: Penyaringan Minyak (${route === '1-tahap' ? 'jalur 1 tahap' : 'jalur 2 tahap'})` : 'Analisis dulu'} />

      {/* Pengaturan guru */}
      <Modal open={showSettings} onClose={() => setShowSettings(false)} title="Pengaturan Guru / Administrator">
        <p className="text-sm text-slate-600 mb-4">
          Ambang FFA menentukan batas proses basa langsung. Angka ini <b>tidak universal</b> — sesuaikan dengan SOP
          dan metode praktikum sekolah (literatur umum memakai kisaran 1–2%, beberapa referensi hingga 2,5–3%).
        </p>
        <label className="block text-xs font-bold text-green-900 mb-2">Ambang FFA (%): {settings.ffaThreshold}%</label>
        <input type="range" min="0.5" max="5" step="0.1" value={settings.ffaThreshold}
          onChange={(e) => setSettings({ ...settings, ffaThreshold: parseFloat(e.target.value) })}
          className="w-full accent-green-600" />
        <div className="flex justify-between text-[10px] text-slate-400"><span>0,5%</span><span>5%</span></div>
        <div className="flex gap-2 mt-4">
          {[1, 2, 2.5, 3].map((v) => (
            <button key={v} onClick={() => setSettings({ ...settings, ffaThreshold: v })}
              className={`text-xs px-3 py-1.5 rounded-lg font-bold border-2 ${settings.ffaThreshold === v ? 'border-green-600 bg-green-50 text-green-700' : 'border-slate-200 text-slate-500'}`}>
              {v}%
            </button>
          ))}
        </div>
        {route && (
          <InfoBox type="warn" title="Perhatian">
            Mengubah ambang setelah analisis memerlukan analisis ulang. Klik "Analisis" kembali di halaman ini untuk memperbarui jalur.
          </InfoBox>
        )}
      </Modal>
    </Page>
  );
}
