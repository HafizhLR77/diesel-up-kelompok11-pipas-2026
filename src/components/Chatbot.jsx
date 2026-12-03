import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot, X, Send, MessageCircle, PlusCircle, BookOpen, Trash2,
  ChevronDown, ChevronUp, GraduationCap, User, Shield,
} from 'lucide-react';
import { botReply } from '../data/labData.js';
import { useApp } from '../state/AppContext.jsx';

const GREETING = {
  from: 'bot',
  text: 'Halo! Saya LabBot 🤖 asisten virtual laboratorium biodiesel. Tanyakan apa saja, atau buka panel "Tambah Materi" untuk menambahkan pengetahuan baru ke basis saya!',
};

export default function Chatbot() {
  const { customMaterials, addMaterial, deleteMaterial, settings } = useApp();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState('chat'); // 'chat' | 'materi'
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  // Form tambah materi
  const [addForm, setAddForm] = useState({ topic: '', content: '', by: 'murid' });
  const [addError, setAddError] = useState('');
  const [addSuccess, setAddSuccess] = useState(false);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing, open, tab]);

  // Balas dengan KB built-in + materi kustom
  const smartReply = (text) => {
    const t = text.toLowerCase();
    // cek custom materials dulu
    for (const m of customMaterials) {
      const topicWords = m.topic.toLowerCase().split(/\s+/);
      const contentWords = m.content.toLowerCase().split(/\s+/);
      const allKeys = [...topicWords, ...contentWords.slice(0, 8)];
      if (allKeys.some((k) => k.length > 3 && t.includes(k))) {
        return `📖 [Materi dari ${m.by === 'guru' ? 'Guru' : 'Murid'}] "${m.topic}":\n${m.content}`;
      }
    }
    return botReply(text);
  };

  const send = (textOverride) => {
    const text = (textOverride || input).trim();
    if (!text) return;
    setMessages((m) => [...m, { from: 'user', text }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', text: smartReply(text) }]);
      setTyping(false);
    }, 700 + Math.random() * 500);
  };

  const handleQuick = (q) => {
    setMessages((m) => [...m, { from: 'user', text: q }]);
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', text: smartReply(q) }]);
      setTyping(false);
    }, 800);
  };

  const handleAddMaterial = () => {
    if (!addForm.topic.trim()) { setAddError('Topik wajib diisi.'); return; }
    if (addForm.content.trim().length < 20) { setAddError('Konten terlalu singkat (minimal 20 karakter).'); return; }
    setAddError('');
    addMaterial({ topic: addForm.topic.trim(), content: addForm.content.trim(), by: addForm.by });
    setAddForm({ topic: '', content: '', by: 'murid' });
    setAddSuccess(true);
    setTimeout(() => setAddSuccess(false), 2500);
    // Tambahkan notifikasi ke chat
    setMessages((m) => [...m, {
      from: 'bot',
      text: `✅ Materi baru ditambahkan: "${addForm.topic}". Sekarang kamu bisa tanya tentang topik ini!`,
    }]);
    setTab('chat');
  };

  const quick = ['Apa itu FFA?', 'Fungsi KOH?', 'Jalur 1 tahap vs 2 tahap?', 'Apa itu rarity biodiesel?'];

  return (
    <>
      {/* Tombol buka */}
      <motion.button
        whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
        onClick={() => setOpen((o) => !o)}
        className={`fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full shadow-xl flex items-center justify-center text-white transition ${
          open ? 'bg-slate-700' : 'bg-gradient-to-br from-sky-600 to-green-600'
        }`}
        aria-label="Buka asisten virtual"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
        {customMaterials.length > 0 && !open && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-400 rounded-full text-[9px] font-extrabold text-amber-900 flex items-center justify-center shadow">
            {customMaterials.length}
          </span>
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-24 right-5 z-50 w-[92vw] max-w-sm bg-white rounded-2xl shadow-2xl border border-green-200 flex flex-col overflow-hidden"
            style={{ height: tab === 'materi' ? '580px' : '480px' }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-green-600 to-sky-600 text-white px-4 py-3 flex items-center gap-2 shrink-0">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center"><Bot size={20} /></div>
              <div className="flex-1">
                <p className="font-bold text-sm leading-tight">LabBot — Asisten Virtual</p>
                <p className="text-[10px] text-white/80">
                  {customMaterials.length > 0 ? `${customMaterials.length} materi kustom tersimpan` : 'Siap menjawab pertanyaan biodiesel'}
                </p>
              </div>
            </div>

            {/* Tab bar */}
            <div className="flex border-b border-green-100 shrink-0">
              <button onClick={() => setTab('chat')}
                className={`flex-1 py-2 text-xs font-bold flex items-center justify-center gap-1 transition ${tab === 'chat' ? 'bg-green-50 text-green-700 border-b-2 border-green-600' : 'text-slate-500 hover:bg-slate-50'}`}>
                <MessageCircle size={13} /> Chat
              </button>
              <button onClick={() => setTab('materi')}
                className={`flex-1 py-2 text-xs font-bold flex items-center justify-center gap-1 transition ${tab === 'materi' ? 'bg-green-50 text-green-700 border-b-2 border-green-600' : 'text-slate-500 hover:bg-slate-50'}`}>
                <BookOpen size={13} /> Tambah Materi {customMaterials.length > 0 && <span className="bg-amber-400 text-amber-900 rounded-full px-1.5 py-0.5 text-[9px] font-extrabold">{customMaterials.length}</span>}
              </button>
            </div>

            {/* ===== TAB CHAT ===== */}
            {tab === 'chat' && (
              <>
                <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-gradient-to-b from-green-50/60 to-white">
                  {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[88%] px-3.5 py-2 rounded-2xl text-sm leading-relaxed shadow-sm whitespace-pre-wrap ${
                        m.from === 'user'
                          ? 'bg-sky-600 text-white rounded-br-sm'
                          : 'bg-white text-slate-700 border border-green-100 rounded-bl-sm'
                      }`}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                  {typing && (
                    <div className="flex justify-start">
                      <div className="bg-white border border-green-100 px-4 py-2.5 rounded-2xl rounded-bl-sm flex gap-1">
                        {[0, 1, 2].map((d) => (
                          <span key={d} className="w-1.5 h-1.5 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: `${d * 0.15}s` }} />
                        ))}
                      </div>
                    </div>
                  )}
                  <div ref={endRef} />
                </div>

                {messages.length <= 1 && (
                  <div className="px-3 pb-1 flex flex-wrap gap-1.5 shrink-0">
                    {quick.map((q) => (
                      <button key={q} onClick={() => handleQuick(q)}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-sky-100 text-sky-700 font-medium hover:bg-sky-200">
                        {q}
                      </button>
                    ))}
                  </div>
                )}

                <div className="p-2.5 border-t border-green-100 flex gap-2 shrink-0">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && send()}
                    placeholder="Tulis pertanyaanmu…"
                    className="flex-1 text-sm px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                  <button onClick={() => send()} className="w-10 rounded-xl bg-gradient-to-r from-green-600 to-sky-600 text-white flex items-center justify-center hover:opacity-90">
                    <Send size={17} />
                  </button>
                </div>
              </>
            )}

            {/* ===== TAB TAMBAH MATERI ===== */}
            {tab === 'materi' && (
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {/* Form tambah */}
                <div className="bg-green-50 rounded-xl border border-green-200 p-3">
                  <p className="text-xs font-bold text-green-900 mb-2 flex items-center gap-1.5">
                    <PlusCircle size={13} /> Tambahkan Materi Baru
                  </p>

                  {/* Role */}
                  <div className="flex gap-2 mb-2">
                    {[{ v: 'murid', l: 'Murid', Icon: User }, { v: 'guru', l: 'Guru', Icon: GraduationCap }].map(({ v, l, Icon }) => (
                      <button key={v} onClick={() => setAddForm((f) => ({ ...f, by: v }))}
                        className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-bold border-2 transition ${addForm.by === v ? 'border-green-600 bg-green-100 text-green-800' : 'border-slate-200 text-slate-500 hover:border-green-300'}`}>
                        <Icon size={12} /> {l}
                      </button>
                    ))}
                  </div>

                  <input
                    value={addForm.topic}
                    onChange={(e) => setAddForm((f) => ({ ...f, topic: e.target.value }))}
                    placeholder="Topik (mis: 'gliserin', 'biodiesel B20')"
                    className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-400 mb-2"
                    maxLength={80}
                  />
                  <textarea
                    value={addForm.content}
                    onChange={(e) => setAddForm((f) => ({ ...f, content: e.target.value }))}
                    placeholder="Tulis penjelasan materi di sini (minimal 20 karakter)…"
                    className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
                    rows={4}
                    maxLength={500}
                  />
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-[10px] text-slate-400">{addForm.content.length}/500</span>
                    {addError && <p className="text-[10px] text-red-500 font-bold">{addError}</p>}
                  </div>
                  <button
                    onClick={handleAddMaterial}
                    className="w-full mt-2 bg-gradient-to-r from-green-600 to-sky-600 text-white text-xs font-bold py-2 rounded-lg hover:opacity-90 transition flex items-center justify-center gap-1.5"
                  >
                    <PlusCircle size={13} /> Simpan Materi
                  </button>
                  {addSuccess && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] text-green-700 font-bold text-center mt-1">
                      ✅ Berhasil ditambahkan!
                    </motion.p>
                  )}
                </div>

                {/* Daftar materi kustom */}
                {customMaterials.length === 0 ? (
                  <div className="text-center py-6 text-sm text-slate-400">
                    <BookOpen size={28} className="mx-auto mb-2 opacity-30" />
                    Belum ada materi kustom. Tambahkan di atas!
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Materi Tersimpan ({customMaterials.length})</p>
                    {customMaterials.map((m) => (
                      <div key={m.id} className="bg-white rounded-xl border border-slate-200 p-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              {m.by === 'guru'
                                ? <GraduationCap size={11} className="text-green-600" />
                                : <User size={11} className="text-sky-600" />}
                              <span className={`text-[9px] font-bold uppercase ${m.by === 'guru' ? 'text-green-600' : 'text-sky-600'}`}>{m.by}</span>
                            </div>
                            <p className="text-xs font-bold text-slate-800">{m.topic}</p>
                            <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{m.content}</p>
                          </div>
                          <button onClick={() => deleteMaterial(m.id)}
                            className="shrink-0 w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-400 hover:text-red-600 transition"
                            title="Hapus materi">
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
