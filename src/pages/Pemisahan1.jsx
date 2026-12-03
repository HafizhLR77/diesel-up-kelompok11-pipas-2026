import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitBranch, Eye, Tag, ArrowDown, CheckCircle2, Info } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, Page, InfoBox, StepFooter, Button } from '../components/ui.jsx';

// TAHAP 2 (JALUR 2 TAHAP): Pemisahan 1
// Buang lapisan air + sisa katalis asam hasil esterifikasi sebelum transesterifikasi.
export default function Pemisahan1() {
  const { goTo, completeStep, showToast, process, setProcessField, steps } = useApp();
  const stepNo = steps.findIndex((s) => s.path === 'pemisahan1') + 1 || 7;

  const [settled, setSettled] = useState(false);
  const [answer, setAnswer] = useState(null);
  const [correct, setCorrect] = useState(false);
  const [drained, setDrained] = useState(process.estSeparated === true);

  const observe = () => {
    setSettled(true);
    showToast('Campuran mengendap — dua lapisan terbentuk (ester di atas, air di bawah)!', 'info');
  };

  const choose = (layer, choice) => {
    setAnswer({ layer, choice });
    // atas = ester/minyak (kuning), bawah = air + asam (biru)
    const ok = (layer === 'atas' && choice === 'ester') || (layer === 'bawah' && choice === 'air');
    setCorrect(ok);
    // Catat percobaan identifikasi
    setProcessField({ estLayerAttempts: (process.estLayerAttempts || 0) + 1 });
    if (ok) showToast('Benar! Lapisan atas: ester + minyak (densitas ~0,88 g/mL), lapisan bawah: air + katalis asam (densitas ~1,0 g/mL).', 'ok');
    else showToast('Belum tepat. Ingat: ester/minyak lebih ringan → mengapung di atas; air lebih berat → mengendap di bawah.', 'warning');
  };

  const drain = () => {
    if (!correct) { showToast('Identifikasi lapisan dengan benar dulu sebelum membuang lapisan bawah.', 'warning'); return; }
    setDrained(true);
    setProcessField({ estSeparated: true });
    showToast('Lapisan air + katalis asam dibuang lewat keran bawah. Minyak siap untuk transesterifikasi (katalis basa)!', 'ok');
  };

  const finish = () => {
    if (!drained) return;
    completeStep('pemisahan1');
    showToast('Pemisahan 1 selesai. Lanjut ke Transesterifikasi!', 'ok');
    setTimeout(() => goTo('reaksi'), 900);
  };

  return (
    <Page
      title={`Tahap ${stepNo} — Pemisahan 1 (Jalur 2 Tahap)`}
      subtitle="Esterifikasi menghasilkan AIR dan sisa katalis asam. Keduanya HARUS dibuang sebelum transesterifikasi — jika tidak, katalis basa akan rusak dan gagal."
      icon={<GitBranch size={22} />}
    >
      <div className="grid md:grid-cols-2 gap-5">
        {/* VISUAL CORONG PISAH */}
        <Card className="p-6 bg-gradient-to-b from-white to-sky-50/60">
          <h3 className="font-bold text-slate-700 mb-4 text-sm">Corong Pisah — Hasil Esterifikasi</h3>
          <div className="flex justify-center relative">
            {/* Corong pisah */}
            <svg width="200" height="260" viewBox="0 0 200 260">
              {/* batang atas */}
              <rect x="88" y="4" width="24" height="30" rx="4" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
              {/* badan bulat */}
              <ellipse cx="100" cy="100" rx="68" ry="62" fill="rgba(255,255,255,0.5)" stroke="#0f766e" strokeWidth="2.5" />
              {/* corat ke bawah */}
              <path d="M50 148 l18 56 a10 10 0 0 0 9 10 h46 a10 10 0 0 0 9-10 l18-56 z"
                fill="rgba(255,255,255,0.4)" stroke="#0f766e" strokeWidth="2.5" />
              <clipPath id="p1Clip">
                <ellipse cx="100" cy="102" rx="64" ry="58" />
              </clipPath>
              <g clipPath="url(#p1Clip)">
                {/* lapisan ester/minyak (atas, kuning) */}
                <rect x="34" y="58" width="132" height="66" fill="#fbbf24" opacity="0.85" />
                {/* garis antarmuka */}
                {settled && <line x1="36" y1="124" x2="164" y2="124" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="4,3" />}
                {/* lapisan air (bawah, biru) */}
                {settled && !drained && <rect x="34" y="124" width="132" height="36" fill="#7dd3fc" opacity="0.9" />}
              </g>
              {/* label lapisan */}
              {settled && !drained && (
                <>
                  <text x="100" y="98" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#92400e">Ester + minyak</text>
                  <text x="100" y="112" textAnchor="middle" fontSize="9" fill="#78350f">(~0,88 g/mL)</text>
                  <text x="100" y="136" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1e3a5f">Air + katalis asam</text>
                  <text x="100" y="148" textAnchor="middle" fontSize="9" fill="#1e40af">(~1,0 g/mL)</text>
                </>
              )}
              {/* badan corong bawah (klip terpisah) */}
              <clipPath id="p1ClipBot">
                <path d="M50 148 l18 56 a10 10 0 0 0 9 10 h46 a10 10 0 0 0 9-10 l18-56 z" />
              </clipPath>
              <g clipPath="url(#p1ClipBot)">
                {drained
                  ? <rect x="50" y="148" width="100" height="66" fill="#fbbf24" opacity="0.6" />
                  : settled
                    ? <rect x="50" y="148" width="100" height="66" fill="#7dd3fc" opacity="0.5" />
                    : <rect x="50" y="148" width="100" height="66" fill="#fbbf24" opacity="0.4" />}
              </g>
              {/* keran */}
              <rect x="94" y="214" width="12" height="18" rx="3" fill={drained ? '#94a3b8' : '#0284c7'} />
              {drained && (
                <>
                  <rect x="97" y="232" width="6" height="20" fill="#7dd3fc" opacity="0.7" />
                  <text x="130" y="248" fontSize="9" fontWeight="bold" fill="#1d4ed8">air dibuang ✓</text>
                </>
              )}
            </svg>
          </div>
          {!settled && <p className="text-center text-xs text-slate-500 mt-3">Campuran hasil esterifikasi belum mengendap. Klik "Amati Hasil Pemisahan".</p>}
          {settled && !drained && <p className="text-center text-xs text-blue-700 font-bold mt-3">Dua lapisan terlihat! Identifikasi masing-masing lapisan, lalu buang lapisan bawah.</p>}
          {drained && (
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }}
              className="text-center mt-3 bg-green-100 border border-green-300 rounded-xl px-4 py-2 text-sm font-bold text-green-800 flex items-center justify-center gap-2">
              <CheckCircle2 size={16} /> Lapisan air + asam sudah dibuang!
            </motion.div>
          )}
        </Card>

        {/* KONTROL */}
        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="font-bold text-green-900 mb-3">Langkah Pemisahan 1</h3>
            <div className="space-y-2.5">
              <Button
                variant={settled ? 'secondary' : 'primary'}
                disabled={settled}
                onClick={observe}
                className="w-full"
              >
                <Eye size={17} /> Amati Hasil Pemisahan (Diamkan 15 Menit)
              </Button>
              <Button
                variant={settled && !correct ? 'primary' : 'secondary'}
                disabled={!settled || correct}
                onClick={() => {
                  // Panel identifikasi otomatis muncul di bawah setelah campuran diendapkan.
                  // Tombol ini hanya menandai langkah aktif — klik untuk scroll ke panel.
                  document.getElementById('ident-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className="w-full"
              >
                <Tag size={17} /> Identifikasi Lapisan (di bawah)
              </Button>
              <Button
                variant={correct && !drained ? 'primary' : 'secondary'}
                disabled={!correct || drained}
                onClick={drain}
                className="w-full"
              >
                <ArrowDown size={17} /> Buang Lapisan Air (Keran Bawah)
              </Button>
            </div>

            {/* Panel identifikasi — tampil setelah diendapkan */}
            <AnimatePresence>
              {settled && !drained && (
                <motion.div id="ident-panel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4">
                  <p className="text-sm font-bold text-slate-700 mb-3">Identifikasi setiap lapisan:</p>
                  <div className="space-y-3">
                    {[
                      { layer: 'atas', q: 'Lapisan ATAS (kuning, mengapung) adalah…', opts: ['ester', 'air'] },
                      { layer: 'bawah', q: 'Lapisan BAWAH (biru, mengendap) adalah…', opts: ['ester', 'air'] },
                    ].map((it) => {
                      const sel = answer?.layer === it.layer ? answer.choice : null;
                      return (
                        <div key={it.layer}>
                          <p className="text-xs font-bold text-slate-600 mb-1.5">{it.q}</p>
                          <div className="grid grid-cols-2 gap-2">
                            {it.opts.map((o) => {
                              const isCorrectOpt = o === (it.layer === 'atas' ? 'ester' : 'air');
                              return (
                                <button
                                  key={o}
                                  onClick={() => choose(it.layer, o)}
                                  className={`py-2 rounded-xl border-2 font-bold text-sm capitalize transition ${
                                    sel === o
                                      ? isCorrectOpt
                                        ? 'border-green-500 bg-green-50 text-green-700'
                                        : 'border-red-400 bg-red-50 text-red-600'
                                      : 'border-slate-200 text-slate-600 hover:border-sky-400'
                                  }`}
                                >
                                  {o === 'ester' ? 'Ester / Minyak' : 'Air + Katalis Asam'}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                    {answer && !correct && (
                      <p className="text-xs font-bold text-red-600">Belum tepat — ester/minyak lebih ringan (atas), air lebih berat (bawah).</p>
                    )}
                    {correct && (
                      <p className="text-xs font-bold text-green-700 flex items-center gap-1"><CheckCircle2 size={14} /> Identifikasi benar! Sekarang buang lapisan bawah.</p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Checklist */}
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                { l: 'Amati', d: settled },
                { l: 'Identifikasi', d: correct },
                { l: 'Buang air', d: drained },
              ].map((s, i) => (
                <div key={i} className={`rounded-xl p-2 text-[10px] font-bold border-2 ${s.d ? 'border-green-500 bg-green-50 text-green-700' : 'border-slate-200 text-slate-400'}`}>
                  {s.d ? '✓ ' : ''}{s.l}
                </div>
              ))}
            </div>
          </Card>

          <InfoBox type="info" title="Prinsip Pemisahan 1">
            Ester/minyak (<b>~0,88 g/mL</b>) lebih ringan dari air (<b>~1,0 g/mL</b>) → mengapung di atas.
            Air + sisa katalis asam (H₂SO₄) mengendap di bawah. Corong pisah memisahkan keduanya lewat keran bawah.
          </InfoBox>
          <InfoBox type="warn" title="Kenapa air wajib dibuang?">
            Jika air hasil esterifikasi dibawa ke tahap transesterifikasi:
            <ul className="list-disc pl-4 mt-1 space-y-0.5 text-xs">
              <li>Air + KOH → sabun (saponifikasi) — katalis basa terbuang percuma</li>
              <li>Sisa H₂SO₄ menetralkan KOH — reaksi basa tidak bisa berlangsung</li>
              <li>Hasil: biodiesel gagal atau sangat sedikit</li>
            </ul>
          </InfoBox>
        </div>
      </div>

      <StepFooter
        onBack={() => goTo('esterifikasi')}
        onNext={finish}
        nextDisabled={!drained}
        nextLabel={drained ? 'Lanjut ke Transesterifikasi' : 'Selesaikan pemisahan dulu'}
      />
    </Page>
  );
}
