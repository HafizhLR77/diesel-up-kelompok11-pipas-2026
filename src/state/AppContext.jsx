import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export const STEPS = [
  { id: 'apd', label: 'Penggunaan APD', path: 'apd', icon: 'shield' },
  { id: 'alat', label: 'Alat & Bahan', path: 'alat', icon: 'flask' },
  { id: 'analisis', label: 'Analisis Minyak', path: 'analisis', icon: 'search' },
  { id: 'penyaringan', label: 'Penyaringan', path: 'penyaringan', icon: 'filter' },
  { id: 'methoxide', label: 'Methoxide', path: 'methoxide', icon: 'droplets' },
  { id: 'reaksi', label: 'Transesterifikasi', path: 'reaksi', icon: 'flame' },
  { id: 'pemisahan', label: 'Pemisahan', path: 'pemisahan', icon: 'git-branch' },
  { id: 'pencucian', label: 'Pencucian', path: 'pencucian', icon: 'waves' },
  { id: 'pengeringan', label: 'Pengeringan', path: 'pengeringan', icon: 'wind' },
  { id: 'hasil', label: 'Hasil Akhir', path: 'hasil', icon: 'trophy' },
  { id: 'quiz', label: 'Quiz Evaluasi', path: 'quiz', icon: 'check-circle' },
];

// Tahap tambahan KHUSUS jalur 2 tahap — disisipkan setelah methoxide:
// ...methoxide → ESTERIFIKASI → PEMISAHAN 1 → transesterifikasi(reaksi) → pemisahan (kedua) ...
export const TWO_STAGE_STEPS = [
  { id: 'esterifikasi', label: 'Esterifikasi', path: 'esterifikasi', icon: 'repeat' },
  { id: 'pemisahan1', label: 'Pemisahan 1', path: 'pemisahan1', icon: 'git-branch' },
];

// Daftar langkah sesuai jalur proses
export function getSteps(route) {
  if (route !== '2-tahap') return STEPS;
  const out = [];
  for (const s of STEPS) {
    if (s.id === 'reaksi') out.push(...TWO_STAGE_STEPS);
    out.push(s);
  }
  return out;
}

export const ALL_PAGES = ['home', 'panduan', 'dashboard', 'flowchart', 'galeri', ...STEPS.map((s) => s.path), ...TWO_STAGE_STEPS.map((s) => s.path), 'finish'];

const LS_KEY = 'diesel-up-state-v2';
const LS_HISTORY_KEY = 'diesel-up-history-v1';

const AppContext = createContext(null);

