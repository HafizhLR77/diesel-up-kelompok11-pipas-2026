import React, { useEffect, useState } from 'react';
import { FlaskConical, Info, CheckCircle2 } from 'lucide-react';
import { useApp } from '../state/AppContext.jsx';
import { Card, Page, InfoBox, StepFooter, Button, Modal } from '../components/ui.jsx';
import ReaksiBench from '../components/ReaksiBench.jsx';
import ReactionSettings from '../components/ReactionSettings.jsx';

// ============ TRANSESTERIFIKASI ============
// Jalur 1 tahap: satu-satunya reaksi (Tahap 5).
// Jalur 2 tahap: reaksi terakhir (Tahap 7) — hanya terbuka SETELAH Pemisahan 1
// (lapisan air hasil esterifikasi sudah dibuang).
export default function Reaksi() {
  const { route, goTo, completeStep, showToast, process, steps } = useApp();
  const two = route === '2-tahap';

  const [trRun, setTrRun] = useState(false);
  const [trProg, setTrProg] = useState(0);
  const [trDone, setTrDone] = useState(false);
  const [theory, setTheory] = useState(false);

  // Gate: jalur 2 tahap butuh esterifikasi tuntas + pemisahan air selesai
  const estReady = !two || (process.estDone === true && process.estSeparated === true);
  const heatingConfigured = !!(process.reactionTemp && process.reactionTime);
  const allDone = trDone;

  useEffect(() => {
    if (!trRun) return;
    const t = setInterval(() => setTrProg((p) => {
      if (p >= 100) {
        clearInterval(t);
        setTrRun(false);
        setTrDone(true);
        showToast('Transesterifikasi selesai — biodiesel mentah + gliserol terbentuk!', 'ok');
        return 100;
      }
      return p + 4;
    }), 130);
    return () => clearInterval(t);
  }, [trRun]);

  const finish = () => {
    completeStep('reaksi');
    showToast('Reaksi tuntas. Lanjut ke pemisahan gliserol.', 'ok');
    setTimeout(() => goTo('pemisahan'), 900);
  };

  // Nomor tahap sesuai jalur (mengikuti urutan langkah dinamis)
  const stepNo = steps.findIndex((s) => s.path === 'reaksi') + 1 || 6;

  return (
    <Page
      title={two ? `Tahap ${stepNo} — Transesterifikasi (Tahap 2 dari 2)` : `Tahap ${stepNo} — Transesterifikasi`}
      subtitle={two
        ? 'Jalur 2 TAHAP: setelah esterifikasi dan pemisahan air, minyak ber-FFA rendah dikonversi dengan katalis BASA menjadi biodiesel + gliserol.'
        : 'Jalur 1 TAHAP: minyak langsung dikonversi trigliserida → metil ester (biodiesel) + gliserol dengan katalis basa.'}
      icon={<FlaskConical size={22} />}
    >
      {/* Panel pengaturan suhu, waktu & pengadukan */}
      <ReactionSettings label="Transesterifikasi" />

      <div className="flex justify-end mb-3">
        <Button variant="ghost" className="text-xs" onClick={() => setTheory(true)}><Info size={14} /> Teori Reaksi</Button>
      </div>

      {/* Peringatan jalur 2 tahap: pemisahan 1 belum dilakukan */}
      {two && !estReady && (
        <div className="mb-4">
          <InfoBox type="danger" title="⚠️ Transesterifikasi terkunci">
            Jalur 2 tahap mengharuskan <b>Esterifikasi</b> (tahap 1) dan <b>Pemisahan 1</b> (buang lapisan air)
            selesai lebih dulu. Air sisa esterifikasi akan merusak katalis basa (sabun) dan reaksi gagal.
            <div className="mt-2 flex flex-wrap gap-2">
              {process.estDone !== true && (
                <Button variant="secondary" className="text-xs" onClick={() => goTo('esterifikasi')}>
                  ← Kembali ke Esterifikasi
                </Button>
              )}
              {process.estDone === true && process.estSeparated !== true && (
                <Button variant="secondary" className="text-xs" onClick={() => goTo('pemisahan1')}>
                  ← Kembali ke Pemisahan 1
                </Button>
              )}
            </div>
          </InfoBox>
        </div>
      )}
      {two && estReady && (
        <div className="mb-4 rounded-xl bg-sky-50 border-2 border-sky-200 p-3 text-sm font-bold text-sky-800 flex items-center gap-2">
          <CheckCircle2 size={16} /> Esterifikasi & Pemisahan 1 selesai — minyak ber-FFA rendah, siap untuk katalis basa.
        </div>
      )}

      <Card className="p-4">
        <h3 className="font-extrabold text-green-800 mb-2 flex items-center gap-2">
          <FlaskConical size={17} /> Transesterifikasi (katalis basa)
        </h3>
        <ReaksiBench stage="tr" temp="60–65" progress={trProg} running={trRun} done={trDone}
          label="Transesterifikasi" color="#fde047"
          catalyst="Minyak + methoxide → biodiesel (metil ester) + gliserol — parameter sesuai SOP."
          onRun={() => {
            if (!heatingConfigured) {
              showToast('Atur suhu & waktu reaksi terlebih dahulu!', 'warning');
              return;
            }
            if (process.stirring === false) {
              showToast('Aktifkan pengadukan (magnetic stirrer) terlebih dahulu!', 'warning');
              return;
            }
            if (!estReady) {
              showToast('Selesaikan Esterifikasi & Pemisahan 1 dulu!', 'warning');
              return;
            }
            setTrRun(true);
          }} />
        {!heatingConfigured && <p className="text-xs font-bold text-red-600 mt-2 text-center">⚠️ Atur suhu & waktu reaksi terlebih dahulu sebelum menjalankan proses!</p>}
        {!estReady && <p className="text-xs font-bold text-red-600 mt-2 text-center">⚠️ Selesaikan Esterifikasi & Pemisahan 1 (buang air) terlebih dahulu!</p>}
      </Card>

      <div className="mt-5 grid sm:grid-cols-2 gap-3">
        <InfoBox type="info" title="Pengertian transesterifikasi">
          Reaksi trigliserida (minyak) dengan metanol berkatalis basa (KOH) yang menghasilkan <b>metil ester (biodiesel)</b>
          dan <b>gliserol</b>. Alat: labu leher tiga (reaksi), magnetic stirrer (pengadukan), termometer (suhu), kondensor
          (menahan uap metanol), water bath/pemanas (sumber panas).
        </InfoBox>
        <div className="space-y-3">
          <InfoBox type="info" title="Fungsi tiap komponen">
            <ul className="list-disc pl-4 space-y-0.5">
              <li><b>Metanol:</b> pemasok gugus metil.</li>
              <li><b>KOH:</b> katalis — mempercepat pemecahan trigliserida.</li>
              <li><b>Pengadukan:</b> minyak dan metanol tidak menyatu; pengadukan memperluas kontak reaksi.</li>
              <li><b>Suhu:</b> menjaga reaksi optimal tanpa kehilangan metanol (menguap).</li>
              <li><b>Hasil:</b> biodiesel + gliserol (kemudian dipisahkan).</li>
            </ul>
          </InfoBox>
        </div>
      </div>

      <StepFooter
        onBack={() => goTo(two ? 'pemisahan1' : 'methoxide')}
        onNext={finish}
        nextDisabled={!allDone}
        nextLabel={allDone ? 'Lanjut ke Pemisahan (Gliserol)' : 'Selesaikan reaksi'}
      />

      <Modal open={theory} onClose={() => setTheory(false)} title="Teori: Esterifikasi vs Transesterifikasi">
        <div className="space-y-3 text-sm text-slate-700">
          <p><b>Esterifikasi</b> (jalur 2 tahap): FFA + metanol → ester + air, dengan katalis <b>asam</b>. Tujuannya menurunkan FFA
          supaya katalis basa tidak “dimakan” asam dan membentuk sabun.</p>
          <p><b>Pemisahan 1</b> (jalur 2 tahap): air + sisa katalis asam hasil esterifikasi diendapkan lalu dibuang lewat
          keran bawah corong pisah. Tanpa langkah ini, air memicu saponifikasi dan katalis asam menetralkan basa — reaksi tahap
          berikutnya gagal.</p>
          <p><b>Transesterifikasi</b> (kedua jalur): trigliserida + 3 metanol → 3 metil ester + gliserol, dengan katalis <b>basa</b> (KOH).
          Biodiesel yang terbentuk bercampur gliserol, dipisahkan lewat corong pisah (Pemisahan 2).</p>
          <InfoBox type="warn">Suhu, takaran, dan durasi pada simulasi bersifat edukatif — praktikum nyata wajib mengikuti SOP guru.</InfoBox>
        </div>
      </Modal>
    </Page>
  );
}
