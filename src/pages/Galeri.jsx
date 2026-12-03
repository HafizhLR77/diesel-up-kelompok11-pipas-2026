import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Award, Calendar, Thermometer, Clock, Filter, Droplets, Home, Gem, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, Page, Button } from '../components/ui.jsx';
import { RARITY_TIERS } from '../data/rarity.js';

function fmt(d) {
  return new Date(d).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
}

function BiodieselCard({ biodiesel, index }) {
  const [expanded, setExpanded] = useState(false);
  const tier = RARITY_TIERS.find((t) => t.name === biodiesel.tierName) || RARITY_TIERS.at(-1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className={`overflow-hidden border-2 ${expanded ? 'shadow-xl' : 'shadow-md'} transition-all`}>
        {/* Header Card */}
        <div className={`p-4 bg-gradient-to-r ${tier.color} flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <div className="text-4xl">{biodiesel.tierEmoji}</div>
            <div>
              <p className="text-xs font-bold text-white/80 uppercase tracking-wide">Biodiesel</p>
              <p className="text-lg font-extrabold text-white drop-shadow">{biodiesel.id}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-extrabold text-white drop-shadow">{biodiesel.score}</p>
            <p className="text-[10px] text-white/80 font-bold">/ 99</p>
          </div>
        </div>

        {/* Body Card */}
        <div className="p-4">
          <div className="mb-3">
            <p className={`inline-block text-sm font-bold px-3 py-1 rounded-full ${tier.text} bg-white/60`}>
              {biodiesel.tierName}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs mb-3">
            <div className="flex items-center gap-1.5 text-slate-600">
              <Calendar size={13} />
              <span>{fmt(biodiesel.date)}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-600">
              <Award size={13} />
              <span>{biodiesel.route}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-600">
              <Droplets size={13} />
              <span>FFA: {biodiesel.oilFfa}%</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-600">
              <FlaskConical size={13} />
              <span>Vol: {biodiesel.oilVolume}L</span>
            </div>
          </div>

          <div className="text-xs text-slate-500 mb-2">
            <b>{biodiesel.userName}</b> · NIS {biodiesel.userNis}
          </div>

          {/* Toggle detail */}
          <Button
            variant="ghost"
            className="text-xs w-full"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? (
              <>
                <ChevronUp size={14} /> Sembunyikan Detail
              </>
            ) : (
              <>
                <ChevronDown size={14} /> Lihat Detail Proses
              </>
            )}
          </Button>

          {/* Expanded Detail */}
          {expanded && biodiesel.partsDetail && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-4 pt-4 border-t border-slate-200 space-y-2"
            >
              <h4 className="text-xs font-bold text-slate-700 flex items-center gap-1 mb-2">
                <Gem size={12} className="text-purple-500" /> Rincian Scoring:
              </h4>
              {biodiesel.partsDetail.map((p, i) => (
                <div key={i} className="text-xs">
                  <div className="flex justify-between mb-0.5">
                    <span className="font-semibold text-slate-700">{p.label}</span>
                    <span className="font-bold text-green-700">{p.score}/{p.max}</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
                      style={{ width: `${(p.score / p.max) * 100}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">{p.note}</p>
                </div>
              ))}

              {biodiesel.reactionTemp && biodiesel.reactionTime && (
                <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-1.5 text-slate-600 text-xs">
                    <Thermometer size={12} className="text-red-500" />
                    <span>Suhu: {biodiesel.reactionTemp}°C</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600 text-xs">
                    <Clock size={12} className="text-blue-500" />
                    <span>Waktu: {biodiesel.reactionTime} menit</span>
                  </div>
                </div>
              )}

              {biodiesel.filterQuality && (
                <div className="flex items-center gap-1.5 text-slate-600 text-xs">
                  <Filter size={12} className="text-green-500" />
                  <span>Penyaringan: {biodiesel.filterQuality}</span>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

export default function Galeri() {
  const { biodieselHistory, goTo } = useApp();
  const sorted = [...biodieselHistory].reverse(); // terbaru di atas

  // Filter by tier
  const [filterTier, setFilterTier] = useState(null);
  const filtered = filterTier
    ? sorted.filter((b) => b.tierName === filterTier)
    : sorted;

  return (
    <Page
      title="Galeri Biodiesel"
      subtitle={`Koleksi semua biodiesel yang pernah kamu buat — total ${biodieselHistory.length} batch.`}
      icon={<FlaskConical size={22} />}
    >
      {biodieselHistory.length === 0 ? (
        <Card className="p-10 text-center">
          <div className="text-6xl mb-3">🧪</div>
          <h3 className="text-lg font-bold text-slate-700 mb-2">Galeri Masih Kosong</h3>
          <p className="text-sm text-slate-500 mb-4">
            Belum ada biodiesel yang dibuat. Mulai praktikum virtual untuk membuat biodiesel pertamamu!
          </p>
          <Button onClick={() => goTo('home')}>
            <Home size={16} /> Kembali ke Beranda
          </Button>
        </Card>
      ) : (
        <>
          {/* Filter */}
          <Card className="mb-5 p-4">
            <h3 className="text-sm font-bold text-slate-700 mb-2">Filter berdasarkan Rarity:</h3>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={filterTier === null ? 'primary' : 'ghost'}
                className="text-xs"
                onClick={() => setFilterTier(null)}
              >
                Semua ({biodieselHistory.length})
              </Button>
              {RARITY_TIERS.map((t) => {
                const count = biodieselHistory.filter((b) => b.tierName === t.name).length;
                if (count === 0) return null;
                return (
                  <Button
                    key={t.name}
                    variant={filterTier === t.name ? 'primary' : 'ghost'}
                    className="text-xs"
                    onClick={() => setFilterTier(t.name)}
                  >
                    {t.emoji} {t.name} ({count})
                  </Button>
                );
              })}
            </div>
          </Card>

          {/* Grid Galeri */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((b, i) => (
              <BiodieselCard key={b.id} biodiesel={b} index={i} />
            ))}
          </div>

          {filtered.length === 0 && filterTier && (
            <Card className="p-8 text-center">
              <p className="text-slate-500">Tidak ada biodiesel dengan rarity <b>{filterTier}</b>.</p>
            </Card>
          )}
        </>
      )}

      <div className="mt-6 text-center">
        <Button variant="secondary" onClick={() => goTo('home')}>
          <Home size={16} /> Kembali ke Beranda
        </Button>
      </div>
    </Page>
  );
}
