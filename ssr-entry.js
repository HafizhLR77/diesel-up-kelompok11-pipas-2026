// Test fungsional algoritma keputusan + chatbot + quiz scoring.
import React from 'react';
import { renderToString } from 'react-dom/server';
import { AppProvider, useApp } from './src/state/AppContext.jsx';
import { botReply } from './src/data/labData.js';
import { QUIZ } from './src/data/labData.js';
import { computeTargets, validateDosing, computeRarity } from './src/data/rarity.js';

globalThis.window = { scrollTo: () => {}, addEventListener: () => {}, removeEventListener: () => {} };
globalThis.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };

let fails = 0;
const assert = (cond, name) => {
  console.log(`${cond ? 'OK  ' : 'FAIL'} ${name}`);
  if (!cond) fails++;
};

function runDecision(ffa, threshold) {
  let out = null;
  function Probe() {
    const { decideRoute, settings, setSettings } = useApp();
    React.useEffect(() => {}); // noop
    // ubah threshold & panggil decideRoute saat render pertama
    if (settings.ffaThreshold !== threshold) {
      setSettings({ ...settings, ffaThreshold: threshold });
      return null;
    }
    const r = decideRoute({ ffa: String(ffa), acidNumber: '', kondisi: 'jernih', air: 'kering', riwayat: 'sekali' });
    out = r;
    return null;
  }
  renderToString(React.createElement(AppProvider, null, React.createElement(Probe)));
  // render pertama setSettings, kedua belum — perlu render ulang:
  renderToString(React.createElement(AppProvider, null, React.createElement(Probe)));
  return out;
}

const d1 = runDecision(1.5, 2.0);
assert(d1 && d1.valid === true, 'FFA 1.5% (ambang 2%) → valid');
assert(d1 && d1.route === '1-tahap', 'FFA 1.5% → jalur 1 tahap');
const d2 = runDecision(4.2, 2.0);
assert(d2 && d2.route === '2-tahap', 'FFA 4.2% → jalur 2 tahap');
const d3 = runDecision('', 2.0);
assert(d3 && d3.valid === false, 'FFA kosong → tidak valid, minta lengkap data');
const d4 = runDecision(2.0, 2.0);
assert(d4 && d4.route === '1-tahap', 'FFA tepat 2.0% (batas) → 1 tahap');
const d5 = runDecision(2.01, 2.0);
assert(d5 && d5.route === '2-tahap', 'FFA 2.01% → 2 tahap');

assert(botReply('apa fungsi koh?').length > 20, 'Chatbot menjawab soal KOH');
assert(botReply('apa itu transesterifikasi').toLowerCase().includes('metil'), 'Chatbot: transesterifikasi menyebut metil ester');
assert(botReply('xyz random asdf').includes('belum'), 'Chatbot: fallback untuk pertanyaan tak dikenal');
assert(botReply('apa itu rarity biodiesel?').toLowerCase().includes('rarity'), 'Chatbot: menjawab soal rarity');
assert(botReply('bagaimana rumus takaran metanol?').toLowerCase().includes('20%'), 'Chatbot: menjawab rumus takaran');
assert(botReply('bagaimana cara tambah materi baru?').toLowerCase().includes('materi'), 'Chatbot: menjawab tambah materi');
assert(QUIZ.length === 5 && QUIZ.every((q) => q.opts.length === 4 && typeof q.answer === 'number'), 'Quiz: 5 soal, 4 opsi, kunci jawaban ada');

// ====== TEST: RUMUS TAKARAN ======
const t1 = computeTargets(1, null); // 1 liter
assert(t1 && Math.abs(t1.metanolTarget - 200) < 0.01, 'Rumus: 1 L minyak → 200 mL metanol');
assert(t1 && Math.abs(t1.kohTarget - 8.8) < 0.01, 'Rumus: 1 L minyak → 8,8 g KOH');
const t2 = computeTargets(2, 4.5); // 2 liter, FFA 4.5% (koreksi)
assert(t2 && t2.metanolTarget === 400, 'Rumus: 2 L minyak → 400 mL metanol');
assert(t2 && t2.kohTarget > 17.6, 'Rumus: FFA 4,5% menambah KOH (koreksi)');
assert(computeTargets('', null) === null, 'Rumus: volume kosong → null');

// ====== TEST: VALIDASI TAKARAN ======
const vOk = validateDosing(200, 8.8, t1);
assert(vOk.valid === true, 'Takaran tepat (200 mL, 8,8 g) → valid');
assert(vOk.accuracy >= 24, 'Takaran tepat → akurasi tinggi');
const vMolarOver = validateDosing(400, 8.8, t1);
assert(vMolarOver.valid === false && vMolarOver.consequences.length >= 1, 'Metanol 2× target → konsekuensi');
assert(vMolarOver.consequences.some((c) => c.toLowerCase().includes('metanol')), 'Konsekuensi menyebut metanol');
const vKohOver = validateDosing(200, 20, t1);
assert(vKohOver.valid === false && vKohOver.consequences.some((c) => c.toLowerCase().includes('sabun')), 'KOH berlebih → konsekuensi sabun');
const vUnder = validateDosing(100, 4, t1);
assert(vUnder.valid === false && vUnder.consequences.length >= 2, 'Kedua takaran kurang → 2 konsekuensi');
const vMissing = validateDosing('', '', t1);
assert(vMissing.valid === false && vMissing.problems.length >= 2, 'Input kosong → masalah terdaftar');
const vNear = validateDosing(205, 9, t1); // dalam ±10%
assert(vNear.valid === true, 'Takaran ±2-3% → masih valid (toleransi 10%)');

// ====== TEST: RARITY SYSTEM ======
const procPerfect = {
  filterQuality: 'halus', doseAccuracy: 25, methoxideValid: true, methoxideAttempts: 1,
  layerCorrectAttempts: 1, washGentle: true, dried: true,
};
const rPerfect = computeRarity(procPerfect, '1-tahap');
assert(rPerfect.score === 85, `Rarity: proses sempurna → 85 (dapat ${rPerfect.score})`);
assert(rPerfect.tier.name === 'SOLUSI MASA DEPAN', 'Rarity: skor 85 → SOLUSI MASA DEPAN');

const procBad = {
  filterQuality: 'kasar', doseAccuracy: 0, methoxideValid: false, methoxideAttempts: 5,
  layerCorrectAttempts: 5, washGentle: false, dried: false,
};
const rBad = computeRarity(procBad, '1-tahap');
assert(rBad.tier.name === 'JELEK', `Rarity: proses buruk → JELEK (dapat ${rBad.tier.name})`);

const procMid = {
  filterQuality: 'sedang', doseAccuracy: 18, methoxideValid: true, methoxideAttempts: 2,
  layerCorrectAttempts: 1, washGentle: true, dried: true,
};
const rMid = computeRarity(procMid, '2-tahap');
assert(rMid.score > rBad.score && rMid.score < rPerfect.score, 'Rarity: proses sedang di tengah spektrum');
assert(['BAGUS', 'LUAR BIASA', 'INOVATIF'].includes(rMid.tier.name), `Rarity: proses sedang → tier menengah (dapat ${rMid.tier.name})`);
assert(rMid.parts.length === 6, 'Rarity: 6 komponen penilaian (tanpa quiz)');

console.log(fails === 0 ? 'LOGIC TESTS ALL PASS' : `${fails} LOGIC TESTS FAILED`);
