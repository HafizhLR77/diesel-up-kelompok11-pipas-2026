import React from 'react';
import { motion } from 'framer-motion';
import { Play, BookOpen, FlaskConical, Target, Droplets, ShieldCheck, Trophy, CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, Button, InfoBox, Flask3SVG, BeakerSVG, ErlenmeyerSVG, StudentSVG } from '../components/ui.jsx';

const TUJUAN = [
  'Memahami penggunaan APD dalam praktikum',
  'Mengenali alat dan bahan pembuatan biodiesel',
  'Memahami proses pencampuran metanol dan KOH',
  'Memahami reaksi transesterifikasi',
  'Memahami pemisahan gliserol dan biodiesel',
  'Memahami proses pencucian dan pengeringan biodiesel',
  'Mampu menentukan jalur proses berdasarkan karakteristik minyak jelantah',
];

export default function Home() {
  const { goTo } = useApp();

  return (
    <div className="max-w-6xl mx-auto">
      {/* HERO */}
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 font-semibold text-xs px-3 py-1.5 rounded-full border border-green-200 mb-4">
            <Sparkles size={14} /> Media Pembelajaran Praktikum Berbasis Algoritma • SMK Kelas X
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-green-900 mb-4">
            DIESEL-UP
            <span className="block text-xl md:text-2xl font-bold text-sky-700 mt-2">
              Simulasi Algoritma Proses Pembuatan Biodiesel dari Minyak Jelantah
            </span>
          </h1>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Lakukan praktikum <b>Virtual Laboratory Biodiesel</b> dari awal hingga akhir: gunakan APD, siapkan alat
            dan bahan, analisis karakteristik minyak jelantah, biarkan sistem menentukan jalur reaksi
            (transesterifikasi 1 tahap atau 2 tahap), lalu pisahkan, cuci, dan keringkan biodiesel. Diakhiri
            evaluasi pemahamanmu.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => goTo('apd')} className="text-base px-6 py-3">
              <Play size={18} /> Mulai Praktikum
            </Button>
            <Button variant="secondary" onClick={() => goTo('panduan')}>
              <BookOpen size={18} /> Petunjuk Penggunaan
            </Button>
          </div>
        </motion.div>

        {/* Ilustrasi lab */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }}
          className="relative"
        >
          <Card className="p-6 md:p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-100 via-white to-green-100 opacity-70" />
            <div className="relative flex items-end justify-center gap-2 md:gap-4 h-56 md:h-64">
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
                <BeakerSVG className="w-14 md:w-16" liquid="#0ea5e9" bubbles />
              </motion.div>
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2.6, delay: 0.4 }}>
                <Flask3SVG className="w-20 md:w-24" liquid="#facc15" heat />
              </motion.div>
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3.4, delay: 0.8 }}>
                <BeakerSVG className="w-14 md:w-16" liquid="#a3e635" bubbles />
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ repeat: Infinity, duration: 3, delay: 0.2 }}>
                <ErlenmeyerSVG className="w-16 md:w-20" liquid="#4ade80" drying />
              </motion.div>
            </div>
            <div className="relative mt-4 flex items-center justify-center gap-2 text-xs text-slate-500 font-medium flex-wrap">
              <span className="bg-sky-100 text-sky-700 px-2 py-1 rounded-full">Minyak Jelantah</span>
              <FlaskConical size={12} className="text-green-600" />
              <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded-full">Transesterifikasi</span>
              <FlaskConical size={12} className="text-green-600" />
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full">Biodiesel ✅</span>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* TUJUAN */}
      <section className="mt-14">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-amber-400 text-amber-950 flex items-center justify-center"><Target size={20} /></div>
          <h2 className="text-2xl font-extrabold text-green-900">Tujuan Pembelajaran</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TUJUAN.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Card className="p-4 h-full flex gap-3 items-start hover:shadow-lg transition-shadow">
                <span className="shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-sky-500 text-white font-bold text-sm flex items-center justify-center">{i + 1}</span>
                <p className="text-sm text-slate-700 font-medium leading-snug">{t}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FITUR UTAMA */}
      <section className="mt-14 grid md:grid-cols-3 gap-4">
        {[
          { icon: <Droplets size={22} />, t: 'Decision System Otomatis', d: 'Masukkan nilai FFA minyak jelantah, sistem menentukan jalur 1 tahap atau 2 tahap.', c: 'from-sky-500 to-sky-700' },
          { icon: <FlaskConical size={22} />, t: 'Simulasi Laboratorium', d: 'Setiap proses divisualisasikan dengan animasi: methoxide, reaksi, pemisahan, pencucian, pengeringan.', c: 'from-green-500 to-green-700' },
          { icon: <Trophy size={22} />, t: 'Quiz & Penilaian Otomatis', d: '5 soal evaluasi dengan pembahasan, nilai 0–100, dan predikat hasil belajar.', c: 'from-amber-400 to-amber-600' },
        ].map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <Card className="p-5 h-full">
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${f.c} text-white flex items-center justify-center mb-3 shadow`}>{f.icon}</div>
              <h3 className="font-bold text-green-900 mb-1.5">{f.t}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{f.d}</p>
            </Card>
          </motion.div>
        ))}
      </section>

      {/* KEAMANAN */}
      <section className="mt-14">
        <InfoBox type="warn" title="Peringatan Keselamatan">
          <p><b>Metanol</b> bersifat <b>toksik</b> dan <b>mudah terbakar</b>; <b>KOH</b> bersifat <b>korosif</b>. Simulasi digital
          ini adalah media belajar konsep, bukan instruksi eksperimen. Praktikum nyata hanya boleh dilakukan dengan
          pengawasan guru, fasilitas keselamatan, dan SOP laboratorium yang telah divalidasi.</p>
        </InfoBox>
      </section>

      {/* KARAKTER APD */}
      <section className="mt-8 flex flex-col md:flex-row items-center gap-6">
        <Card className="p-6 flex items-center gap-5">
          <StudentSVG className="w-24" />
          <div className="text-sm">
            <p className="font-bold text-green-900 mb-1 flex items-center gap-1.5"><ShieldCheck size={16} className="text-green-600" /> Sebelum praktikum dimulai</p>
            <p className="text-slate-600">Kamu akan melewati tahap pemeriksaan APD dan kelengkapan alat-bahan. Setiap tahapan divalidasi sebelum bisa lanjut — persis seperti praktikum sungguhan.</p>
          </div>
        </Card>
      </section>

      <div className="mt-12 text-center">
        <Button onClick={() => goTo('apd')} className="text-base px-8 py-3.5">
          <Play size={18} /> Mulai Praktikum Sekarang
        </Button>
      </div>
    </div>
  );
}
