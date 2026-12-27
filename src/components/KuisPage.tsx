import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Flag,
  Lightbulb,
  PartyPopper,
  RotateCcw,
  Send,
  Trophy,
  XCircle,
} from "lucide-react";
import { BarProgres, DaftarLangkah, Halaman, JudulKartu, Kartu, Tag, Tombol } from "./ui";
import { predikatNilai, soalKuis } from "../data/questions";
import { useProgres } from "../store/progress";
import type { HalamanId } from "../types";
import { cn } from "../utils/cn";

type Fase = "mulai" | "main" | "hasil";

export default function KuisPage({ pindah }: { pindah: (h: HalamanId) => void }) {
  const [fase, setFase] = useState<Fase>("mulai");
  const [indeks, setIndeks] = useState(0);
  const [jawaban, setJawaban] = useState<(string | null)[]>(Array(soalKuis.length).fill(null));
  const [konfirmasi, setKonfirmasi] = useState(false);
  const { catatKuis } = useProgres();

  const soal = soalKuis[indeks];
  const terjawab = jawaban.filter((j) => j !== null).length;

  const mulai = () => {
    setJawaban(Array(soalKuis.length).fill(null));
    setIndeks(0);
    setFase("main");
  };

  const pilihJawaban = (opsi: string) => {
    setJawaban((j) => {
      const baru = [...j];
      baru[indeks] = opsi;
      return baru;
    });
  };

  const { benar, salah } = useMemo(() => {
    let b = 0;
    soalKuis.forEach((s, i) => {
      if (jawaban[i] === s.jawaban) b++;
    });
    return { benar: b, salah: soalKuis.length - b };
  }, [jawaban]);

  const nilai = Math.round((benar / soalKuis.length) * 100);
  const predikat = predikatNilai(nilai);

  const selesaikan = () => {
    setKonfirmasi(false);
    setFase("hasil");
    catatKuis(nilai, benar);
    if (nilai === 100) {
      // Perayaan confetti untuk nilai sempurna!
      const durasi = 2600;
      const akhir = Date.now() + durasi;
      const warna = ["#ffc727", "#1e6fe8", "#22c55e", "#ec4899", "#ffffff"];
      (function bingkai() {
        confetti({ particleCount: 6, angle: 60, spread: 60, origin: { x: 0, y: 0.7 }, colors: warna });
        confetti({ particleCount: 6, angle: 120, spread: 60, origin: { x: 1, y: 0.7 }, colors: warna });
        if (Date.now() < akhir) requestAnimationFrame(bingkai);
      })();
      setTimeout(() => confetti({ particleCount: 180, spread: 120, origin: { y: 0.4 }, colors: warna }), 400);
    }
  };

  // Rekomendasi materi berdasarkan kesalahan
  const rekomendasi = useMemo(() => {
    const salahKPK = soalKuis.some((s, i) => s.kategori === "kpk" && jawaban[i] !== s.jawaban);
    const salahFPB = soalKuis.some((s, i) => s.kategori === "fpb" && jawaban[i] !== s.jawaban);
    const salahCerita = soalKuis.some((s, i) => s.kategori === "cerita" && jawaban[i] !== s.jawaban);
    const daftar: string[] = [];
    if (salahKPK) daftar.push("Materi KPK — pelajari lagi daftar kelipatan dan faktorisasi prima");
    if (salahFPB) daftar.push("Materi FPB — pelajari lagi daftar faktor dan pohon faktor");
    if (salahCerita) daftar.push("Matematika di Sekitar Kita — latih mengenali soal KPK vs FPB");
    return daftar;
  }, [jawaban]);

  return (
    <Halaman className="space-y-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="title-outline font-display text-4xl font-extrabold sm:text-5xl">Kuis Evaluasi</h1>
        <p className="max-w-xl text-[15px] font-bold text-navy-700">
          Uji semua yang sudah kamu pelajari. Nilai = (jawaban benar : 15) × 100!
        </p>
      </div>

      <AnimatePresence mode="wait">
        {/* ============ LAYAR MULAI ============ */}
        {fase === "mulai" && (
          <motion.div key="mulai" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto max-w-2xl">
            <Kartu className="overflow-hidden">
              <div className="bg-gradient-to-r from-violet-500 to-purple-600 p-6 text-center">
                <Trophy className="mx-auto h-14 w-14 text-sun-300" />
                <h2 className="mt-2 font-display text-3xl font-extrabold text-white">Siap Berpetualang?</h2>
                <p className="font-bold text-violet-100">Baca dulu aturan mainnya ya!</p>
              </div>
              <div className="space-y-4 p-6">
                <ul className="space-y-3">
                  {[
                    "Ada 15 soal: 5 soal KPK, 5 soal FPB, dan 5 soal cerita.",
                    "Semua soal pilihan ganda — pilih jawaban yang paling tepat.",
                    "Kamu bisa berpindah soal dan mengubah jawaban sebelum dikumpulkan.",
                    "Klik 'Selesaikan Kuis' jika sudah yakin, lalu lihat nilai dan pembahasanmu.",
                    "Nilai 90 ke atas membuka badge Master Matematika!",
                  ].map((t, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-600 font-display text-sm font-extrabold text-white">{i + 1}</span>
                      <p className="text-[15px] font-bold text-navy-800">{t}</p>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-center pt-2">
                  <Tombol warna="ungu" className="!px-8 !py-4 !text-lg" onClick={mulai}>
                    <PartyPopper className="h-6 w-6" />
                    Mulai Kuis Sekarang
                  </Tombol>
                </div>
              </div>
            </Kartu>
          </motion.div>
        )}

        {/* ============ MAIN KUIS ============ */}
        {fase === "main" && (
          <motion.div key={`main-${indeks}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto max-w-3xl space-y-4">
            <Kartu>
              <JudulKartu icon={<ClipboardCheck className="h-6 w-6" />}>
                <span className="flex w-full flex-wrap items-center justify-between gap-2">
                  <span>Soal {indeks + 1} dari {soalKuis.length}</span>
                  <span className="flex items-center gap-2">
                    <Tag warna={soal.kategori === "kpk" ? "biru" : soal.kategori === "fpb" ? "hijau" : "oranye"}>
                      {soal.kategori === "cerita" ? "Soal Cerita" : `Tentang ${soal.kategori.toUpperCase()}`}
                    </Tag>
                    <Tag warna="kuning">{terjawab}/{soalKuis.length} terjawab</Tag>
                  </span>
                </span>
              </JudulKartu>

              <div className="space-y-5 p-5 sm:p-6">
                <BarProgres persen={(terjawab / soalKuis.length) * 100} warna="biru" />

                {/* Navigator nomor soal */}
                <div className="flex flex-wrap gap-1.5">
                  {soalKuis.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIndeks(i)}
                      className={cn(
                        "h-9 w-9 cursor-pointer rounded-xl border-[3px] font-display text-sm font-extrabold transition-all",
                        i === indeks
                          ? "border-sky-brand-600 bg-sky-brand-600 text-white"
                          : jawaban[i] !== null
                          ? "border-emerald-400 bg-emerald-100 text-emerald-700"
                          : "border-sky-brand-100 bg-white text-navy-700 hover:border-sky-brand-300"
                      )}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                <p className="rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 p-5 font-display text-lg font-extrabold leading-relaxed text-navy-800 sm:text-xl">
                  {soal.pertanyaan}
                </p>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {soal.pilihan!.map((opsi, i) => (
                    <button
                      key={opsi}
                      onClick={() => pilihJawaban(opsi)}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-2xl border-4 px-4 py-3.5 text-left font-display text-lg font-extrabold transition-all",
                        jawaban[indeks] === opsi
                          ? "border-violet-500 bg-violet-100 text-violet-700"
                          : "border-sky-brand-100 bg-white text-navy-800 hover:-translate-y-0.5 hover:border-violet-300"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[3px] font-display text-base font-extrabold",
                          jawaban[indeks] === opsi
                            ? "border-violet-500 bg-violet-600 text-white"
                            : "border-sky-brand-200 bg-sky-brand-50 text-navy-700"
                        )}
                      >
                        {String.fromCharCode(65 + i)}
                      </span>
                      {opsi}
                    </button>
                  ))}
                </div>

                {/* Navigasi */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Tombol warna="putih" onClick={() => setIndeks((i) => Math.max(0, i - 1))} disabled={indeks === 0}>
                    <ChevronLeft className="h-5 w-5" />
                    Sebelumnya
                  </Tombol>
                  {indeks + 1 < soalKuis.length ? (
                    <Tombol warna="biru" onClick={() => setIndeks((i) => i + 1)}>
                      Berikutnya
                      <ChevronRight className="h-5 w-5" />
                    </Tombol>
                  ) : (
                    <Tombol warna="hijau" onClick={() => setKonfirmasi(true)}>
                      <Send className="h-5 w-5" />
                      Selesaikan Kuis
                    </Tombol>
                  )}
                </div>

                {terjawab === soalKuis.length && indeks + 1 < soalKuis.length && (
                  <div className="flex justify-end">
                    <Tombol warna="hijau" onClick={() => setKonfirmasi(true)}>
                      <Flag className="h-5 w-5" />
                      Semua Terjawab — Selesaikan Kuis
                    </Tombol>
                  </div>
                )}
              </div>
            </Kartu>
          </motion.div>
        )}

        {/* ============ HASIL ============ */}
        {fase === "hasil" && (
          <motion.div key="hasil" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl space-y-5">
            {/* Skor */}
            <Kartu className="overflow-hidden">
              <div className="bg-gradient-to-r from-sky-brand-500 to-sky-brand-700 p-6 text-center sm:p-8">
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 14 }}
                  className="mx-auto flex h-32 w-32 items-center justify-center rounded-full border-8 border-white/50 bg-sun-400 shadow-[0_10px_0_rgba(0,0,0,0.15)]"
                >
                  <span className="font-display text-5xl font-extrabold text-navy-900">{nilai}</span>
                </motion.div>
                <h2 className={cn("mt-4 font-display text-3xl font-extrabold text-white")}>{predikat.teks}</h2>
                <p className="mx-auto mt-1 max-w-md font-bold text-sky-brand-100">{predikat.pesan}</p>
                <div className="mt-4 flex flex-wrap justify-center gap-3">
                  <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/90 px-4 py-1.5 font-display text-sm font-extrabold text-white">
                    <CheckCircle2 className="h-4 w-4" /> Benar: {benar}
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-rose-400/90 px-4 py-1.5 font-display text-sm font-extrabold text-white">
                    <XCircle className="h-4 w-4" /> Salah: {salah}
                  </span>
                  {nilai === 100 && (
                    <span className="flex items-center gap-1.5 rounded-full bg-sun-400 px-4 py-1.5 font-display text-sm font-extrabold text-navy-900">
                      <PartyPopper className="h-4 w-4" /> Nilai Sempurna!
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                {/* Badge */}
                <div className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border-[3px] border-amber-300 bg-amber-50 p-4">
                  <Award className="h-8 w-8 text-amber-500" />
                  <p className="text-center font-display text-sm font-extrabold text-amber-700 sm:text-base">
                    {nilai >= 90
                      ? 'Kamu membuka badge "Master Matematika"! Lihat di halaman Progres.'
                      : nilai >= 70
                      ? "Sedikit lagi menuju badge Master Matematika (nilai 90+). Ayo coba lagi!"
                      : "Kumpulkan badge dengan berlatih materi dan mengulang kuis!"}
                  </p>
                </div>

                {/* Rekomendasi */}
                {rekomendasi.length > 0 ? (
                  <div className="rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 p-4">
                    <p className="mb-2 flex items-center gap-2 font-display text-base font-extrabold text-navy-800">
                      <BookOpen className="h-5 w-5 text-sky-brand-600" />
                      Rekomendasi belajar untukmu:
                    </p>
                    <ul className="list-disc space-y-1 pl-6 text-sm font-bold text-navy-700">
                      {rekomendasi.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="rounded-2xl border-[3px] border-emerald-300 bg-emerald-50 p-4 text-center font-display text-base font-extrabold text-emerald-700">
                    Semua materi sudah kamu kuasai. Luar biasa!
                  </p>
                )}

                <div className="flex flex-wrap justify-center gap-3">
                  <Tombol warna="kuning" onClick={mulai}>
                    <RotateCcw className="h-5 w-5" />
                    Ulangi Kuis
                  </Tombol>
                  <Tombol warna="biru" onClick={() => pindah("materi")}>
                    <ArrowLeft className="h-5 w-5" />
                    Pelajari Materi
                  </Tombol>
                  <Tombol warna="putih" onClick={() => pindah("progres")}>
                    Lihat Progres
                    <ArrowRight className="h-5 w-5" />
                  </Tombol>
                </div>
              </div>
            </Kartu>

            {/* Pembahasan lengkap */}
            <Kartu>
              <JudulKartu icon={<Lightbulb className="h-6 w-6 text-amber-500" />}>Pembahasan Semua Soal</JudulKartu>
              <div className="space-y-4 p-5 sm:p-6">
                {soalKuis.map((s, i) => {
                  const jawab = jawaban[i];
                  const benarIni = jawab === s.jawaban;
                  return (
                    <motion.div
                      key={s.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className={cn(
                        "rounded-2xl border-[3px] p-4",
                        benarIni ? "border-emerald-300 bg-emerald-50" : "border-rose-300 bg-rose-50"
                      )}
                    >
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-full font-display text-sm font-extrabold text-white",
                            benarIni ? "bg-emerald-500" : "bg-rose-500"
                          )}
                        >
                          {i + 1}
                        </span>
                        <Tag warna={s.kategori === "kpk" ? "biru" : s.kategori === "fpb" ? "hijau" : "oranye"}>
                          {s.kategori.toUpperCase()}
                        </Tag>
                        {benarIni ? (
                          <span className="flex items-center gap-1 font-display text-sm font-extrabold text-emerald-600">
                            <CheckCircle2 className="h-4 w-4" /> Benar
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 font-display text-sm font-extrabold text-rose-600">
                            <XCircle className="h-4 w-4" /> Salah
                          </span>
                        )}
                      </div>
                      <p className="font-display text-base font-extrabold leading-snug text-navy-800">{s.pertanyaan}</p>
                      <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm font-bold">
                        <p className={benarIni ? "text-emerald-700" : "text-rose-600"}>
                          Jawabanmu: {jawab ?? "(tidak dijawab)"}
                        </p>
                        {!benarIni && <p className="text-emerald-700">Jawaban benar: {s.jawaban}</p>}
                      </div>
                      <div className="mt-3 border-t-2 border-dashed border-navy-900/10 pt-3">
                        <DaftarLangkah langkah={s.langkah} warna={benarIni ? "hijau" : "oranye"} />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </Kartu>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============ MODAL KONFIRMASI ============ */}
      <AnimatePresence>
        {konfirmasi && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-900/60 p-4 backdrop-blur-sm"
            onClick={() => setKonfirmasi(false)}
          >
            <motion.div
              initial={{ scale: 0.85, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-[28px] border-4 border-white bg-white p-6 text-center shadow-2xl"
            >
              <Flag className="mx-auto h-12 w-12 text-sky-brand-600" />
              <h3 className="mt-2 font-display text-2xl font-extrabold text-navy-800">Kumpulkan Kuis?</h3>
              <p className="mt-2 text-sm font-bold text-navy-700">
                Kamu sudah menjawab <b>{terjawab}</b> dari <b>{soalKuis.length}</b> soal.
                {terjawab < soalKuis.length && (
                  <span className="mt-1 block text-rose-500">
                    Masih ada {soalKuis.length - terjawab} soal yang belum dijawab — soal kosong akan dihitung salah!
                  </span>
                )}
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <Tombol warna="putih" onClick={() => setKonfirmasi(false)}>
                  Periksa Lagi
                </Tombol>
                <Tombol warna="hijau" onClick={selesaikan}>
                  <Send className="h-5 w-5" />
                  Ya, Kumpulkan!
                </Tombol>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Halaman>
  );
}
