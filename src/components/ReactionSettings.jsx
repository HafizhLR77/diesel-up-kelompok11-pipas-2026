import React, { useState } from 'react';
import { Thermometer, Magnet, Flame, Clock } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, InfoBox, Button } from './ui.jsx';
import { validateReaction, TEMP_OPTIMAL, TIME_OPTIMAL } from '../data/rarity.js';

// Panel pengaturan suhu, waktu & pengadukan — dipakai halaman Esterifikasi
// (jalur 2 tahap) dan Transesterifikasi (kedua jalur).
export default function ReactionSettings({ label = 'Reaksi' }) {
  const { process, setProcessField, showToast } = useApp();

  const [inputTemp, setInputTemp] = useState(process.reactionTemp || '');
  const [inputTime, setInputTime] = useState(process.reactionTime || '');
  const [stirring, setStirring] = useState(process.stirring !== false);
  const [showSettings, setShowSettings] = useState(false);
  const [validation, setValidation] = useState(null);

  const handleValidate = () => {
    const v = validateReaction(inputTemp, inputTime);
    setValidation(v);
    setProcessField({
      reactionTemp: inputTemp,
      reactionTime: inputTime,
      reactionTempOk: v.tempOk,
      reactionTimeOk: v.timeOk,
      stirring,
    });

    if (!stirring) {
      showToast('Peringatan: Tanpa pengadukan, minyak dan metanol tidak akan bercampur!', 'warning');
      setShowSettings(false);
      return;
    }
    if (v.tempOk && v.timeOk) {
      showToast('Suhu & waktu sudah optimal! Reaksi siap dijalankan.', 'ok');
      setShowSettings(false);
    } else {
      // Meski tidak optimal, pengaturan tetap disimpan & form tetap ditutup
      showToast('Pengaturan disimpan. Suhu/waktu tidak optimal — biodiesel akan terbentuk dengan kualitas lebih rendah.', 'warning');
      setShowSettings(false);
    }
  };

  return (
    <Card className="mb-5 p-5 bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-orange-900 flex items-center gap-2">
          <Flame size={18} className="text-orange-600" /> Pengaturan Suhu, Waktu & Pengadukan {label}
        </h3>
        {!showSettings && (
          <Button variant="amber" className="text-xs" onClick={() => setShowSettings(true)}>
            {process.reactionTemp && process.reactionTime ? 'Ubah Pengaturan' : 'Atur Sekarang'}
          </Button>
        )}
      </div>

      {showSettings ? (
        <div className="space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                <Thermometer size={14} className="text-red-500" /> Suhu Reaksi (°C)
              </label>
              <input
                type="number"
                value={inputTemp}
                onChange={(e) => setInputTemp(e.target.value)}
                placeholder={`Optimal: ${TEMP_OPTIMAL.min}–${TEMP_OPTIMAL.max}°C`}
                className="w-full px-3 py-2 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                <Clock size={14} className="text-blue-500" /> Waktu Reaksi (menit)
              </label>
              <input
                type="number"
                value={inputTime}
                onChange={(e) => setInputTime(e.target.value)}
                placeholder={`Optimal: ${TIME_OPTIMAL.min}–${TIME_OPTIMAL.max} menit`}
                className="w-full px-3 py-2 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>
          </div>

          {/* Pengadukan toggle */}
          <div className="bg-white rounded-xl border-2 border-blue-200 p-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={stirring}
                onChange={(e) => setStirring(e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-400"
              />
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <Magnet size={16} className="text-blue-600" /> Aktifkan Magnetic Stirrer (Pengadukan)
                </p>
                <p className="text-xs text-slate-500">Tanpa pengadukan, minyak dan metanol tidak akan bercampur — reaksi tidak terjadi!</p>
              </div>
            </label>
          </div>

          {!stirring && (
            <InfoBox type="danger" title="⚠️ Tanpa Pengadukan">
              Jika pengadukan dimatikan, minyak (non-polar) dan metanol (polar) akan tetap terpisah seperti air dan minyak.
              Tanpa kontak molekuler, <b>reaksi transesterifikasi tidak dapat terjadi</b> — hasil: biodiesel gagal total (outcome A2).
            </InfoBox>
          )}

          {validation && (
            <div className="space-y-2">
              {validation.tempConsequences.length > 0 && (
                <InfoBox type="warn">
                  <ul className="list-disc pl-4 space-y-1">
                    {validation.tempConsequences.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </InfoBox>
              )}
              {validation.timeConsequences.length > 0 && (
                <InfoBox type="warn">
                  <ul className="list-disc pl-4 space-y-1">
                    {validation.timeConsequences.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </InfoBox>
              )}
            </div>
          )}

          <div className="flex gap-2">
            <Button onClick={handleValidate} disabled={!inputTemp || !inputTime}>
              Validasi & Simpan Pengaturan
            </Button>
            <Button variant="secondary" onClick={() => setShowSettings(false)}>Batal</Button>
          </div>

          <InfoBox type="info" title="Toleransi pengaturan">
            Murid boleh memilih suhu & waktu di luar rentang optimal — biodiesel tetap bisa dibuat, namun <b>kualitas (rarity) akan turun</b> akibat konsekuensi kimia yang dijelaskan di atas.
          </InfoBox>
        </div>
      ) : (
        <div>
          {process.reactionTemp && process.reactionTime ? (
            <>
              <div className="grid sm:grid-cols-2 gap-3">
                <div className={`p-3 rounded-xl border-2 ${process.reactionTempOk ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}`}>
                  <p className="text-xs font-bold text-slate-600 flex items-center gap-1 mb-1">
                    <Thermometer size={12} /> Suhu
                  </p>
                  <p className="text-2xl font-extrabold text-slate-800">{process.reactionTemp}°C</p>
                  <p className="text-[10px] text-slate-500">{process.reactionTempOk ? '✓ Optimal' : '✗ Tidak optimal'}</p>
                </div>
                <div className={`p-3 rounded-xl border-2 ${process.reactionTimeOk ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}`}>
                  <p className="text-xs font-bold text-slate-600 flex items-center gap-1 mb-1">
                    <Clock size={12} /> Waktu
                  </p>
                  <p className="text-2xl font-extrabold text-slate-800">{process.reactionTime} menit</p>
                  <p className="text-[10px] text-slate-500">{process.reactionTimeOk ? '✓ Optimal' : '✗ Tidak optimal'}</p>
                </div>
              </div>
              {/* Stirring status */}
              <div className={`mt-3 p-3 rounded-xl border-2 ${process.stirring !== false ? 'bg-blue-50 border-blue-300' : 'bg-red-50 border-red-300'}`}>
                <p className="text-xs font-bold text-slate-600 flex items-center gap-1 mb-1">
                  <Magnet size={12} /> Pengadukan
                </p>
                <p className="text-sm font-bold text-slate-800">
                  {process.stirring !== false ? '✓ Aktif (Magnetic Stirrer ON)' : '✗ Tidak aktif — reaksi tidak akan terjadi!'}
                </p>
              </div>
            </>
          ) : (
            <p className="text-sm text-amber-700 font-semibold">Suhu, waktu & pengadukan belum diatur. Klik "Atur Sekarang" untuk memulai.</p>
          )}
        </div>
      )}
    </Card>
  );
}
