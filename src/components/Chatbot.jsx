import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, MessageCircle } from 'lucide-react';
import { botReply } from '../data/labData.js';

const GREETING = {
  from: 'bot',
  text: 'Halo! Saya LabBot 🤖 asisten virtual laboratorium biodiesel. Silakan tanyakan apa saja: APD, FFA, transesterifikasi, methoxide, gliserol, pencucian, quiz, dan lainnya.',
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing, open]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: 'user', text }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', text: botReply(text) }]);
      setTyping(false);
    }, 700 + Math.random() * 500);
  };

  const quick = ['Apa itu FFA?', 'Fungsi KOH?', 'Jalur 1 tahap vs 2 tahap?', 'Mengapa harus dicuci?'];

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
        onClick={() => setOpen((o) => !o)}
        className={`fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full shadow-xl flex items-center justify-center text-white transition ${
          open ? 'bg-slate-700' : 'bg-gradient-to-br from-sky-600 to-green-600'
        }`}
        aria-label="Buka asisten virtual"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-24 right-5 z-50 w-[92vw] max-w-sm h-[480px] bg-white rounded-2xl shadow-2xl border border-green-200 flex flex-col overflow-hidden"
          >
            <div className="bg-gradient-to-r from-green-600 to-sky-600 text-white px-4 py-3 flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center"><Bot size={20} /></div>
              <div>
                <p className="font-bold text-sm leading-tight">LabBot — Asisten Virtual</p>
                <p className="text-[10px] text-white/80">Siap menjawab pertanyaan biodiesel</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-gradient-to-b from-green-50/60 to-white">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] px-3.5 py-2 rounded-2xl text-sm leading-relaxed shadow-sm ${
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
              <div className="px-3 pb-1 flex flex-wrap gap-1.5">
                {quick.map((q) => (
                  <button key={q} onClick={() => { setInput(q); setTimeout(() => { setMessages((m) => [...m, { from: 'user', text: q }]); setTyping(true); setTimeout(() => { setMessages((m) => [...m, { from: 'bot', text: botReply(q) }]); setTyping(false); }, 800); }, 0); }}
                    className="text-[11px] px-2.5 py-1 rounded-full bg-sky-100 text-sky-700 font-medium hover:bg-sky-200">
                    {q}
                  </button>
                ))}
              </div>
            )}

            <div className="p-2.5 border-t border-green-100 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Tulis pertanyaanmu..."
                className="flex-1 text-sm px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <button onClick={send} className="w-10 rounded-xl bg-gradient-to-r from-green-600 to-sky-600 text-white flex items-center justify-center hover:opacity-90">
                <Send size={17} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
