import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from './state/AppContext.jsx';
import Shell from './components/Shell.jsx';
import Login from './pages/Login.jsx';
import Home from './pages/Home.jsx';
import Panduan from './pages/Panduan.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Galeri from './pages/Galeri.jsx';
import Apd from './pages/Apd.jsx';
import AlatBahan from './pages/AlatBahan.jsx';
import Analisis from './pages/Analisis.jsx';
import Penyaringan from './pages/Penyaringan.jsx';
import Methoxide from './pages/Methoxide.jsx';
import Esterifikasi from './pages/Esterifikasi.jsx';
import Pemisahan1 from './pages/Pemisahan1.jsx';
import Reaksi from './pages/Reaksi.jsx';
import Pemisahan from './pages/Pemisahan.jsx';
import Pencucian from './pages/Pencucian.jsx';
import Pengeringan from './pages/Pengeringan.jsx';
import Hasil from './pages/Hasil.jsx';
import Flowchart from './pages/Flowchart.jsx';
import Quiz from './pages/Quiz.jsx';
import { Button, Card } from './components/ui.jsx';
import { Home as HomeIcon, RotateCcw, Flag, Network } from 'lucide-react';

export function Finish() {
  const { goTo, route } = useApp();
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md mx-auto text-center">
      <Card className="p-10">
        <div className="w-20 h-20 mx-auto rounded-full bg-amber-400 flex items-center justify-center mb-4 shadow-lg">
          <Flag size={36} className="text-amber-950" />
        </div>
        <h1 className="text-3xl font-extrabold text-green-900">FINISH</h1>
        <p className="text-slate-600 mt-2 text-sm">
          Praktikum virtual biodiesel selesai melalui jalur <b>{route === '2-tahap' ? '2 tahap' : '1 tahap'}</b> dan evaluasi telah kamu lakukan.
          Kamu kini memahami algoritma lengkap pembuatan biodiesel dari minyak jelantah!
        </p>
        <div className="flex flex-wrap gap-2 justify-center mt-6">
          <Button onClick={() => goTo('home')}><HomeIcon size={16} /> Kembali ke Beranda</Button>
          <Button variant="secondary" onClick={() => goTo('dashboard', { force: true })}>Dashboard</Button>
          <Button variant="secondary" onClick={() => goTo('flowchart', { force: true })}><Network size={15} /> Diagram</Button>
          <Button variant="ghost" onClick={() => goTo('quiz', { force: true })}><RotateCcw size={15} /> Ulangi Quiz</Button>
        </div>
      </Card>
    </motion.div>
  );
}

const PAGES = {
  home: Home,
  panduan: Panduan,
  dashboard: Dashboard,
  galeri: Galeri,
  apd: Apd,
  alat: AlatBahan,
  analisis: Analisis,
  penyaringan: Penyaringan,
  methoxide: Methoxide,
  esterifikasi: Esterifikasi,
  pemisahan1: Pemisahan1,
  reaksi: Reaksi,
  pemisahan: Pemisahan,
  pencucian: Pencucian,
  pengeringan: Pengeringan,
  hasil: Hasil,
  flowchart: Flowchart,
  quiz: Quiz,
  finish: Finish,
};

export default function App() {
  const { page, done, firstUndone, user } = useApp();

  // Show login screen if no user is logged in
  if (!user) return <Login />;

  // Auto-arahkan ke FINISH saat seluruh tahapan + quiz selesai
  React.useEffect(() => {
    if (!firstUndone && Object.keys(done).length >= 10 && page === 'quiz') {
      // quiz halaman sendiri menampilkan hasil; finish ditampilkan via navigasi
    }
  }, [firstUndone]);

  const Comp = PAGES[page] || Home;
  return (
    <Shell>
      <Comp />
    </Shell>
  );
}