function loadPersisted() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(LS_HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// Generate unique biodiesel ID: "BIO-<NIS>-<counter>-<year>"
function generateBiodieselId(nis, totalBatch) {
  const year = new Date().getFullYear();
  const counter = String(totalBatch + 1).padStart(3, '0');
  return `BIO-${nis}-${counter}-${year}`;
}

export function AppProvider({ children }) {
  const persisted = useMemo(loadPersisted, []);

  const [page, setPage] = useState('home');
  const [done, setDone] = useState(persisted.done || {});

  // ====== User identity (login) ======
  const [user, setUser] = useState(persisted.user || null); // { name, nis }

  // ====== Biodiesel history (index/ID system) ======
  const [biodieselHistory, setBiodieselHistory] = useState(loadHistory);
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

  // ====== State proses produksi (volume, takaran, keputusan murid) ======
  const [process, setProcess] = useState(persisted.process || {
    oilVolume: '',        // volume minyak jelantah (liter)
    filtered: false,      // minyak sudah disaring?
    filterQuality: null,  // 'kasar' | 'sedang' | 'halus'
    methanol: '',         // input murid (mL)
    koh: '',              // input murid (gram)
    methoxideAttempts: 0, // jumlah percobaan takaran
    methoxideValid: false,
    layerCorrectAttempts: 0,
    washGentle: null,     // true | false
    washCount: 0,         // jumlah kali pencucian
    dried: false,
    // Pengaturan suhu & waktu reaksi
    reactionTemp: '',     // suhu reaksi (°C)
    reactionTime: '',     // waktu reaksi (menit)
    reactionTempOk: null, // apakah suhu tepat?
    reactionTimeOk: null, // apakah waktu tepat?
    // Pemisahan pertama (jalur 2 tahap): buang air hasil esterifikasi
    estDone: false,       // esterifikasi sudah dijalankan tuntas?
    estLayerAttempts: 0,  // jumlah percobaan identifikasi lapisan (pemisahan 1)
    estSeparated: false,  // apakah lapisan air hasil esterifikasi sudah dibuang?
    // Parameter untuk outcome system
    stirring: true,       // apakah diaduk? (default true — ada magnetic stirrer)
    kohPercentage: null,  // % KOH dari massa minyak (dihitung saat methoxide valid)
    methanolRatio: null,  // rasio molar metanol:minyak (dihitung saat methoxide valid)
    ffaTinggi: null,      // apakah FFA > 2%? (dari analisis)
  });

  // ====== Materi kustom (eskalasi AI chatbot, dari guru/murid) ======
  const [customMaterials, setCustomMaterials] = useState(persisted.customMaterials || []);

  const [toast, setToast] = useState(null);

  // persist user + process state
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({ done, oil, route, routeReason, settings, quizHistory, process, customMaterials, user }));
    } catch { /* ignore */ }
  }, [done, oil, route, routeReason, settings, quizHistory, process, customMaterials, user]);

  // persist biodiesel history separately
  useEffect(() => {
    try {
      localStorage.setItem(LS_HISTORY_KEY, JSON.stringify(biodieselHistory));
    } catch { /* ignore */ }
  }, [biodieselHistory]);

  const setProcessField = (fields) => setProcess((p) => ({ ...p, ...fields }));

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
    const ffa = parseFloat(input.ffa);
    setRoute(r);
    setRouteReason(result.reasons);
    setDone((d) => ({ ...d, analisis: true }));
    // Set ffaTinggi untuk outcome system
    setProcessField({ ffaTinggi: !isNaN(ffa) && ffa > 2 });
    return { ...result, route: r };
  };

  // ====== Navigasi dengan guard urutan tahapan ======
  const stepsForRoute = getSteps(route);
  const stepIndex = stepsForRoute.findIndex((s) => s.path === page);
  const firstUndone = stepsForRoute.find((s) => !done[s.id]);

  const goTo = (target, opts = {}) => {
    if (ALL_PAGES.includes(target)) {
      // Navigasi bebas: murid bisa lanjut meski ada tahap yang belum sempurna
      // Ini memungkinkan biodiesel dengan berbagai kualitas (rarity rendah hingga tinggi)
      setPage(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const completeStep = (id) => {
    setDone((d) => ({ ...d, [id]: true }));
  };

  const progressPct = Math.round(
    (stepsForRoute.filter((s) => done[s.id]).length / stepsForRoute.length) * 100
  );

  const addQuizResult = (result) => {
    setQuizHistory((h) => [...h, { ...result, date: new Date().toISOString() }]);
  };

  // ====== Manajemen materi kustom chatbot ======
  const addMaterial = (m) => {
    setCustomMaterials((list) => [
      ...list,
      { id: `mat-${Date.now()}`, topic: m.topic, content: m.content, by: m.by || 'murid', date: new Date().toISOString() },
    ]);
  };
  const deleteMaterial = (id) => setCustomMaterials((l) => l.filter((m) => m.id !== id));

  // ====== Login & Logout ======
  const loginUser = ({ name, nis }) => {
    setUser({ name, nis });
  };

  const logoutUser = () => {
    // WARNING: semua data user akan hilang permanen (tidak ada database)
    if (confirm('⚠️ PERINGATAN: Jika kamu Sign Out, akun dan semua data praktikum akan HILANG PERMANEN karena website ini tidak memiliki database server.\n\nSemua biodiesel yang telah dibuat, riwayat quiz, dan progres akan terhapus.\n\nApakah kamu yakin ingin melanjutkan Sign Out?')) {
      setUser(null);
      setBiodieselHistory([]);
      setDone({});
      setOil({ ffa: '', acidNumber: '', kondisi: '', air: '', riwayat: '' });
      setRoute(null);
      setRouteReason([]);
      setQuizHistory([]);
      setProcess({
        oilVolume: '', filtered: false, filterQuality: null,
        methanol: '', koh: '', methoxideAttempts: 0, methoxideValid: false,
        layerCorrectAttempts: 0, washGentle: null, washCount: 0, dried: false,
        reactionTemp: '', reactionTime: '', reactionTempOk: null, reactionTimeOk: null,
        estDone: false, estLayerAttempts: 0, estSeparated: false,
        stirring: true, kohPercentage: null, methanolRatio: null, ffaTinggi: null,
      });
      setCustomMaterials([]);
      setPage('home');
      localStorage.removeItem(LS_KEY);
      localStorage.removeItem(LS_HISTORY_KEY);
      showToast('Kamu telah Sign Out. Semua data telah dihapus.', 'info');
    }
  };

  // ====== Simpan biodiesel selesai ke history ======
  const saveBiodiesel = ({ score, tier, parts }) => {
    setBiodieselHistory((h) => {
      const id = generateBiodieselId(user?.nis || '0000', h.length);
      const entry = {
        id,
        date: new Date().toISOString(),
        userName: user?.name || 'Anonim',
        userNis: user?.nis || '-',
        score,
        tierName: tier.name,
        tierEmoji: tier.emoji,
        route: route || '-',
        oilFfa: oil.ffa || '-',
        oilVolume: process.oilVolume || '-',
        filterQuality: process.filterQuality || '-',
        reactionTemp: process.reactionTemp || '-',
        reactionTime: process.reactionTime || '-',
        estSeparated: route === '2-tahap' ? (process.estSeparated === true ? 'ya' : 'tidak') : '-',
        partsDetail: parts, // simpan detail breakdown scoring
      };
      return [...h, entry];
    });
  };

  const resetProgress = () => {
    setDone({});
    setOil({ ffa: '', acidNumber: '', kondisi: '', air: '', riwayat: '' });
    setRoute(null);
    setRouteReason([]);
    setQuizHistory([]);
    setProcess({
      oilVolume: '', filtered: false, filterQuality: null,
      methanol: '', koh: '', methoxideAttempts: 0, methoxideValid: false,
      layerCorrectAttempts: 0, washGentle: null, washCount: 0, dried: false,
      reactionTemp: '', reactionTime: '', reactionTempOk: null, reactionTimeOk: null,
      estDone: false, estLayerAttempts: 0, estSeparated: false,
      stirring: true, kohPercentage: null, methanolRatio: null, ffaTinggi: null,
    });
    setPage('home');
    showToast('Progres praktikum direset.', 'info');
  };

  const value = {
    page, goTo, done, completeStep, progressPct,
    steps: stepsForRoute, // daftar langkah sesuai jalur (1/2 tahap)
    oil, setOil, route, routeReason, decideRoute, analyzeOil,
    settings, setSettings, quizHistory, addQuizResult, resetProgress,
    toast, showToast, firstUndone,
    process, setProcessField,
    customMaterials, addMaterial, deleteMaterial,
    user, loginUser, logoutUser,
    biodieselHistory, saveBiodiesel,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp harus dipakai di dalam AppProvider');
  return ctx;
}
