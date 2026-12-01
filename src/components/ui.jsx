import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle, Info, CheckCircle2, ChevronLeft, ChevronRight, Bell } from 'lucide-react';

// ============ Layout dasar ============
export function Card({ children, className = '', ...props }) {
  return (
    <div className={`bg-white rounded-2xl shadow-md border border-green-100 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function Page({ title, subtitle, icon, children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-1">
        {icon && <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-green-500 to-sky-600 text-white flex items-center justify-center shadow">{icon}</div>}
        <h1 className="text-2xl md:text-3xl font-extrabold text-green-900">{title}</h1>
      </div>
      {subtitle && <p className="text-slate-500 mb-5 text-sm md:text-base">{subtitle}</p>}
      {children}
    </motion.div>
  );
}

export function InfoBox({ type = 'info', title, children }) {
  const map = {
    info: { c: 'bg-sky-50 border-sky-300 text-sky-900', icon: <Info size={18} /> },
    warn: { c: 'bg-amber-50 border-amber-400 text-amber-900', icon: <AlertTriangle size={18} /> },
    danger: { c: 'bg-red-50 border-red-400 text-red-900', icon: <AlertTriangle size={18} /> },
    ok: { c: 'bg-green-50 border-green-400 text-green-900', icon: <CheckCircle2 size={18} /> },
  };
  const m = map[type];
  return (
    <div className={`flex gap-3 items-start border-l-4 rounded-r-xl px-4 py-3 border ${m.c}`}>
      <span className="mt-0.5 shrink-0">{m.icon}</span>
      <div className="text-sm leading-relaxed">
        {title && <p className="font-bold mb-0.5">{title}</p>}
        {children}
      </div>
    </div>
  );
}

export function Button({ children, variant = 'primary', className = '', disabled, ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl px-5 py-2.5 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed';
  const variants = {
    primary: 'bg-gradient-to-r from-green-600 to-sky-600 text-white shadow hover:shadow-lg',
    secondary: 'bg-white text-green-700 border-2 border-green-600 hover:bg-green-50',
    amber: 'bg-amber-400 text-amber-950 hover:bg-amber-300 shadow',
    ghost: 'text-slate-600 hover:bg-slate-100',
    danger: 'bg-red-600 text-white hover:bg-red-700 shadow',
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} disabled={disabled} {...props}>
      {children}
    </button>
  );
}

export function Modal({ open, onClose, title, children }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 relative max-h-[85vh] overflow-y-auto"
            initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={onClose} className="absolute top-3 right-3 text-slate-400 hover:text-slate-700"><X size={20} /></button>
            <h3 className="text-lg font-bold text-green-900 mb-3 pr-6">{title}</h3>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ============ Navigasi bawah halaman step ============
export function StepFooter({ onBack, onNext, nextDisabled, nextLabel = 'Lanjut', backLabel = 'Kembali' }) {
  return (
    <div className="flex justify-between items-center mt-8 gap-3 flex-wrap">
      <Button variant="secondary" onClick={onBack}>
        <ChevronLeft size={18} /> {backLabel}
      </Button>
      <Button onClick={onNext} disabled={nextDisabled} variant={nextDisabled ? 'ghost' : 'primary'}>
        {nextLabel} <ChevronRight size={18} />
      </Button>
    </div>
  );
}

// ============ Ilustrasi SVG alat lab ============
export function BeakerSVG({ liquid = '#a3e635', className = '', bubbles = false }) {
  return (
    <svg viewBox="0 0 80 100" className={className}>
      <path d="M20 12 h40 M20 12 v60 a12 12 0 0 0 12 12 h16 a12 12 0 0 0 12-12 v-60"
        fill="rgba(255,255,255,0.35)" stroke="#0f766e" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 46 h32 v26 a8 8 0 0 1-8 8 h-16 a8 8 0 0 1-8-8 z" fill={liquid} opacity="0.9" />
      {bubbles && [30, 40, 50, 35, 45].map((x, i) => (
        <circle key={i} cx={x} cy={70 - (i % 3) * 4} r="2" fill="#fff" opacity="0.6" className="bubble" style={{ animationDelay: `${i * 0.3}s` }} />
      ))}
    </svg>
  );
}

export function Flask3SVG({ liquid = '#facc15', className = '', heat = false }) {
  return (
    <svg viewBox="0 0 120 140" className={className}>
      <rect x="30" y="4" width="6" height="40" fill="none" stroke="#0f766e" strokeWidth="3" />
      <rect x="56" y="4" width="6" height="40" fill="none" stroke="#0f766e" strokeWidth="3" />
      <rect x="82" y="4" width="6" height="40" fill="none" stroke="#0f766e" strokeWidth="3" />
      <path d="M28 44 v10 l-16 52 a10 10 0 0 0 9 14 h78 a10 10 0 0 0 9-14 l-16-52 v-10"
        fill="rgba(255,255,255,0.3)" stroke="#0f766e" strokeWidth="3" strokeLinejoin="round" />
      <path d="M18 96 h84 l6 14 a10 10 0 0 1-9 10 h-78 a10 10 0 0 1-9-10 z" fill={liquid} opacity="0.85" />
      {heat && (
        <g stroke="#f97316" strokeWidth="2.5" strokeLinecap="round">
          <path d="M40 128 q5-8 0-14 M60 128 q5-8 0-14 M80 128 q5-8 0-14" className="flow-line" />
        </g>
      )}
    </svg>
  );
}

export function FunnelSepSVG({ topColor = '#a3e635', bottomColor = '#78350f', top = 0.5, className = '' }) {
  const topH = 70 * top;
  return (
    <svg viewBox="0 0 120 200" className={className}>
      <path d="M30 10 h60 v70 l-24 40 h-12 l-24-40 z" fill="rgba(255,255,255,0.4)" stroke="#0f766e" strokeWidth="3" strokeLinejoin="round" />
      <clipPath id="funnelClip"><path d="M32 12 h56 v68 l-23 38 h-10 l-23-38 z" /></clipPath>
      <g clipPath="url(#funnelClip)">
        <rect x="32" y={20 + (70 - topH)} width="56" height={topH} fill={topColor} opacity="0.9" />
        <rect x="32" y={20 + (70 - topH) + topH} width="56" height="60" fill={bottomColor} opacity="0.95" />
      </g>
      <rect x="54" y="120" width="12" height="40" fill="rgba(255,255,255,0.4)" stroke="#0f766e" strokeWidth="3" />
      <rect x="44" y="160" width="32" height="10" rx="4" fill="#0f766e" />
    </svg>
  );
}

export function ErlenmeyerSVG({ liquid = '#a3e635', className = '', drying = false }) {
  return (
    <svg viewBox="0 0 100 130" className={className}>
      <path d="M40 8 h20 v40 l24 56 a8 8 0 0 1-7 12 H23 a8 8 0 0 1-7-12 l24-56 z"
        fill="rgba(255,255,255,0.35)" stroke="#0f766e" strokeWidth="3" strokeLinejoin="round" />
      <path d="M24 96 h52 l5 8 a8 8 0 0 1-6 8 H25 a8 8 0 0 1-6-8 z" fill={liquid} opacity="0.9" />
      {drying && [40, 50, 60].map((x, i) => (
        <circle key={i} cx={x} cy={92} r="2.5" fill="#fff" opacity="0.7" className="bubble" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
    </svg>
  );
}

// Karakter siswa ber-APD
export function StudentSVG({ className = '' }) {
  return (
    <svg viewBox="0 0 160 200" className={className}>
      {/* jas lab */}
      <path d="M55 70 h50 v100 q0 8-10 8 h-30 q-10 0-10-8 z" fill="#f0fdf4" stroke="#16a34a" strokeWidth="2" />
      <line x1="80" y1="72" x2="80" y2="175" stroke="#16a34a" strokeWidth="2" strokeDasharray="4 3" />
      {/* kepala */}
      <circle cx="80" cy="42" r="22" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
      {/* rambut */}
      <path d="M58 42 a22 22 0 0 1 44 0 q-4-16-22-16 t-22 16" fill="#451a03" />
      {/* kacamata */}
      <rect x="62" y="38" width="14" height="10" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
      <rect x="84" y="38" width="14" height="10" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
      <line x1="76" y1="43" x2="84" y2="43" stroke="#0284c7" strokeWidth="2" />
      {/* masker */}
      <rect x="68" y="52" width="24" height="9" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
      {/* sarung tangan */}
      <circle cx="52" cy="108" r="8" fill="#facc15" stroke="#a16207" strokeWidth="1.5" />
      <circle cx="108" cy="108" r="8" fill="#facc15" stroke="#a16207" strokeWidth="1.5" />
      {/* sepatu */}
      <rect x="58" y="176" width="18" height="10" rx="3" fill="#334155" />
      <rect x="84" y="176" width="18" height="10" rx="3" fill="#334155" />
    </svg>
  );
}

// Toast notifikasi
export function Toast({ toast }) {
  const map = {
    info: 'bg-sky-600', warning: 'bg-amber-500', ok: 'bg-green-600', danger: 'bg-red-600',
  };
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
          className={`fixed top-20 left-1/2 -translate-x-1/2 z-[60] ${map[toast.type] || map.info} text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-2 max-w-md text-sm font-medium`}
        >
          <Bell size={16} /> {toast.message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
