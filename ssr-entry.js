// Test fungsional algoritma keputusan + chatbot + quiz scoring.
import React from 'react';
import { renderToString } from 'react-dom/server';
import { AppProvider, useApp } from './src/state/AppContext.jsx';
import { botReply } from './src/data/labData.js';
import { QUIZ } from './src/data/labData.js';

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
assert(QUIZ.length === 5 && QUIZ.every((q) => q.opts.length === 4 && typeof q.answer === 'number'), 'Quiz: 5 soal, 4 opsi, kunci jawaban ada');

console.log(fails === 0 ? 'LOGIC TESTS ALL PASS' : `${fails} LOGIC TESTS FAILED`);
