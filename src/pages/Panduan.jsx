import React from 'react';
import { BookOpen, ListChecks, MousePointerClick, ShieldAlert, GraduationCap, BarChart3 } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, Page, Button, InfoBox } from '../components/ui.jsx';

export default function Panduan() {
  const { goTo, steps, route } = useApp();
  return (
    <Page title="Petunjuk Penggunaan" subtitle="Ikuti langkah berikut agar pengalaman praktikum virtual berjalan terstruktur." icon={<BookOpen size={22} />}>
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="p-5">
          <h3 className="font-bold text-green-900 flex items-center gap-2 mb-3"><ListChecks size={18} className="text-green-600" /> Alur Praktikum</h3>
          <ol className="space-y-2 text-sm text-slate-700">
            {steps.map((s, i) => (
              <li key={s.id} className="flex gap-2.5 items-start">
                <span className="w-5 h-5 mt-0.5 shrink-0 rounded-full bg-gradient-to-br from-green-500 to-sky-500 text-white text-[10px] font-bold flex items-center justify-center">{i + 1}</span>
                <span><b>{s.label}</b> — selesaikan interaksi pada tahap ini agar tombol lanjut aktif.</span>
              </li>
            ))}
          </ol>
          <p className="text-xs text-slate-500 mt-3">
            {route === '2-tahap'
              ? 'Jalur 2 tahap aktif: setelah Methoxide, tahap ESTERIFIKASI dan PEMISAHAN 1 (buang air hasil esterifikasi) disisipkan sebelum Transesterifikasi, lalu Pemisahan (kedua) untuk gliserol.'
              : 'Jika analisis minyak menemukan FFA tinggi, jalur 2 tahap akan aktif: tahap ESTERIFIKASI dan PEMISAHAN 1 disisipkan setelah Methoxide, sebelum Transesterifikasi.'}
          </p>
        </Card>
        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="font-bold text-green-900 flex items-center gap-2 mb-3"><MousePointerClick size={18} className="text-sky-600" /> Cara Berinteraksi</h3>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
              <li>Centang checklist APD dan alat-bahan; klik setiap kartu untuk info detail.</li>
              <li>Isi data karakteristik minyak jelantah, lalu tekan <b>Analisis FFA</b> — sistem menentukan jalurmu.</li>
              <li>Ikuti animasi tiap proses dan selesaikan interaksi wajib (mis. identifikasi lapisan biodiesel/gliserol).</li>
              <li>Gunakan tombol <b>Kembali</b> / <b>Lanjut</b> di bagian bawah setiap halaman.</li>
              <li>Tanyakan apa saja ke <b>LabBot</b> (tombol chat kanan bawah).</li>
            </ul>
          </Card>
          <Card className="p-5">
            <h3 className="font-bold text-green-900 flex items-center gap-2 mb-3"><BarChart3 size={18} className="text-amber-600" /> Progres & Riwayat</h3>
            <p className="text-sm text-slate-700">Progres tersimpan otomatis di perangkat ini. Lihat <button onClick={() => goTo('dashboard')} className="text-sky-700 font-semibold underline">Dashboard</button> untuk persentase penyelesaian dan riwayat quiz. Nilai quiz menggunakan skala 0–100 dengan predikat.</p>
          </Card>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <InfoBox type="danger" title="Batasan Simulasi">
          Simulasi ini memisahkan <b>pembelajaran konsep</b> dari <b>instruksi eksperimen nyata</b>. Parameter operasional
          (takaran, suhu, waktu, ambang FFA) harus mengikuti SOP yang divalidasi guru — simulasi tidak menggantikannya.
        </InfoBox>
        <InfoBox type="info" title="Untuk Guru/Administrator">
          Ambang FFA penentu jalur 1 tahap vs 2 tahap dapat diatur pada halaman <b>Analisis Minyak</b> (panel Pengaturan Guru).
          Default 2% hanyalah contoh umum literatur, bukan angka universal.
        </InfoBox>
      </div>

      <div className="mt-8 flex justify-center">
        <Button onClick={() => goTo('apd')}><GraduationCap size={18} /> Saya Siap — Mulai Praktikum</Button>
      </div>
    </Page>
  );
}
