import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  Divide,
  Lightbulb,
  RotateCcw,
  Star,
  ThumbsDown,
  ThumbsUp,
  XCircle,
} from "lucide-react";
import { BarProgres, DaftarLangkah, Halaman, JudulKartu, Kartu, Tag, Tombol } from "./ui";
import {
  latihanCerita,
  latihanFPB,
  latihanKPK,
  predikatNilai,
  type KategoriSoal,
  type Soal,
} from "../data/questions";
import { useProgres } from "../store/progress";
import { cn } from "../utils/cn";

const KATEGORI: { id: KategoriSoal; label: string; sub: string; ikon: typeof Divide; soal: Soal[]; warna: string; bayangan: string }[] = [
  {
    id: "kpk",
    label: "Latihan KPK",
    sub: "10 soal tentang kelipatan persekutuan",
    ikon: ClipboardList,
    soal: latihanKPK,
    warna: "from-sky-brand-500 to-sky-brand-700",
    bayangan: "shadow-[0_8px_0_#1448a8]",
  },
  {
    id: "fpb",
    label: "Latihan FPB",
    sub: "10 soal tentang faktor persekutuan",
    ikon: Divide,
    soal: latihanFPB,
    warna: "from-emerald-400 to-emerald-600",
    bayangan: "shadow-[0_8px_0_#15803d]",
  },
  {
    id: "cerita",
    label: "Soal Cerita",
    sub: "5 soal kehidupan sehari-hari",
    ikon: BookOpenCheck,
    soal: latihanCerita,
    warna: "from-orange-400 to-orange-600",
    bayangan: "shadow-[0_8px_0_#c2410c]",
  },
];

type Fase = "pilih" | "main" | "selesai";

