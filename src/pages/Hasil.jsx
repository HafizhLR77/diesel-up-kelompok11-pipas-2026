import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, GitBranch, Network, ListChecks, Award, ChevronRight } from 'lucide-react';
import { useApp, STEPS } from '../state/AppContext.jsx';
import { Card, Page, InfoBox, StepFooter, Button } from '../components/ui.jsx';

const STEP_DETAIL = {
  apd: 'Seluruh APD dikenakan dan diperiksa sistem.',
  alat: 'Semua alat dan bahan dikonfirmasi tersedia.',
  analisis: 'Karakteristik minyak dianalisis; jalur proses ditentukan.',
  methoxide: 'Methoxide terbentuk (simulasi pencampuran).',
  reaksi: 'Reaksi transesterifikasi tuntas (jalur menyesuaikan analisis).',
  pemisahan: 'Lapisan biodiesel dan gliserol diidentifikasi & dipisahkan.',
  pencucian: 'Pencucian lembut berhasil; air pencuci dibuang.',
  pengeringan: 'Sisa air diuapkan hingga biodiesel kering.',
};

export default function Hasil() {
  const { goTo, route, done, oil, settings, completeStep, showToast } = useApp();

  // Tandai tahap hasil selesai saat halaman dibuka setelah pengeringan
  React.useEffect(() => {
    if (!done.hasil && done.pengeringan) {
      completeStep('hasil');
    }
  }, [done.hasil, done.pengeringan]);

  return (
    <Page title="Tahap 9 — Hasil Akhir Biodiesel" subtitle="Seluruh tahapan praktikum virtual telah kamu selesaikan." icon={<Trophy size={22} />}>
      <div className="grid md:grid-cols-3 gap-5">
        {/* BOTOL */}
        <Card className="p-6 flex flex-col items-center bg-gradient-to-b from-green-50 to-amber-50/50">
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 120, delay: 0.2 }}>
            <svg width="130" height="180" viewBox="0 0 130 180">
              <rect x="48" y="4" width="34" height="18" rx="4" fill="#166534" />
              <rect x="52" y="18" width="10" height="14" fill="#94a3b8" />
              <rect x="68" y="18" width="10" height="14" fill="#94a3b8" />
              <path d="M40 32 h50 v110 a16 16 0 0 1-16 16 h-18 a16 16 0 0 1-16-16 z" fill="rgba(255,255,255,0.5)" stroke="#166534" strokeWidth="3" />
              <clipPath id="bottle"><path d="M43 35 h44 v107 a13 13 0 0 1-13 13 h-18 a13 13 0 0 1-13-13 z" /></clipPath>
              <g clipPath="url(#bottle)">
                <rect x="41" y="55" width="50" height="100" fill="#facc15" opacity="0.45" />
                <rect x="41" y="55" width="50" height="100" fill="#86efac" opacity="0.5" />
              </g>
              <rect x="46" y="80" width="38" height="30" rx="4" fill="#fff" stroke="#166534" strokeWidth="1.5" />
              <text x="65" y="93" fontSize="9" fontWeight="bold" fill="#166534" textAnchor="middle">BIODIESEL</text>
              <text x="65" y="104" fontSize="7" fill="#4d7c0f" textAnchor="middle">SMK Kelas X</text>
            </svg>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="mt-3 bg-green-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow flex items-center gap-1.5">
            <Award size={14} /> PROSES BERHASIL DISELESAIKAN
          </motion.div>
          <p className="text-[11px] text-slate-500 mt-2 text-center">Biodiesel hasil minyak jelantah melalui jalur {route === '2-tahap' ? '2 tahap' : '1 tahap'}.</p>
        </Card>

        {/* RINGKASAN */}
        <Card className="p-5 md:col-span-2">
          <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2"><ListChecks size={18} className="text-green-600" /> Ringkasan & Checklist Tahapan</h3>
          <div className="mb-4 rounded-xl border-2 border-sky-300 bg-sky-50 p-3 flex items-center gap-3">
            <GitBranch size={22} className="text-sky-600" />
            <div className="text-sm">
              <b>Jalur yang digunakan: {route === '2-tahap' ? 'TRANSESTERIFIKASI 2 TAHAP' : 'TRANSESTERIFIKASI 1 TAHAP'}</b>
              <p className="text-xs text-slate-600">
                FFA input: <b>{oil.ffa}%</b> • ambang SOP: <b>{settings.ffaThreshold}%</b> → {route === '2-tahap' ? 'melebihi ambang, perlu esterifikasi dulu' : 'memenuhi batas proses basa langsung'}.
              </p>
            </div>
          </div>
          <ul className="space-y-2">
            {STEPS.filter((s) => s.id !== 'quiz').map((s) => (
              <li key={s.id} className="flex items-start gap-2.5 text-sm">
                <span className="w-5 h-5 mt-0.5 shrink-0 rounded-full bg-green-500 text-white flex items-center justify-center text-[11px]">✓</span>
                <div>
                  <b className="text-green-900">{s.label}</b>
                  <span className="text-slate-500"> — {STEP_DETAIL[s.id]}</span>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* KESIMPULAN */}
      <Card className="mt-5 p-6">
        <h3 className="font-bold text-green-900 mb-2 flex items-center gap-2"><Award size={18} className="text-amber-500" /> Kesimpulan Proses</h3>
        <p className="text-sm text-slate-700 leading-relaxed">
          Minyak jelantah dengan FFA {oil.ffa}% diproses melalui jalur <b>{route === '2-tahap' ? 'dua tahap: esterifikasi (katalis asam) menurunkan FFA, lalu transesterifikasi' : 'satu tahap: transesterifikasi langsung dengan katalis basa'}</b>.
          Methoxide (metanol + KOH) memecah trigliserida menjadi metil ester dan gliserol. Gliserol dipisahkan lewat corong pisah
          (prinsip beda densitas), biodiesel dicuci dengan air hangat untuk mengangkat sisa katalis, sabun, dan metanol, lalu
          dikeringkan agar bebas air. <b>Hasil akhirnya biodiesel</b> — bahan bakar terbarukan dari limbah dapur.
          Nilai FFA, kondisi minyak, dan kandungan air menentukan jalur proses: inilah algoritma pengambilan keputusan yang kamu jalankan.
        </p>
      </Card>

      <div className="mt-5">
        <InfoBox type="info" title="Simulasi edukatif">
          Skor pemahamanmu diukur pada quiz berikutnya. Seluruh parameter nyata (takaran, suhu, waktu) tetap mengikuti
          SOP laboratorium yang divalidasi guru.
        </InfoBox>
      </div>

      <div className="mt-6 flex flex-wrap gap-3 justify-center">
        <Button variant="secondary" onClick={() => goTo('flowchart', { force: true })}>
          <Network size={18} /> Lihat Diagram Algoritma
        </Button>
        <Button onClick={() => goTo('quiz')}>
          Lanjut ke Quiz Evaluasi <ChevronRight size={18} />
        </Button>
      </div>
    </Page>
  );
}
