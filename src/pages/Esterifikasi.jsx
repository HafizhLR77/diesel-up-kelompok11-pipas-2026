import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Repeat, Info, FlaskConical, CheckCircle2, ArrowDown } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, Page, InfoBox, StepFooter, Button, Modal } from '../components/ui.jsx';
import ReaksiBench from '../components/ReaksiBench.jsx';
import ReactionSettings from '../components/ReactionSettings.jsx';

// ============ TAHAP 1 (JALUR 2 TAHAP): ESTERIFIKASI ============
// FFA + metanol → ester + air (katalis asam). Hasil: FFA turun, terbentuk lapisan air
// yang NANTI dibuang di halaman Pemisahan 1.
export default function Esterifikasi() {
  const { route, goTo, completeStep, showToast, process, setProcessField, steps } = useApp();
  const stepNo = steps.findIndex((s) => s.path === 'esterifikasi') + 1 || 6;

  const [estRun, setEstRun] = useState(false);
  const [estProg, setEstProg] = useState(0);
  const [estDone, setEstDone] = useState(process.estDone === true);
  const [theory, setTheory] = useState(false);

  const heatingConfigured = !!(process.reactionTemp && process.reactionTime);

  useEffect(() => {
    if (!estRun) return;
    const t = setInterval(() => setEstProg((p) => {
      if (p >= 100) {
        clearInterval(t);
        setEstRun(false);
        setEstDone(true);
        setProcessField({ estDone: true });
        showToast('Esterifikasi selesai — FFA minyak sudah diturunkan, dan lapisan AIR terbentuk. Lanjut ke Pemisahan 1!', 'ok');
        return 100;
      }
      return p + 4;
    }), 130);
    return () => clearInterval(t);
  }, [estRun]);

  const finish = () => {
    if (!estDone) return;
    completeStep('esterifikasi');
    showToast('Esterifikasi tuntas. Lanjut ke Pemisahan 1 (buang lapisan air).', 'ok');
    setTimeout(() => goTo('pemisahan1'), 900);
  };

  return (
    <Page
      title={`Tahap ${stepNo} — Esterifikasi (Tahap 1 dari 2)`}
      subtitle="Jalur 2 TAHAP: asam lemak bebas (FFA) dikonversi jadi ester dengan katalis ASAM, menurunkan FFA sebelum reaksi basa. Reaksi ini menghasilkan AIR yang harus dipisahkan."
      icon={<Repeat size={22} />}
    >
      {/* Panel pengaturan suhu, waktu & pengadukan */}
      <ReactionSettings label="Esterifikasi" />

      <div className="flex justify-end mb-3">
        <Button variant="ghost" className="text-xs" onClick={() => setTheory(true)}><Info size={14} /> Teori Esterifikasi</Button>
      </div>

      <Card className="p-4 mb-4">
        <h3 className="font-extrabold text-sky-800 mb-2 flex items-center gap-2"><Repeat size={17} /> Reaksi Esterifikasi (katalis asam H₂SO₄)</h3>
        <ReaksiBench stage="est" temp="60–65" progress={estProg} running={estRun} done={estDone}
          label="Esterifikasi" color="#93c5fd"
          catalyst="Asam lemak bebas + metanol → ester (menurunkan FFA) + AIR — detail takaran sesuai SOP."
          onRun={() => {
            if (!heatingConfigured) {
              showToast('Atur suhu & waktu reaksi terlebih dahulu!', 'warning');
              return;
            }
            if (process.stirring === false) {
              showToast('Aktifkan pengadukan (magnetic stirrer) terlebih dahulu!', 'warning');
              return;
            }
            setEstRun(true);
          }} />
        {!heatingConfigured && <p className="text-xs font-bold text-red-600 mt-2 text-center">⚠️ Atur suhu & waktu reaksi terlebih dahulu sebelum menjalankan proses!</p>}
      </Card>

      {/* Info hasil esterifikasi */}
      {estDone && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
          <InfoBox type="ok" title="Esterifikasi selesai — apa yang terbentuk?">
            <ul className="list-disc pl-4 space-y-1">
              <li>FFA minyak sudah <b>diturunkan</b> (asam lemak bebas berubah menjadi ester)</li>
              <li>Katalis <b>basa</b> (KOH) di tahap berikutnya kini aman dari saponifikasi</li>
              <li>TAPI: reaksi ini menghasilkan <b>AIR</b> + sisa katalis asam yang kini mengendap di bawah campuran</li>
            </ul>
            <p className="mt-2 font-bold text-sky-800 flex items-center gap-1.5">
              <ArrowDown size={14} /> Langkah wajib berikutnya: buang lapisan air di halaman <b>Pemisahan 1</b> — tanpa itu, transesterifikasi akan gagal.
            </p>
          </InfoBox>
        </motion.div>
      )}

      <div className="grid sm:grid-cols-2 gap-3">
        <InfoBox type="info" title="Mengapa jalur 2 tahap perlu esterifikasi?">
          Minyak jelantah dengan FFA tinggi (&gt; ambang) akan "memakan" katalis basa dan membentuk sabun.
          Esterifikasi dengan katalis <b>asam</b> (H₂SO₄) mengubah FFA menjadi ester dulu, sehingga saat
          transesterifikasi katalis basa bekerja optimal.
        </InfoBox>
        <InfoBox type="warn" title="Perhatikan produk samping">
          Esterifikasi menghasilkan <b>air</b>. Air ini harus dipisahkan SEBELUM tahap basa karena:
          (1) air memicu pembentukan sabun dengan KOH; (2) sisa katalis asam akan menetralkan katalis basa.
          Karena itu urutannya: <b>Esterifikasi → Pemisahan 1 → Transesterifikasi</b>.
        </InfoBox>
      </div>

      <StepFooter
        onBack={() => goTo('methoxide')}
        onNext={finish}
        nextDisabled={!estDone}
        nextLabel={estDone ? 'Lanjut ke Pemisahan 1' : 'Selesaikan esterifikasi dulu'}
      />

      <Modal open={theory} onClose={() => setTheory(false)} title="Teori: Esterifikasi (Praperlakuan Asam)">
        <div className="space-y-3 text-sm text-slate-700">
          <p><b>Reaksi:</b> RCOOH (FFA) + CH₃OH ⇌ RCOOCH₃ (ester) + H₂O, katalis <b>asam</b> (H₂SO₄).</p>
          <p>Reaksi ini <b>kesetimbangan</b> — metanol berlebih mendorong produk ke arah ester. Air yang terbentuk
          harus dikeluarkan (dipisahkan) supaya kesetimbangan terus bergeser ke kanan.</p>
          <p><b>Alur jalur 2 tahap:</b> Esterifikasi → <b>Pemisahan 1</b> (buang air) → Transesterifikasi (katalis basa) →
          Pemisahan 2 (buang gliserol).</p>
          <InfoBox type="warn">Suhu, takaran, dan durasi pada simulasi bersifat edukatif — praktikum nyata wajib mengikuti SOP guru.</InfoBox>
        </div>
      </Modal>
    </Page>
  );
}
