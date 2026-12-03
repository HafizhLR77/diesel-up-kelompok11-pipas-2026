import React from 'react';
import { Thermometer, Play, CheckCircle2, Flame, Magnet } from 'lucide-react';
import { Button } from './ui.jsx';

// Bench reaksi (labu leher tiga + kondensor + stirrer) — dipakai halaman
// Esterifikasi (jalur 2 tahap) dan Transesterifikasi (kedua jalur).
export default function ReaksiBench({ stage, temp, progress, color, onRun, running, done, label, catalyst }) {
  return (
    <div className="rounded-2xl border-2 border-green-100 bg-gradient-to-b from-sky-50/70 to-white p-5">
      {/* setup labu leher tiga */}
      <div className="flex items-end justify-center gap-4">
        {/* kondensor */}
        <div className="text-center">
          <svg width="52" height="90" viewBox="0 0 52 90">
            <rect x="8" y="2" width="36" height="70" rx="10" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.5" />
            <path d="M2 14 q10 8 0 18 M50 14 q-10 8 0 18 M2 42 q10 8 0 18 M50 42 q-10 8 0 18" stroke="#0284c7" strokeWidth="2" fill="none" className="flow-line" />
          </svg>
          <p className="text-[9px] font-bold text-sky-700">Kondensor</p>
        </div>
        {/* labu 3 */}
        <div className="text-center relative">
          <svg width="130" height="150" viewBox="0 0 130 150">
            <rect x="28" y="2" width="6" height="34" fill="none" stroke="#0f766e" strokeWidth="2.5" />
            <rect x="50" y="2" width="6" height="34" fill="none" stroke="#0f766e" strokeWidth="2.5" />
            <rect x="72" y="2" width="6" height="34" fill="none" stroke="#0f766e" strokeWidth="2.5" />
            {/* termometer */}
            <line x1="53" y1="0" x2="53" y2="70" stroke="#ef4444" strokeWidth="3" />
            <circle cx="53" cy="72" r="4" fill="#ef4444" />
            <path d="M26 36 v6 l-14 46 a10 10 0 0 0 9 14 h88 a10 10 0 0 0 9-14 l-14-46 v-6" fill="rgba(255,255,255,0.4)" stroke="#0f766e" strokeWidth="3" strokeLinejoin="round" />
            <clipPath id={`flaskClip-${stage}`}><path d="M18 82 h94 l8 16 a10 10 0 0 1-9 10 h-92 a10 10 0 0 1-9-10 z" /></clipPath>
            <g clipPath={`url(#flaskClip-${stage})`}>
              <rect x="12" y="80" width="106" height="42" fill={color} opacity="0.88" />
              {running && [0, 1, 2].map((i) => (
                <circle key={i} cx={45 + i * 20} cy={118} r="3" fill="#fff" opacity="0.7" className="bubble" style={{ animationDelay: `${i * 0.45}s` }} />
              ))}
            </g>
            {/* stir bar */}
            {running && (
              <g className="stir-bar">
                <rect x="52" y="112" width="22" height="7" rx="3.5" fill="#facc15" stroke="#a16207" />
              </g>
            )}
          </svg>
          <p className="text-[9px] font-bold text-green-700">Labu Leher Tiga + Termometer</p>
        </div>
        {/* magnetic stirrer + water bath */}
        <div className="text-center">
          <div className="w-20 h-12 rounded-t-xl bg-gradient-to-b from-amber-300 to-amber-500 border-2 border-amber-600 flex items-center justify-center">
            <Flame size={20} className={running ? 'text-red-600 animate-pulse' : 'text-amber-800'} />
          </div>
          <div className="w-24 h-14 rounded-xl bg-slate-800 flex items-center justify-center">
            <Magnet size={18} className={running ? 'text-amber-300' : 'text-slate-400'} />
          </div>
          <p className="text-[9px] font-bold text-slate-600 mt-1">Stirrer + Pemanas</p>
        </div>
      </div>

      {/* panel suhu & progress */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="bg-white rounded-xl border border-red-200 p-3 text-center">
          <p className="text-[10px] font-bold text-slate-500 flex items-center justify-center gap-1"><Thermometer size={12} className="text-red-500" /> SUHU (SOP)</p>
          <p className="text-2xl font-extrabold text-red-600">{temp}°C</p>
          <p className="text-[9px] text-slate-400">sesuai SOP lab</p>
        </div>
        <div className="bg-white rounded-xl border border-green-200 p-3">
          <p className="text-[10px] font-bold text-slate-500 mb-1.5">PROGRES {label}</p>
          <div className="h-3 bg-green-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-[10px] font-bold text-green-700 mt-1">{progress}%</p>
        </div>
      </div>

      <div className="mt-4 flex justify-center">
        {!running && !done && <Button variant="amber" onClick={onRun}><Play size={16} /> Jalankan {label}</Button>}
        {running && <p className="text-sm font-bold text-sky-700 animate-pulse">Reaksi berlangsung… pengadukan merata, suhu terkontrol.</p>}
        {done && <p className="text-sm font-bold text-green-700 flex items-center gap-1.5"><CheckCircle2 size={16} /> {label} selesai!</p>}
      </div>
      {catalyst && <p className="text-center text-[10px] text-slate-500 mt-2">{catalyst}</p>}
    </div>
  );
}
