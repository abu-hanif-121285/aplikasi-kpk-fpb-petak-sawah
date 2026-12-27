import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownUp, CalendarClock, Check, Divide, Lightbulb, Repeat, Scissors, X } from "lucide-react";
import { JudulKartu, Kartu, Tombol } from "./ui";

// =============================================
// Perbedaan KPK dan FPB + kuis kilat
// =============================================

const KUIS_KILAT: { soal: string; jawaban: "kpk" | "fpb"; alasan: string }[] = [
  {
    soal: "Dua bus berangkat bersama. Kapan mereka berangkat bersama lagi?",
    jawaban: "kpk",
    alasan: "Kejadian berulang → gunakan KPK!",
  },
  {
    soal: "Membagi 24 apel dan 36 jeruk ke kantong sama banyak tanpa sisa.",
    jawaban: "fpb",
    alasan: "Pembagian sama banyak tanpa sisa → gunakan FPB!",
  },
  {
    soal: "Memotong dua tali menjadi potongan sama panjang, cari yang terpanjang.",
    jawaban: "fpb",
    alasan: "Ukuran potongan terbesar → gunakan FPB!",
  },
  {
    soal: "Lampu A berkedip tiap 4 detik, lampu B tiap 6 detik. Kapan berkedip bersama?",
    jawaban: "kpk",
    alasan: "Mencari kapan bertemu lagi → gunakan KPK!",
  },
];

