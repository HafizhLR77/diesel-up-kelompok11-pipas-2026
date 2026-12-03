import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, LayoutDashboard, HelpCircle, Menu, X, Home, LogOut } from 'lucide-react';
import { useApp, STEPS } from '../state/AppContext.jsx';
import { Toast } from './ui.jsx';
import Chatbot from './Chatbot.jsx';

function Header() {
  const { goTo, progressPct, page, user, logoutUser } = useApp();
  const [open, setOpen] = React.useState(false);
  const inLab = !['home', 'panduan', 'dashboard'].includes(page);

  const links = [
    { label: 'Beranda', target: 'home' },
    { label: 'Dashboard', target: 'dashboard' },
    { label: 'Galeri', target: 'galeri' },
    { label: 'Petunjuk', target: 'panduan' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-green-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
        <button onClick={() => goTo('home')} className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 via-sky-500 to-amber-400 flex items-center justify-center text-white shadow group-hover:scale-105 transition">
            <FlaskConical size={22} />
          </div>
          <div className="leading-tight text-left">
            <p className="font-extrabold text-green-900 tracking-wide">DIESEL-UP</p>
            <p className="text-[10px] text-slate-500 uppercase">Virtual Lab Biodiesel</p>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1 ml-auto">
          {links.map((l) => (
            <button key={l.target} onClick={() => goTo(l.target)}
              className="px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-green-50 hover:text-green-700 transition">
              {l.label}
            </button>
          ))}
          {user && (
            <button onClick={logoutUser}
              className="ml-2 px-3 py-1.5 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50 transition flex items-center gap-1.5">
              <LogOut size={15} /> Sign Out
            </button>
          )}
        </nav>

        {inLab && (
          <div className="hidden md:flex items-center gap-2 ml-2 min-w-[160px]">
            <div className="h-2.5 bg-green-100 rounded-full flex-1 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-500 to-sky-500 rounded-full transition-all" style={{ width: `${progressPct}%` }} />
            </div>
            <span className="text-xs font-bold text-green-700">{progressPct}%</span>
          </div>
        )}

        <button className="md:hidden ml-auto" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {inLab && (
        <div className="md:hidden px-4 pb-2 flex items-center gap-2">
          <div className="h-2 bg-green-100 rounded-full flex-1 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-green-500 to-sky-500 rounded-full" style={{ width: `${progressPct}%` }} />
          </div>
          <span className="text-xs font-bold text-green-700">{progressPct}%</span>
        </div>
      )}

      {open && (
        <div className="md:hidden border-t border-green-100 px-4 py-2 flex flex-col">
          {links.map((l) => (
            <button key={l.target} onClick={() => { goTo(l.target); setOpen(false); }}
              className="text-left py-2 text-sm font-semibold text-slate-700">
              {l.label}
            </button>
          ))}
          {user && (
            <button onClick={() => { logoutUser(); setOpen(false); }}
              className="text-left py-2 text-sm font-semibold text-red-600 flex items-center gap-1.5">
              <LogOut size={15} /> Sign Out
            </button>
          )}
        </div>
      )}
    </header>
  );
}

function StepBar() {
  const { page, goTo, done } = useApp();
  const inLab = STEPS.some((s) => s.path === page);
  if (!inLab) return null;
  const activeIdx = STEPS.findIndex((s) => s.path === page);

  return (
    <div className="bg-gradient-to-r from-green-700 via-green-600 to-sky-700">
      <div className="max-w-6xl mx-auto px-4 py-2 flex gap-1.5 overflow-x-auto no-scrollbar">
        {STEPS.map((s, i) => {
          const active = s.path === page;
          const completed = done[s.id];
          return (
            <button key={s.id} onClick={() => goTo(s.path)}
              className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                active ? 'bg-white text-green-800 shadow' : completed ? 'bg-white/25 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                completed ? 'bg-green-500 text-white' : active ? 'bg-green-800 text-white' : 'bg-white/30 text-white'
              }`}>{completed ? '✓' : i + 1}</span>
              {s.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Shell({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-sky-50">
      <Header />
      <StepBar />
      <main className="px-4 py-6 md:py-10">{children}</main>
      <footer className="border-t border-green-100 bg-white/70 py-5 text-center text-xs text-slate-500 px-4">
        <p className="font-semibold text-green-800 mb-1">DIESEL-UP — Simulasi Algoritma Proses Pembuatan Biodiesel dari Minyak Jelantah</p>
        <p>Media pembelajaran praktikum untuk SMK Kelas X. Simulasi ini bersifat edukatif dan bukan instruksi eksperimen nyata. Praktikum nyata hanya boleh dilakukan di bawah pengawasan guru dengan SOP dan fasilitas keselamatan laboratorium.</p>
      </footer>
      <Chatbot />
      <ToastHost />
    </div>
  );
}

function ToastHost() {
  const { toast } = useApp();
  return <Toast toast={toast} />;
}
