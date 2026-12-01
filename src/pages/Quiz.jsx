import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, HelpCircle, RotateCcw, Home, Award, ChevronRight, ChevronLeft, Flag } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { QUIZ } from '../data/labData.js';
import { Card, Page, InfoBox, Button } from '../components/ui.jsx';

function predikat(score) {
  if (score >= 90) return { l: 'SANGAT BAIK', c: 'bg-green-600', e: '🏆' };
  if (score >= 80) return { l: 'BAIK', c: 'bg-sky-600', e: '🎉' };
  if (score >= 70) return { l: 'CUKUP', c: 'bg-amber-500', e: '🙂' };
  return { l: 'PERLU BELAJAR LAGI', c: 'bg-red-500', e: '📚' };
}

export default function Quiz() {
  const { goTo, addQuizResult, completeStep, showToast } = useApp();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({}); // idx -> option
  const [feedback, setFeedback] = useState(null); // 'benar'|'salah' setelah memilih
  const [finished, setFinished] = useState(false);

  const q = QUIZ[current];
  const answeredCount = Object.keys(answers).length;

  const pick = (opt) => {
    if (feedback) return;
    setAnswers((a) => ({ ...a, [current]: opt }));
    setFeedback(opt === q.answer ? 'benar' : 'salah');
  };

  const next = () => {
    if (current < QUIZ.length - 1) {
      setCurrent((c) => c + 1);
      setFeedback(null);
    } else {
      const correct = Object.entries(answers).filter(([i, o]) => QUIZ[i].answer === o).length;
      const score = Math.round((correct / QUIZ.length) * 100);
      setFinished(true);
      addQuizResult({ score, correct, wrong: QUIZ.length - correct, total: QUIZ.length, predikat: predikat(score).l });
      completeStep('quiz');
      showToast(`Quiz selesai — nilai ${score}!`, 'ok');
    }
  };

  const reset = () => {
    setCurrent(0); setAnswers({}); setFeedback(null); setFinished(false);
  };

  // ===== HALAMAN HASIL QUIZ =====
  if (finished) {
    const correct = Object.entries(answers).filter(([i, o]) => QUIZ[i].answer === o).length;
    const score = Math.round((correct / QUIZ.length) * 100);
    const p = predikat(score);
    return (
      <Page title="Hasil Evaluasi" subtitle="Nilai akhir quiz pemahaman praktikum biodiesel." icon={<Award size={22} />}>
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-md mx-auto">
          <Card className="p-8 text-center">
            <p className="text-6xl mb-2">{p.e}</p>
            <div className={`inline-block text-white text-4xl font-extrabold px-8 py-4 rounded-2xl ${p.c} shadow-lg`}>{score}</div>
            <p className="mt-3 font-extrabold text-green-900">Predikat: {p.l}</p>
            <p className="text-sm text-slate-500 mt-1">Skala 0–100</p>

            <div className="grid grid-cols-3 gap-2 mt-6 text-center">
              <div className="rounded-xl bg-green-50 border border-green-200 p-3">
                <p className="text-xl font-extrabold text-green-700">{correct}</p>
                <p className="text-[10px] font-bold text-green-600">BENAR</p>
              </div>
              <div className="rounded-xl bg-red-50 border border-red-200 p-3">
                <p className="text-xl font-extrabold text-red-600">{QUIZ.length - correct}</p>
                <p className="text-[10px] font-bold text-red-500">SALAH</p>
              </div>
              <div className="rounded-xl bg-sky-50 border border-sky-200 p-3">
                <p className="text-xl font-extrabold text-sky-700">{QUIZ.length}</p>
                <p className="text-[10px] font-bold text-sky-600">TOTAL SOAL</p>
              </div>
            </div>

            <div className="mt-6 flex gap-2 justify-center flex-wrap">
              <Button variant="secondary" onClick={reset}><RotateCcw size={16} /> Ulangi Quiz</Button>
              <Button variant="amber" onClick={() => goTo('finish', { force: true })}><Flag size={16} /> Selesai — FINISH</Button>
              <Button onClick={() => goTo('home')}><Home size={16} /> Kembali ke Beranda</Button>
            </div>
          </Card>
        </motion.div>

        <div className="max-w-md mx-auto mt-4">
          <InfoBox type="info" title="Riwayat tersimpan">
            Nilai ini tersimpan di dashboard progres. Kamu bisa mengulang quiz untuk memperbaiki nilai.
          </InfoBox>
        </div>
      </Page>
    );
  }

  // ===== SOAL =====
  return (
    <Page title="Quiz Evaluasi" subtitle="5 soal pilihan ganda tentang praktikum pembuatan biodiesel. Jawab satu per satu; pembahasan muncul setelah memilih." icon={<HelpCircle size={22} />}>
      <div className="max-w-2xl mx-auto">
        {/* indikator */}
        <div className="flex items-center gap-1.5 mb-4">
          {QUIZ.map((_, i) => (
            <div key={i} className={`flex-1 h-2.5 rounded-full transition ${i < answeredCount ? 'bg-green-500' : i === current ? 'bg-sky-400' : 'bg-slate-200'}`} />
          ))}
          <span className="text-xs font-bold text-slate-500 ml-2">{answeredCount}/{QUIZ.length}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={current} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <Card className="p-6">
              <p className="text-[11px] font-bold text-sky-700 mb-2">SOAL {current + 1} DARI {QUIZ.length}</p>
              <h3 className="font-bold text-green-900 text-base mb-5 leading-snug">{q.q}</h3>

              <div className="space-y-2.5">
                {q.opts.map((o, i) => {
                  const chosen = answers[current] === i;
                  const isAnswer = i === q.answer;
                  let cls = 'border-slate-200 bg-white hover:border-sky-400';
                  if (feedback) {
                    if (isAnswer) cls = 'border-green-500 bg-green-50';
                    else if (chosen) cls = 'border-red-400 bg-red-50';
                    else cls = 'border-slate-200 bg-white opacity-60';
                  } else if (chosen) cls = 'border-sky-500 bg-sky-50';
                  return (
                    <button key={i} onClick={() => pick(i)} disabled={!!feedback}
                      className={`w-full text-left text-sm font-medium px-4 py-3 rounded-xl border-2 transition ${cls}`}>
                      <span className="font-extrabold mr-2 text-slate-400">{String.fromCharCode(65 + i)}.</span>
                      {o}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {feedback && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
                    <div className={`rounded-xl px-4 py-3 text-sm border-l-4 ${feedback === 'benar' ? 'bg-green-50 border-green-500 text-green-900' : 'bg-amber-50 border-amber-500 text-amber-900'}`}>
                      <p className="font-extrabold mb-1 flex items-center gap-1.5">
                        {feedback === 'benar' ? <><CheckCircle2 size={16} className="text-green-600" /> Jawabanmu benar!</> : '❌ Jawabanmu kurang tepat'}
                      </p>
                      <p className="leading-relaxed"><b>Pembahasan:</b> {q.bahas}</p>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <Button onClick={next}>
                        {current < QUIZ.length - 1 ? <>Soal Berikutnya <ChevronRight size={16} /></> : <>Lihat Hasil <Award size={16} /></>}
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between mt-4">
          <Button variant="ghost" disabled={current === 0} onClick={() => {
            const prev = current - 1;
            setCurrent(prev);
            setFeedback(answers[prev] !== undefined ? (answers[prev] === QUIZ[prev].answer ? 'benar' : 'salah') : null);
          }}>
            <ChevronLeft size={16} /> Sebelumnya
          </Button>
          <p className="text-[11px] text-slate-400 self-center">Pilih satu jawaban untuk melihat pembahasan</p>
        </div>
      </div>
    </Page>
  );
}