export default function Perbedaan() {
  const [indeks, setIndeks] = useState(0);
  const [pilih, setPilih] = useState<"kpk" | "fpb" | null>(null);
  const [skor, setSkor] = useState(0);
  const [selesai, setSelesai] = useState(false);

  const kuis = KUIS_KILAT[indeks];

  const jawab = (j: "kpk" | "fpb") => {
    if (pilih) return;
    setPilih(j);
    if (j === kuis.jawaban) setSkor((s) => s + 1);
  };

  const lanjut = () => {
    if (indeks + 1 >= KUIS_KILAT.length) {
      setSelesai(true);
    } else {
      setIndeks((i) => i + 1);
      setPilih(null);
    }
  };

  const ulangi = () => {
    setIndeks(0);
    setPilih(null);
    setSkor(0);
    setSelesai(false);
  };

  return (
    <div className="space-y-5">
      {/* ---------- Tabel perbandingan ---------- */}
      <Kartu>
        <JudulKartu icon={<ArrowDownUp className="h-6 w-6" />}>Tabel Perbandingan KPK dan FPB</JudulKartu>
        <div className="overflow-x-auto p-5 sm:p-6">
          <table className="w-full min-w-[560px] border-separate border-spacing-0 overflow-hidden rounded-2xl text-left">
            <thead>
              <tr>
                <th className="border-[3px] border-white bg-navy-800 px-4 py-3 font-display text-sm font-extrabold text-white">Aspek</th>
                <th className="border-[3px] border-white bg-sky-brand-600 px-4 py-3 font-display text-sm font-extrabold text-white">
                  <span className="flex items-center gap-2"><Repeat className="h-5 w-5" /> KPK</span>
                </th>
                <th className="border-[3px] border-white bg-emerald-600 px-4 py-3 font-display text-sm font-extrabold text-white">
                  <span className="flex items-center gap-2"><Divide className="h-5 w-5" /> FPB</span>
                </th>
              </tr>
            </thead>
            <tbody className="text-[14px] font-semibold text-navy-800">
              {[
                ["Kepanjangan", "Kelipatan Persekutuan Terkecil", "Faktor Persekutuan Terbesar"],
                ["Artinya", "Kelipatan terkecil yang sama dari dua bilangan atau lebih", "Faktor terbesar yang sama dari dua bilangan atau lebih"],
                ["Cara berpikir", "Melompat maju: bilangan diperbesar (dikalikan)", "Membagi rata: bilangan diperkecil (dibagi)"],
                ["Hasilnya", "Sama atau lebih besar dari bilangan aslinya", "Sama atau lebih kecil dari bilangan aslinya"],
                ["Contoh", "KPK dari 6 dan 8 adalah 24", "FPB dari 12 dan 18 adalah 6"],
                ["Biasa dipakai untuk", "Soal jadwal atau kejadian berulang (bus, lampu, les)", "Soal pembagian atau pengelompokan (kantong, potongan)"],
              ].map((baris, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-sky-brand-50" : "bg-white"}>
                  <td className="border-b-[3px] border-sky-brand-100 px-4 py-3 font-display font-extrabold text-navy-700">{baris[0]}</td>
                  <td className="border-b-[3px] border-sky-brand-100 px-4 py-3">{baris[1]}</td>
                  <td className="border-b-[3px] border-sky-brand-100 px-4 py-3">{baris[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Kartu>

      {/* ---------- Tips mudah ---------- */}
      <div className="grid gap-4 md:grid-cols-2">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="rounded-[26px] border-4 border-white bg-gradient-to-br from-sky-brand-500 to-sky-brand-700 p-6 text-white shadow-[0_12px_26px_rgba(20,55,122,0.3)]"
        >
          <CalendarClock className="mb-3 h-10 w-10 text-sun-300" />
          <p className="font-display text-xl font-extrabold">Tips KPK</p>
          <p className="mt-2 text-[15px] font-bold leading-relaxed text-sky-brand-50">
            Jika soal membahas <u>kejadian berulang</u> atau menanyakan <u>"kapan terjadi bersama lagi"</u>,
            biasanya gunakan <span className="rounded-lg bg-sun-400 px-2 py-0.5 text-navy-900">KPK</span>
          </p>
          <p className="mt-2 text-sm font-semibold text-sky-brand-100">
            Kata kunci: setiap ... menit/detik/hari, berangkat bersama, berkedip bersama, bertemu lagi.
          </p>
        </motion.div>

        <motion.div
          initial={{ x: 20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="rounded-[26px] border-4 border-white bg-gradient-to-br from-emerald-500 to-emerald-700 p-6 text-white shadow-[0_12px_26px_rgba(21,128,61,0.3)]"
        >
          <Scissors className="mb-3 h-10 w-10 text-sun-300" />
          <p className="font-display text-xl font-extrabold">Tips FPB</p>
          <p className="mt-2 text-[15px] font-bold leading-relaxed text-emerald-50">
            Jika soal membahas <u>pembagian sama banyak tanpa sisa</u> atau <u>ukuran potongan terbesar</u>,
            biasanya gunakan <span className="rounded-lg bg-sun-400 px-2 py-0.5 text-navy-900">FPB</span>
          </p>
          <p className="mt-2 text-sm font-semibold text-emerald-100">
            Kata kunci: dibagi sama banyak, kantong/toples terbanyak, potongan terbesar, tanpa sisa.
          </p>
        </motion.div>
      </div>

      {/* ---------- Kuis kilat ---------- */}
      <Kartu>
        <JudulKartu icon={<Lightbulb className="h-6 w-6 text-amber-500" />}>Kuis Kilat: KPK atau FPB?</JudulKartu>
        <div className="p-5 sm:p-6">
          {!selesai ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-extrabold text-navy-700">
                  Situasi {indeks + 1} dari {KUIS_KILAT.length}
                </span>
                <span className="font-display text-sm font-extrabold text-sky-brand-600">Skor: {skor}</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={indeks}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  className="rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 p-5"
                >
                  <p className="font-display text-lg font-extrabold leading-snug text-navy-800">{kuis.soal}</p>
                </motion.div>
              </AnimatePresence>

              <div className="grid grid-cols-2 gap-3">
                {(["kpk", "fpb"] as const).map((j) => {
                  const benar = pilih !== null && j === kuis.jawaban;
                  const salah = pilih === j && j !== kuis.jawaban;
                  return (
                    <button
                      key={j}
                      onClick={() => jawab(j)}
                      disabled={pilih !== null}
                      className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-4 px-4 py-4 font-display text-xl font-extrabold uppercase transition-all disabled:cursor-default ${
                        benar
                          ? "border-emerald-500 bg-emerald-400 text-white"
                          : salah
                          ? "border-rose-500 bg-rose-400 text-white"
                          : pilih !== null
                          ? "border-slate-200 bg-slate-100 text-slate-400"
                          : j === "kpk"
                          ? "border-sky-brand-300 bg-sky-brand-100 text-sky-brand-700 hover:-translate-y-1 hover:border-sky-brand-500"
                          : "border-emerald-300 bg-emerald-100 text-emerald-700 hover:-translate-y-1 hover:border-emerald-500"
                      }`}
                    >
                      {benar && <Check className="h-6 w-6" />}
                      {salah && <X className="h-6 w-6" />}
                      {j}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {pilih !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[3px] p-4 ${
                      pilih === kuis.jawaban ? "border-emerald-300 bg-emerald-50" : "border-rose-300 bg-rose-50"
                    }`}
                  >
                    <p className={`font-display text-sm font-extrabold ${pilih === kuis.jawaban ? "text-emerald-700" : "text-rose-600"}`}>
                      {pilih === kuis.jawaban ? "Benar! " : "Belum tepat. "}
                      {kuis.alasan}
                    </p>
                    <Tombol warna="biru" className="!px-4 !py-2 !text-sm" onClick={lanjut}>
                      {indeks + 1 >= KUIS_KILAT.length ? "Lihat Hasil" : "Situasi Berikutnya"}
                    </Tombol>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="space-y-4 text-center">
              <p className="font-display text-3xl font-extrabold text-navy-800">
                Skor kamu: <span className="text-sky-brand-600">{skor}</span> / {KUIS_KILAT.length}
              </p>
              <p className="mx-auto max-w-md text-sm font-bold text-navy-700">
                {skor === KUIS_KILAT.length
                  ? "Sempurna! Kamu sudah jago membedakan soal KPK dan FPB. Saatnya tantang dirimu di menu Latihan dan Kuis!"
                  : "Bagus! Ingat tipsnya: kejadian berulang = KPK, membagi rata = FPB. Coba lagi sampai sempurna!"}
              </p>
              <Tombol warna="kuning" onClick={ulangi}>Main Lagi</Tombol>
            </motion.div>
          )}
        </div>
      </Kartu>
    </div>
  );
}
