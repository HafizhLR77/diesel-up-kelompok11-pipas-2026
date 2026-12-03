import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Trophy, RefreshCw, ArrowRight, Calendar, CheckCircle2, Circle, User, Hash, FlaskConical, Images } from 'lucide-react';
import { useApp, STEPS } from '../state/AppContext.jsx';
import { Card, Page, Button } from '../components/ui.jsx';

function predikat(score) {
  if (score >= 90) return { l: 'Sangat Baik', c: 'bg-green-600' };
  if (score >= 80) return { l: 'Baik', c: 'bg-sky-600' };
  if (score >= 70) return { l: 'Cukup', c: 'bg-amber-500' };
  return { l: 'Perlu Belajar Lagi', c: 'bg-red-500' };
}

function fmt(d) {
  return new Date(d).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
}

export default function Dashboard() {
  const { done, progressPct, quizHistory, resetProgress, goTo, route, oil, biodieselHistory, user } = useApp();
  const latestQuiz = quizHistory.at(-1);
  const latestBio = biodieselHistory.at(-1);

  return (
    <Page title="Dashboard Progres Siswa" subtitle="Pantau kemajuan praktikum dan evaluasi." icon={<BarChart3 size={22} />}>

      {/* USER IDENTITY BANNER */}
      {user && (
        <Card className="mb-5 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 rounded-full p-2.5 shrink-0">
              <User size={22} className="text-green-700" />
            </div>
            <div>
              <p className="font-extrabold text-green-900 text-base">{user.name}</p>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <Hash size={11} /> NIS: {user.nis}
              </p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-xs font-bold text-green-700">{biodieselHistory.length} biodiesel</p>
              <p className="text-[10px] text-slate-400">dibuat</p>
            </div>
          </div>
        </Card>
      )}

      <div className="grid md:grid-cols-3 gap-4">
        {/* progres */}
        <Card className="p-5">
          <h3 className="font-bold text-green-900 mb-3">Progres Praktikum</h3>
          <div className="flex flex-col items-center">
            <div className="relative w-28 h-28">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" stroke="#dcfce7" strokeWidth="12" fill="none" />
                <circle cx="50" cy="50" r="42" stroke="#16a34a" strokeWidth="12" fill="none"
                  strokeDasharray={`${progressPct * 2.638} 263.8`} strokeLinecap="round" />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-2xl font-extrabold text-green-700">{progressPct}%</span>
            </div>
            <p className="text-sm font-bold text-green-900 mt-3">
              {STEPS.filter((s) => done[s.id]).length}/{STEPS.length} tahapan selesai
            </p>
          </div>
        </Card>

        {/* detail step */}
        <Card className="p-5">
          <h3 className="font-bold text-green-900 mb-3">Status Tahapan</h3>
          <ul className="space-y-1.5">
            {STEPS.map((s) => (
              <li key={s.id} className="flex items-center gap-2 text-sm">
                {done[s.id]
                  ? <CheckCircle2 size={16} className="text-green-500 shrink-0" />
                  : <Circle size={16} className="text-slate-300 shrink-0" />}
                <span className={done[s.id] ? 'text-green-900 font-semibold' : 'text-slate-400'}>{s.label}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* quiz & jalur */}
        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2"><Trophy size={16} className="text-amber-500" /> Quiz Terakhir</h3>
            {latestQuiz ? (
              <div className="text-center">
                <div className={`inline-block text-white text-3xl font-extrabold px-6 py-3 rounded-xl ${predikat(latestQuiz.score).c} shadow`}>
                  {latestQuiz.score}
                </div>
                <p className="text-sm font-bold text-green-900 mt-2">{predikat(latestQuiz.score).l}</p>
                <p className="text-[11px] text-slate-500">{latestQuiz.correct}/{latestQuiz.total} benar • {fmt(latestQuiz.date)}</p>
              </div>
            ) : <p className="text-sm text-slate-400 text-center">Belum ada riwayat quiz.</p>}
          </Card>
          <Card className="p-5">
            <h3 className="font-bold text-green-900 mb-2">Jalur Proses</h3>
            {route ? (
              <div className={`text-center rounded-xl p-3 font-bold text-sm ${route === '2-tahap' ? 'bg-sky-50 text-sky-800 border border-sky-200' : 'bg-green-50 text-green-800 border border-green-200'}`}>
                {route === '2-tahap' ? '2 Tahap (Esterifikasi + Transesterifikasi)' : '1 Tahap (Transesterifikasi langsung)'}
                {oil.ffa !== '' && <p className="text-[11px] font-normal mt-1">FFA input: {oil.ffa}%</p>}
              </div>
            ) : <p className="text-sm text-slate-400">Belum ada analisis minyak.</p>}
          </Card>
        </div>
      </div>

      {/* BIODIESEL TERAKHIR + LINK KE GALERI */}
      <Card className="mt-5 p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-green-900 flex items-center gap-2">
            <FlaskConical size={16} className="text-teal-600" /> Biodiesel Terakhir
          </h3>
          <Button variant="secondary" className="text-xs" onClick={() => goTo('galeri')}>
            <Images size={14} /> Lihat Galeri ({biodieselHistory.length})
          </Button>
        </div>
        {latestBio ? (
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl px-4 py-3 border border-green-100">
            <div className="text-3xl">{latestBio.tierEmoji}</div>
            <div className="flex-1">
              <p className="text-sm font-extrabold text-green-900">{latestBio.id}</p>
              <p className="text-[10px] text-slate-500">{fmt(latestBio.date)}</p>
              <p className="text-xs text-slate-600 mt-0.5">{latestBio.tierName} · {latestBio.route}</p>
            </div>
            <div className="bg-green-600 text-white text-sm font-extrabold px-3 py-2 rounded-full text-center">
              {latestBio.score}/99
            </div>
          </div>
        ) : (
          <p className="text-sm text-slate-400">Belum ada biodiesel. Selesaikan praktikum untuk melihat hasilnya di sini.</p>
        )}
      </Card>

      {/* riwayat quiz */}
      {quizHistory.length > 0 && (
        <Card className="mt-5 p-5">
          <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2"><Calendar size={16} /> Riwayat Quiz ({quizHistory.length}×)</h3>
          <div className="space-y-2">
            {[...quizHistory].reverse().map((h, i) => {
              const p = predikat(h.score);
              return (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                  className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-2.5">
                  <span className="text-xs font-bold text-slate-500">{fmt(h.date)}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">{h.correct}/{h.total} benar</span>
                    <span className={`text-white text-xs font-extrabold px-3 py-1 rounded-full ${p.c}`}>{h.score}</span>
                    <span className="text-[10px] text-slate-500 hidden sm:inline">{p.l}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Card>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={() => goTo(STEPS.find((s) => !done[s.id])?.path || 'apd')}>
          <ArrowRight size={16} /> Lanjutkan Praktikum
        </Button>
        <Button variant="secondary" onClick={() => goTo('quiz')}>
          Ambil/Ulangi Quiz
        </Button>
        <Button variant="secondary" onClick={() => goTo('galeri')}>
          <Images size={16} /> Galeri Biodiesel
        </Button>
        <Button variant="danger" onClick={resetProgress}>
          <RefreshCw size={16} /> Reset Semua Progres
        </Button>
      </div>
    </Page>
  );
}