export default function LatihanPage() {
  const [fase, setFase] = useState<Fase>("pilih");
  const [kategori, setKategori] = useState<(typeof KATEGORI)[number] | null>(null);
  const [indeks, setIndeks] = useState(0);
  const [pilihan, setPilihan] = useState<string | null>(null);
  const [isian, setIsian] = useState("");
  const [sudahJawab, setSudahJawab] = useState(false);
  const [benar, setBenar] = useState(0);
  const [bintangAnim, setBintangAnim] = useState(0);
  const { catatLatihan } = useProgres();

  const daftarSoal = kategori?.soal ?? [];
  const soal: Soal | undefined = daftarSoal[indeks];

  const mulai = (kat: (typeof KATEGORI)[number]) => {
    setKategori(kat);
    setIndeks(0);
    setBenar(0);
    setPilihan(null);
    setIsian("");
    setSudahJawab(false);
    setFase("main");
  };

  const jawabanSekarang = soal?.jenis === "pg" ? pilihan : isian.trim();
  const bisaPeriksa = jawabanSekarang !== null && jawabanSekarang !== "";

  const periksa = () => {
    if (!soal || !bisaPeriksa || sudahJawab) return;
    const benarSekarang =
      soal.jenis === "pg"
        ? pilihan === soal.jawaban
        : parseInt(isian.trim(), 10) === parseInt(soal.jawaban, 10);
    if (benarSekarang) {
      setBenar((b) => b + 1);
      setBintangAnim((b) => b + 1);
    }
    setSudahJawab(true);
  };

  const lanjut = () => {
    if (indeks + 1 >= daftarSoal.length) {
      if (kategori) catatLatihan(kategori.id, benar, daftarSoal.length);
      setFase("selesai");
    } else {
      setIndeks((i) => i + 1);
      setPilihan(null);
      setIsian("");
      setSudahJawab(false);
    }
  };

  const persen = useMemo(
    () => (daftarSoal.length ? Math.round(((indeks + (sudahJawab ? 1 : 0)) / daftarSoal.length) * 100) : 0),
    [indeks, sudahJawab, daftarSoal.length]
  );

  return (
    <Halaman className="space-y-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="title-outline font-display text-4xl font-extrabold sm:text-5xl">Latihan Soal</h1>
        <p className="max-w-xl text-[15px] font-bold text-navy-700">
          Jawab satu per satu, periksa jawabanmu, lalu baca pembahasannya. Kumpulkan bintang sebanyak-banyaknya!
        </p>
      </div>

      <AnimatePresence mode="wait">
        {/* ============ PILIH KATEGORI ============ */}
        {fase === "pilih" && (
          <motion.div
            key="pilih"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-3"
          >
            {KATEGORI.map((kat, i) => (
              <motion.button
                key={kat.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                onClick={() => mulai(kat)}
                className={cn(
                  "cursor-pointer rounded-[26px] border-4 border-white bg-gradient-to-b p-6 text-left text-white",
                  kat.warna,
                  kat.bayangan
                )}
              >
                <kat.ikon className="mb-3 h-10 w-10" />
                <p className="font-display text-xl font-extrabold">{kat.label}</p>
                <p className="mt-1 text-[13px] font-bold text-white/90">{kat.sub}</p>
                <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-white/25 px-3 py-1 font-display text-xs font-extrabold">
                  Mulai <ArrowRight className="h-3.5 w-3.5" />
                </p>
              </motion.button>
            ))}
          </motion.div>
        )}

        {/* ============ MAIN SOAL ============ */}
        {fase === "main" && soal && kategori && (
          <motion.div key={`main-${soal.id}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto max-w-3xl space-y-4">
            <Kartu>
              <JudulKartu icon={<ClipboardList className="h-6 w-6" />}>
                <span className="flex w-full flex-wrap items-center justify-between gap-2">
                  <span>{kategori.label}</span>
                  <span className="flex items-center gap-2">
                    <Tag warna={soal.kategori === "kpk" ? "biru" : soal.kategori === "fpb" ? "hijau" : "oranye"}>
                      {soal.kategori.toUpperCase()}
                    </Tag>
                    <Tag warna="kuning">Soal {indeks + 1}/{daftarSoal.length}</Tag>
                  </span>
                </span>
              </JudulKartu>
              <div className="space-y-5 p-5 sm:p-6">
                <BarProgres persen={persen} warna="kuning" />

                <p className="rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 p-5 font-display text-lg font-extrabold leading-relaxed text-navy-800 sm:text-xl">
                  {soal.pertanyaan}
                </p>

                {/* Pilihan ganda */}
                {soal.jenis === "pg" && soal.pilihan && (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {soal.pilihan.map((opsi) => {
                      const dipilih = pilihan === opsi;
                      const benarOpsi = sudahJawab && opsi === soal.jawaban;
                      const salahOpsi = sudahJawab && dipilih && opsi !== soal.jawaban;
                      return (
                        <button
                          key={opsi}
                          onClick={() => !sudahJawab && setPilihan(opsi)}
                          disabled={sudahJawab}
                          className={cn(
                            "flex cursor-pointer items-center gap-3 rounded-2xl border-4 px-4 py-3.5 text-left font-display text-lg font-extrabold transition-all disabled:cursor-default",
                            benarOpsi
                              ? "border-emerald-500 bg-emerald-100 text-emerald-700"
                              : salahOpsi
                              ? "border-rose-500 bg-rose-100 text-rose-600"
                              : dipilih
                              ? "border-sky-brand-500 bg-sky-brand-100 text-sky-brand-700"
                              : "border-sky-brand-100 bg-white text-navy-800 hover:-translate-y-0.5 hover:border-sky-brand-300"
                          )}
                        >
                          <span
                            className={cn(
                              "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[3px] font-display text-base font-extrabold",
                              benarOpsi
                                ? "border-emerald-500 bg-emerald-500 text-white"
                                : salahOpsi
                                ? "border-rose-500 bg-rose-500 text-white"
                                : dipilih
                                ? "border-sky-brand-500 bg-sky-brand-600 text-white"
                                : "border-sky-brand-200 bg-sky-brand-50 text-navy-700"
                            )}
                          >
                            {String.fromCharCode(65 + soal.pilihan!.indexOf(opsi))}
                          </span>
                          {opsi}
                          {benarOpsi && <CheckCircle2 className="ml-auto h-6 w-6 text-emerald-500" />}
                          {salahOpsi && <XCircle className="ml-auto h-6 w-6 text-rose-500" />}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Isian singkat */}
                {soal.jenis === "isian" && (
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      type="number"
                      value={isian}
                      disabled={sudahJawab}
                      onChange={(e) => setIsian(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && periksa()}
                      placeholder="Tulis jawabanmu..."
                      className={cn(
                        "h-14 w-full max-w-xs rounded-2xl border-4 bg-white px-4 text-center font-display text-2xl font-extrabold text-navy-800 outline-none transition-colors",
                        sudahJawab
                          ? parseInt(isian, 10) === parseInt(soal.jawaban, 10)
                            ? "border-emerald-500 bg-emerald-50"
                            : "border-rose-400 bg-rose-50"
                          : "border-sky-brand-200 focus:border-sky-brand-600"
                      )}
                    />
                    {sudahJawab && parseInt(isian, 10) !== parseInt(soal.jawaban, 10) && (
                      <span className="font-display text-base font-extrabold text-emerald-600">
                        Jawaban benar: {soal.jawaban}
                      </span>
                    )}
                  </div>
                )}

                {/* Umpan balik */}
                <AnimatePresence>
                  {sudahJawab && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={cn(
                        "rounded-2xl border-[3px] p-4",
                        (soal.jenis === "pg" ? pilihan === soal.jawaban : parseInt(isian, 10) === parseInt(soal.jawaban, 10))
                          ? "border-emerald-300 bg-emerald-50"
                          : "border-rose-300 bg-rose-50"
                      )}
                    >
                      <div className="flex items-center gap-2.5">
                        {(soal.jenis === "pg" ? pilihan === soal.jawaban : parseInt(isian, 10) === parseInt(soal.jawaban, 10)) ? (
                          <>
                            <motion.span key={bintangAnim} initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 300, damping: 12 }}>
                              <Star className="h-9 w-9 fill-sun-400 text-sun-500" />
                            </motion.span>
                            <div>
                              <p className="font-display text-lg font-extrabold text-emerald-700">Hore, benar! +1 Bintang</p>
                              <p className="flex items-center gap-1.5 text-sm font-bold text-emerald-600">
                                <ThumbsUp className="h-4 w-4" /> Kerja bagus! Lihat cara penyelesaiannya di bawah.
                              </p>
                            </div>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-9 w-9 text-rose-500" />
                            <div>
                              <p className="font-display text-lg font-extrabold text-rose-600">Belum tepat, tidak apa-apa!</p>
                              <p className="flex items-center gap-1.5 text-sm font-bold text-rose-500">
                                <ThumbsDown className="h-4 w-4" /> Yuk pelajari pembahasannya supaya makin paham.
                              </p>
                            </div>
                          </>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Pembahasan */}
                <AnimatePresence>
                  {sudahJawab && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="overflow-hidden rounded-2xl border-[3px] border-amber-300 bg-amber-50"
                    >
                      <div className="p-5">
                        <p className="mb-3 flex items-center gap-2 font-display text-base font-extrabold text-amber-700">
                          <Lightbulb className="h-5 w-5 fill-sun-400" />
                          Pembahasan Langkah demi Langkah
                        </p>
                        <DaftarLangkah langkah={soal.langkah} warna="oranye" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Tombol aksi */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Tombol warna="putih" onClick={() => setFase("pilih")}>
                    Ganti Kategori
                  </Tombol>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-sm font-extrabold text-navy-700">
                      Benar: <span className="text-emerald-600">{benar}</span>
                    </span>
                    {!sudahJawab ? (
                      <Tombol warna="biru" onClick={periksa} disabled={!bisaPeriksa}>
                        <CheckCircle2 className="h-5 w-5" />
                        Periksa Jawaban
                      </Tombol>
                    ) : (
                      <Tombol warna="oranye" onClick={lanjut}>
                        {indeks + 1 >= daftarSoal.length ? "Lihat Hasil" : "Soal Berikutnya"}
                        <ArrowRight className="h-5 w-5" />
                      </Tombol>
                    )}
                  </div>
                </div>
              </div>
            </Kartu>
          </motion.div>
        )}

        {/* ============ SELESAI ============ */}
        {fase === "selesai" && kategori && (
          <motion.div key="selesai" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto max-w-2xl">
            <Kartu className="overflow-hidden">
              <div className="bg-gradient-to-r from-sun-300 to-sun-400 p-6 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 12 }}>
                  <Star className="mx-auto h-16 w-16 fill-white text-sun-500 drop-shadow-lg" />
                </motion.div>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-navy-900">Latihan Selesai!</h2>
              </div>
              <div className="space-y-4 p-6 text-center">
                <p className="font-display text-xl font-extrabold text-navy-800">
                  Kamu menjawab benar <span className="text-3xl text-sky-brand-600">{benar}</span> dari {kategori.soal.length} soal
                </p>
                <BarProgres persen={(benar / kategori.soal.length) * 100} warna="hijau" />
                <p className="mx-auto max-w-md text-[15px] font-bold text-navy-700">
                  {predikatNilai((benar / kategori.soal.length) * 100).pesan}
                </p>
                {benar >= 8 && (
                  <motion.p
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mx-auto w-fit rounded-2xl border-[3px] border-amber-400 bg-amber-100 px-5 py-2.5 font-display text-base font-extrabold text-amber-700"
                  >
                    Kamu mendapat badge "Jago {kategori.id === "kpk" ? "KPK" : kategori.id === "fpb" ? "FPB" : "Cerita"}"!
                  </motion.p>
                )}
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <Tombol warna="kuning" onClick={() => mulai(kategori)}>
                    <RotateCcw className="h-5 w-5" />
                    Ulangi Latihan
                  </Tombol>
                  <Tombol warna="biru" onClick={() => setFase("pilih")}>
                    Kategori Lain
                  </Tombol>
                </div>
              </div>
            </Kartu>
          </motion.div>
        )}
      </AnimatePresence>
    </Halaman>
  );
}
