import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCircle, Hash, LogIn, Leaf } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';

export default function Login() {
  const { loginUser } = useApp();
  const [name, setName] = useState('');
  const [nis, setNis] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = 'Nama wajib diisi.';
    else if (name.trim().length < 2) e.name = 'Nama minimal 2 karakter.';
    if (!nis.trim()) e.nis = 'NIS wajib diisi.';
    else if (!/^\d{5,12}$/.test(nis.trim())) e.nis = 'NIS harus berupa angka (5–12 digit).';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    loginUser({ name: name.trim(), nis: nis.trim() });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-700 via-emerald-600 to-teal-500 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 90 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-500 p-7 text-center">
          <div className="flex justify-center mb-3">
            <div className="bg-white/20 rounded-2xl p-3">
              <Leaf size={36} className="text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-extrabold text-white leading-tight">DIESEL-UP</h1>
          <p className="text-green-100 text-sm mt-1">Lab Virtual Biodiesel</p>
          <p className="text-green-200 text-xs mt-0.5">Kelompok 11 · PIPAS 2026</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-7 space-y-5">
          <div>
            <p className="text-slate-600 text-sm text-center mb-5">Masukkan identitasmu untuk memulai praktikum virtual.</p>

            {/* Nama */}
            <div className="mb-4">
              <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">Nama Lengkap</label>
              <div className="relative">
                <UserCircle size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => { setName(e.target.value); setErrors((er) => ({ ...er, name: undefined })); }}
                  placeholder="Contoh: Muhammad Dido Luthfi Lie"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-green-400 transition ${errors.name ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'}`}
                />
              </div>
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
            </div>

            {/* NIS */}
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">NIS (Nomor Induk Siswa)</label>
              <div className="relative">
                <Hash size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  inputMode="numeric"
                  value={nis}
                  onChange={(e) => { setNis(e.target.value.replace(/\D/g, '')); setErrors((er) => ({ ...er, nis: undefined })); }}
                  placeholder="Contoh: 12611529"
                  maxLength={12}
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-green-400 transition ${errors.nis ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-slate-50'}`}
                />
              </div>
              {errors.nis && <p className="text-xs text-red-500 mt-1">{errors.nis}</p>}
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-700 hover:to-emerald-600 text-white font-bold py-3.5 rounded-xl shadow-lg transition text-sm"
          >
            <LogIn size={18} /> Mulai Praktikum
          </motion.button>

          <p className="text-[11px] text-slate-400 text-center leading-relaxed">
            Data hanya tersimpan di perangkat ini dan tidak dikirim ke server mana pun.
          </p>
        </form>
      </motion.div>
    </div>
  );
}
