import React, { useCallback } from 'react';
import { ReactFlow, Background, Controls, MarkerType, useNodesState, useEdgesState } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Network } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Page, Button } from '../components/ui.jsx';

// Bentuk node: oval (start/finish), rect (proses), para (input/output), diamond (keputusan)
function ShapeNode({ data, selected }) {
  const { label, shape, highlight } = data;
  const base = 'flex items-center justify-center text-center font-bold text-[11px] leading-snug border-2 shadow-sm transition';
  const styles = {
    oval: `fc-oval bg-green-600 text-white border-green-700 px-6 py-2.5 ${selected ? 'ring-4 ring-green-300' : ''}`,
    finish: 'fc-oval bg-amber-500 text-amber-950 border-amber-600 px-6 py-2.5',
    rect: `bg-white text-green-900 border-green-500 px-4 py-2.5 rounded-lg ${highlight ? 'ring-4 ring-green-400' : ''} ${selected ? 'ring-4 ring-sky-300' : ''}`,
    rect2: `bg-sky-50 text-sky-900 border-sky-500 px-4 py-2.5 rounded-lg ${highlight ? 'ring-4 ring-sky-400' : ''}`,
    para: 'fc-para bg-amber-100 text-amber-950 border-amber-500 px-6 py-2.5 rounded',
    diamond: '',
  };
  if (shape === 'diamond') {
    return (
      <div className="fc-diamond-wrap">
        <div className="fc-diamond bg-amber-400 border-2 border-amber-600 shadow" />
        <div className="fc-diamond-label text-amber-950">{label}</div>
      </div>
    );
  }
  return (
    shape === 'para'
      ? <div className={styles.para}><div className="skew-fix">{label}</div></div>
      : <div className={`${base} ${styles[shape]}`}>{label}</div>
  );
}

const nodeTypes = { shape: ShapeNode };

export default function Flowchart() {
  const { route, oil, goTo, settings, done } = useApp();
  const two = route === '2-tahap';

  const buildGraph = useCallback(() => {
    const N = (id, x, y, label, shape, highlight) => ({
      id, type: 'shape', position: { x, y }, data: { label, shape, highlight },
      width: shape === 'diamond' ? 240 : undefined,
    });
    const nodes = [
      N('start', 240, -40, 'START', 'oval'),
      N('apd', 240, 40, 'Penggunaan APD', 'rect'),
      N('alat', 240, 120, 'Persiapan Alat & Bahan', 'rect'),
      N('input', 240, 200, 'Input Karakteristik Minyak Jelantah', 'para'),
      N('analis', 240, 280, 'Analisis Nilai FFA', 'rect'),
      N('dec', 150, 350, `Apakah FFA memenuhi batas proses basa langsung? (≤ ${settings.ffaThreshold}%)`, 'diamond'),
      N('tr1', -130, 470, 'Transesterifikasi 1 Tahap', 'rect2', route === '1-tahap'),
      N('est', 400, 470, 'Esterifikasi (Praperlakuan)', 'rect2', two),
      N('tr2', 400, 550, 'Transesterifikasi (Tahap Lanjutan)', 'rect2', two),
      N('saring', 240, 630, 'Penyaringan Minyak + Input Volume', 'para', done.penyaringan),
      N('meth', 240, 710, 'Methoxide (Metanol + KOH, divalidasi rumus)', 'rect', done.methoxide),
      N('reaksi', 240, 790, 'Reaksi Transesterifikasi', 'rect', done.reaksi),
      N('pisah', 240, 870, 'Pemisahan Gliserol & Biodiesel', 'rect', done.pemisahan),
      N('cuci', 240, 950, 'Pencucian Biodiesel', 'rect', done.pencucian),
      N('kering', 240, 1030, 'Pengeringan Biodiesel', 'rect', done.pengeringan),
      N('hasil', 240, 1110, 'Hasil Akhir Biodiesel + Rarity', 'rect', done.hasil),
      N('quiz', 240, 1190, 'Quiz Evaluasi', 'para'),
      N('finish', 240, 1270, 'FINISH', 'finish'),
    ];
    const edges = [
      e('start', 'apd'), e('apd', 'alat'), e('alat', 'input'), e('input', 'analis'), e('analis', 'dec'),
      e('dec', 'tr1', 'TIDAK'), e('dec', 'est', 'YA'),
      e('est', 'tr2'),
      e('tr1', 'saring'), e('tr2', 'saring'),
      e('saring', 'meth'),
      e('meth', 'reaksi'), e('reaksi', 'pisah'), e('pisah', 'cuci'), e('cuci', 'kering'),
      e('kering', 'hasil'), e('hasil', 'quiz'), e('quiz', 'finish'),
    ];
    return { nodes, edges };
  }, [route, settings, done, two]);

  function e(s, t, label) {
    return {
      id: `${s}-${t}`,
      source: s, target: t,
      animated: true,
      label: label || undefined,
      labelStyle: { fontSize: 10, fontWeight: 800, fill: '#0f766e' },
      labelBgStyle: { fill: '#fff' },
      labelBgPadding: [4, 2],
      style: { strokeWidth: 2, stroke: label === 'YA' ? '#0284c7' : '#16a34a' },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#16a34a' },
      ...(label ? { label } : {}),
    };
  }

  const { nodes: initNodes, edges: initEdges } = buildGraph();
  const [nodes, , onNodesChange] = useNodesState(initNodes);
  const [edges, , onEdgesChange] = useEdgesState(initEdges);

  return (
    <Page title="Diagram Algoritma Lengkap" subtitle={`Flowchart otomatis sesuai jalur hasil analisis: ${route ? (two ? 'jalur 2 TAHAP (esterifikasi + transesterifikasi)' : 'jalur 1 TAHAP') : 'jalur belum ditentukan (lakukan analisis minyak)'}. Simbol: oval start/finish, persegi proses, jajar genjang input/output, belah ketupat keputusan.`}
      icon={<Network size={22} />}>
      <div className="h-[560px] md:h-[640px] rounded-2xl border-2 border-green-200 bg-gradient-to-b from-green-50/50 to-sky-50/50 overflow-hidden">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          fitView
          fitViewOptions={{ padding: 0.15, maxZoom: 1 }}
          minZoom={0.3}
          nodesDraggable
        >
          <Background color="#a7d7c5" gap={22} />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>

      {oil.ffa !== '' && (
        <p className="text-center text-xs text-slate-500 mt-3">
          Input FFA kamu: <b className="text-green-700">{oil.ffa}%</b> • ambang SOP: <b>{settings.ffaThreshold}%</b> → keputusan: <b>{two ? 'YA → 2 tahap' : 'TIDAK → 1 tahap'}</b>
        </p>
      )}

      <div className="mt-6 flex justify-center gap-3 flex-wrap">
        <Button variant="secondary" onClick={() => goTo('hasil', { force: true })}>Kembali ke Hasil</Button>
        <Button onClick={() => goTo('quiz')}>Lanjut ke Quiz</Button>
        <Button variant="ghost" onClick={() => goTo('analisis', { force: true })}>Ubah Data Minyak</Button>
      </div>
    </Page>
  );
}
