import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export const STEPS = [
  { id: 'apd', label: 'Penggunaan APD', path: 'apd', icon: 'shield' },
  { id: 'alat', label: 'Alat & Bahan', path: 'alat', icon: 'flask' },
  { id: 'analisis', label: 'Analisis Minyak', path: 'analisis', icon: 'search' },
  { id: 'methoxide', label: 'Methoxide', path: 'methoxide', icon: 'droplets' },
  { id: 'reaksi', label: 'Transesterifikasi', path: 'reaksi', icon: 'flame' },
  { id: 'pemisahan', label: 'Pemisahan', path: 'pemisahan', icon: 'git-branch' },
  { id: 'pencucian', label: 'Pencucian', path: 'pencucian', icon: 'waves' },
  { id: 'pengeringan', label: 'Pengeringan', path: 'pengeringan', icon: 'wind' },
  { id: 'hasil', label: 'Hasil Akhir', path: 'hasil', icon: 'trophy' },
  { id: 'quiz', label: 'Quiz Evaluasi', path: 'quiz', icon: 'check-circle' },
];

export const ALL_PAGES = ['home', 'panduan', 'dashboard', 'flowchart', ...STEPS.map((s) => s.path), 'finish'];

const LS_KEY = 'diesel-up-state-v1';

const AppContext = createContext(null);

function loadPersisted() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function AppProvider({ children }) {
  const persisted = useMemo(loadPersisted, []);

  const [page, setPage] = useState('home');
  const [done, setDone] = useState(persisted.done || {});
  const [oil, setOil] = useState(
    persisted.oil || { ffa: '', acidNumber: '', kondisi: '', air: '', riwayat: '' }
  );
  const [route, setRoute] = useState(persisted.route || null); // '1-tahap' | '2-tahap'
  const [routeReason, setRouteReason] = useState(persisted.routeReason || []);
  const [settings, setSettings] = useState(persisted.settings || {
    ffaThreshold: 2.0,
    teacherMode: false,
  });
  const [quizHistory, setQuizHistory] = useState(persisted.quizHistory || []);
  const [toast, setToast] = useState(null);

  // persist
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({ done, oil, route, routeReason, settings, quizHistory }));
    } catch { /* ignore */ }
  }, [done, oil, route, routeReason, settings, quizHistory]);

  // toast auto-dismiss
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3800);
    return () => clearTimeout(t);
  }, [toast]);

  const showToast = (message, type = 'info') => setToast({ message, type });

  // ====== Algoritma keputusan jalur proses ======
  // Ambang FFA dapat diatur guru (default 2% sebagai contoh umum literatur,
  // bukan angka universal — wajib disesuaikan dengan SOP praktikum).
  const analyzeOil = (input) => {
    const ffa = parseFloat(input.ffa);
    const problems = [];
    if (input.ffa === '' || isNaN(ffa) || ffa < 0 || ffa > 100) problems.push('Nilai FFA wajib diisi (0–100%).');
    if (!input.kondisi) problems.push('Kondisi minyak wajib dipilih.');
    if (!input.air) problems.push('Kandungan air wajib dipilih.');
    if (!input.riwayat) problems.push('Riwayat penggunaan minyak wajib dipilih.');
    if (problems.length) return { valid: false, problems };

    const threshold = settings.ffaThreshold;
    const reasons = [];
    let useTwoStage = false;

    if (ffa > threshold) {
      useTwoStage = true;
      reasons.push(
        `Nilai FFA ${ffa}% melebihi ambang proses basa langsung (${threshold}% menurut pengaturan guru). FFA tinggi akan mengonsumsi katalis KOH dan membentuk sabun, sehingga reaksi basa langsung tidak efisien.`
      );
    } else {
      reasons.push(
        `Nilai FFA ${ffa}% masih memenuhi ambang proses basa langsung (${threshold}% menurut pengaturan guru), sehingga reaksi transesterifikasi basa dapat dilakukan langsung.`
      );
    }

    if (input.air === 'berair') {
      reasons.push(
        'Minyak masih mengandung air. Air mengganggu reaksi dan mendukung pembentukan sabun, sehingga minyak perlu dikeringkan/pemanasan awal lebih dulu sebelum reaksi.'
      );
    }
    if (input.kondisi === 'sangat-kotor') {
      reasons.push(
        'Minyak sangat kotor: perlu penyaringan partikel makanan sebelum diproses agar tidak mengganggu reaksi dan pemisahan.'
      );
    }
    if (input.kondisi === 'keruh' && useTwoStage) {
      reasons.push('Kondisi minyak keruh mendukung perlunya praperlakuan (esterifikasi) sebelum transesterifikasi.');
    }
    if (input.riwayat === 'berkali-kali') {
      reasons.push(
        'Minyak telah digunakan berkali-kali, umumnya berasam lemak bebas tinggi dan cenderung memerlukan praperlakuan.'
      );
    }
    if (input.acidNumber !== '' && !isNaN(parseFloat(input.acidNumber))) {
      const av = parseFloat(input.acidNumber);
      const estFfa = (av * 282.4) / 56.1 / 10; // konversi mg KOH/g -> % FFA (asumsi PM asam lemak ~282,4 g/mol)
      reasons.push(
        `Bilangan asam ${av} mg KOH/g setara kira-kira ${estFfa.toFixed(2)}% FFA (perkiraan konversi).`
      );
    }

    return { valid: true, useTwoStage, reasons, ffa, threshold };
  };

  const decideRoute = (input) => {
    const result = analyzeOil(input);
    if (!result.valid) return result;
    const r = result.useTwoStage ? '2-tahap' : '1-tahap';
    setRoute(r);
    setRouteReason(result.reasons);
    setDone((d) => ({ ...d, analisis: true }));
    return { ...result, route: r };
  };

  // ====== Navigasi dengan guard urutan tahapan ======
  const stepIndex = STEPS.findIndex((s) => s.path === page);
  const firstUndone = STEPS.find((s) => !done[s.id]);

  const goTo = (target, opts = {}) => {
    if (ALL_PAGES.includes(target)) {
      const idx = STEPS.findIndex((s) => s.path === target);
      if (idx > 0 && !opts.force) {
        const prevMissing = STEPS.slice(0, idx).filter((s) => !done[s.id]);
        if (prevMissing.length) {
          showToast(
            `Tahapan "${prevMissing[0].label}" belum diselesaikan. Selesaikan dulu sebelum melanjutkan.`,
            'warning'
          );
          setPage(prevMissing[0].path);
          return;
        }
      }
      setPage(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const completeStep = (id) => {
    setDone((d) => ({ ...d, [id]: true }));
  };

  const progressPct = Math.round(
    (STEPS.filter((s) => done[s.id]).length / STEPS.length) * 100
  );

  const addQuizResult = (result) => {
    setQuizHistory((h) => [...h, { ...result, date: new Date().toISOString() }]);
  };

  const resetProgress = () => {
    setDone({});
    setOil({ ffa: '', acidNumber: '', kondisi: '', air: '', riwayat: '' });
    setRoute(null);
    setRouteReason([]);
    setQuizHistory([]);
    setPage('home');
    showToast('Progres praktikum direset.', 'info');
  };

  const value = {
    page, goTo, done, completeStep, progressPct,
    oil, setOil, route, routeReason, decideRoute, analyzeOil,
    settings, setSettings, quizHistory, addQuizResult, resetProgress,
    toast, showToast, firstUndone,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp harus dipakai di dalam AppProvider');
  return ctx;
}
