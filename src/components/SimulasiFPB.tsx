import { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, Eraser, GitBranch, ListOrdered, MousePointerClick, Rocket, ShoppingBag, Star } from "lucide-react";
import { ChipAngka, DaftarLangkah, JudulKartu, Kartu, Tag, Tombol } from "./ui";
import PohonFaktorView from "./PohonFaktor";
import { faktor, formatPangkat, fpb, pangkatPrima, validasiBilangan } from "../utils/math";
import { useProgres } from "../store/progress";

// =============================================
// Simulasi Interaktif FPB
// =============================================

interface Hasil {
  a: number;
  b: number;
  fpb: number;
  fakA: number[];
  fakB: number[];
  persekutuan: number[];
}

export default function SimulasiFPB() {
  const [inputA, setInputA] = useState("12");
  const [inputB, setInputB] = useState("18");
  const [error, setError] = useState<string | null>(null);
  const [hasil, setHasil] = useState<Hasil | null>(null);
  const { catatSimulasi } = useProgres();

  const proses = () => {
    const va = validasiBilangan(inputA, 2, 500);
    if (!va.ok) return setError(va.pesan === "Bilangan harus minimal 2." ? "Isi bilangan minimal 2 ya!" : va.pesan!);
    const vb = validasiBilangan(inputB, 2, 500);
    if (!vb.ok) return setError(vb.pesan === "Bilangan harus minimal 2." ? "Isi bilangan minimal 2 ya!" : vb.pesan!);
    setError(null);

    const a = va.nilai!;
    const b = vb.nilai!;
    const f = fpb(a, b);
    const fakA = faktor(a);
    const fakB = faktor(b);
    const setB = new Set(fakB);
    const persekutuan = fakA.filter((n) => setB.has(n));

    setHasil({ a, b, fpb: f, fakA, fakB, persekutuan });
    catatSimulasi("fpb");
  };

  const reset = () => {
    setHasil(null);
    setError(null);
    setInputA("");
    setInputB("");
  };

  return (
    <div className="space-y-5">
      {/* ---------- Input ---------- */}
      <Kartu>
        <JudulKartu icon={<MousePointerClick className="h-6 w-6" />}>
          Masukkan Dua Bilangan
        </JudulKartu>
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-center gap-4">
            <div className="text-center">
              <label className="mb-1.5 block font-display text-sm font-extrabold text-sky-brand-700">Bilangan pertama</label>
              <input
                type="number"
                min={2}
                max={500}
                value={inputA}
                onChange={(e) => setInputA(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && proses()}
                className="h-16 w-24 rounded-2xl border-4 border-sky-brand-300 bg-sky-brand-50 text-center font-display text-3xl font-extrabold text-navy-800 outline-none transition-colors focus:border-sky-brand-600"
                placeholder="12"
              />
            </div>
            <span className="pb-4 font-display text-2xl font-extrabold text-navy-700">dan</span>
            <div className="text-center">
              <label className="mb-1.5 block font-display text-sm font-extrabold text-orange-600">Bilangan kedua</label>
              <input
                type="number"
                min={2}
                max={500}
                value={inputB}
                onChange={(e) => setInputB(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && proses()}
                className="h-16 w-24 rounded-2xl border-4 border-orange-300 bg-orange-50 text-center font-display text-3xl font-extrabold text-navy-800 outline-none transition-colors focus:border-orange-500"
                placeholder="18"
              />
            </div>
            <div className="flex gap-2 pb-1.5">
              <Tombol warna="hijau" onClick={proses}>
                <Rocket className="h-5 w-5" />
                Cari FPB
              </Tombol>
              {hasil && (
                <Tombol warna="putih" onClick={reset}>
                  <Eraser className="h-5 w-5" />
                  Reset
                </Tombol>
              )}
            </div>
          </div>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto mt-4 flex w-fit items-center gap-2 rounded-xl border-[3px] border-rose-300 bg-rose-50 px-4 py-2 font-display text-sm font-extrabold text-rose-600"
            >
              <AlertCircle className="h-5 w-5" />
              {error}
            </motion.p>
          )}
          <p className="mt-3 text-center text-xs font-bold text-navy-700">
            Tips: coba 24 dan 36, 20 dan 30, atau 28 dan 42!
          </p>
        </div>
      </Kartu>

      {hasil && (
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
          {/* ---------- Daftar faktor ---------- */}
          <Kartu>
            <JudulKartu icon={<ListOrdered className="h-6 w-6" />}>Daftar Faktor Otomatis</JudulKartu>
            <div className="space-y-4 p-5 sm:p-6">
              <div className="rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 p-4">
                <p className="mb-2 font-display text-sm font-extrabold text-sky-brand-700">Faktor {hasil.a}:</p>
                <div className="flex flex-wrap gap-2">
                  {hasil.fakA.map((n, i) => (
                    <motion.span key={`a-${n}`} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}>
                      <ChipAngka
                        nilai={n}
                        kecil
                        sorot={n === hasil.fpb ? "terpilih" : hasil.persekutuan.includes(n) ? "sama" : "tidak"}
                      />
                    </motion.span>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border-[3px] border-orange-200 bg-orange-50 p-4">
                <p className="mb-2 font-display text-sm font-extrabold text-orange-600">Faktor {hasil.b}:</p>
                <div className="flex flex-wrap gap-2">
                  {hasil.fakB.map((n, i) => (
                    <motion.span key={`b-${n}`} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + i * 0.05 }}>
                      <ChipAngka
                        nilai={n}
                        kecil
                        sorot={n === hasil.fpb ? "terpilih" : hasil.persekutuan.includes(n) ? "sama" : "tidak"}
                      />
                    </motion.span>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-extrabold text-navy-700">
                <span className="flex items-center gap-1.5"><span className="h-3.5 w-3.5 rounded-md bg-emerald-400" /> Faktor persekutuan</span>
                <span className="flex items-center gap-1.5"><span className="h-3.5 w-3.5 rounded-md bg-sun-400" /> FPB (yang terbesar)</span>
              </div>
            </div>
          </Kartu>

          {/* ---------- Pohon faktor & faktorisasi prima ---------- */}
          <Kartu>
            <JudulKartu icon={<GitBranch className="h-6 w-6 text-violet-500" />}>Pohon Faktor &amp; Faktorisasi Prima</JudulKartu>
            <div className="space-y-4 p-5 sm:p-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 p-4">
                  <PohonFaktorView n={hasil.a} judul={`Pohon Faktor ${hasil.a}`} />
                  <p className="mt-2 rounded-xl bg-white px-3 py-2 text-center font-display text-base font-extrabold text-navy-800">
                    {hasil.a} = {formatPangkat(pangkatPrima(hasil.a))}
                  </p>
                </div>
                <div className="rounded-2xl border-[3px] border-orange-200 bg-orange-50 p-4">
                  <PohonFaktorView n={hasil.b} judul={`Pohon Faktor ${hasil.b}`} />
                  <p className="mt-2 rounded-xl bg-white px-3 py-2 text-center font-display text-base font-extrabold text-navy-800">
                    {hasil.b} = {formatPangkat(pangkatPrima(hasil.b))}
                  </p>
                </div>
              </div>
              <p className="rounded-xl bg-violet-100 px-4 py-2.5 text-sm font-extrabold text-violet-700">
                Ambil faktor prima yang <u>sama</u> dengan pangkat <u>terkecil</u> dari kedua faktorisasi,
                lalu kalikan — hasilnya pasti {hasil.fpb}!
              </p>
            </div>
          </Kartu>

          {/* ---------- Ilustrasi pengelompokan ---------- */}
          <IlustrasiKelompok hasil={hasil} />

          {/* ---------- Langkah penyelesaian ---------- */}
          <Kartu>
            <JudulKartu icon={<Star className="h-6 w-6 text-amber-500" />}>Penjelasan Langkah demi Langkah</JudulKartu>
            <div className="space-y-4 p-5 sm:p-6">
              <DaftarLangkah
                warna="hijau"
                langkah={[
                  `Tuliskan faktor ${hasil.a} = ${hasil.fakA.join(", ")}.`,
                  `Tuliskan faktor ${hasil.b} = ${hasil.fakB.join(", ")}.`,
                  `Cari faktor yang muncul di kedua daftar (faktor persekutuan) = ${hasil.persekutuan.join(", ")}.`,
                  `Pilih yang paling besar, yaitu ${hasil.fpb}.`,
                ]}
              />
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="rounded-2xl border-[3px] border-sun-500 bg-sun-400 p-4 text-center shadow-[0_5px_0_#c78d00]"
              >
                <Tag warna="hijau">Hasil Akhir</Tag>
                <p className="mt-1 font-display text-2xl font-extrabold text-navy-900">
                  FPB dari {hasil.a} dan {hasil.b} adalah <span className="text-4xl">{hasil.fpb}</span>
                </p>
              </motion.div>
            </div>
          </Kartu>
        </motion.div>
      )}
    </div>
  );
}

// =============================================
// Ilustrasi pembagian benda ke dalam kelompok
// =============================================
function IlustrasiKelompok({ hasil }: { hasil: Hasil }) {
  const perKelompokA = hasil.a / hasil.fpb;
  const perKelompokB = hasil.b / hasil.fpb;
  // batasi jumlah kantong yang digambar agar tetap rapi
  const jumlahGambar = Math.min(hasil.fpb, 8);
  const gambarTitik = perKelompokA <= 6 && perKelompokB <= 6;

  return (
    <Kartu>
      <JudulKartu icon={<ShoppingBag className="h-6 w-6 text-pink-500" />}>Bayangkan Pembagian Benda</JudulKartu>
      <div className="space-y-4 p-5 sm:p-6">
        <p className="text-[15px] font-semibold leading-relaxed text-navy-800">
          Misalkan kamu punya <b>{hasil.a} benda biru</b> dan <b>{hasil.b} benda oranye</b>. Dengan FPB = {hasil.fpb},
          kamu bisa membuat <b>{hasil.fpb} kelompok</b> yang masing-masing berisi <b>{perKelompokA} benda biru</b> dan{" "}
          <b>{perKelompokB} benda oranye</b> — pas, tanpa sisa!
        </p>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {Array.from({ length: jumlahGambar }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 260, damping: 16 }}
              className="rounded-2xl border-[3px] border-pink-200 bg-pink-50 p-3 text-center"
            >
              <p className="mb-2 font-display text-xs font-extrabold text-pink-600">Kelompok {i + 1}</p>
              {gambarTitik ? (
                <div className="space-y-1.5">
                  <div className="flex flex-wrap justify-center gap-1">
                    {Array.from({ length: perKelompokA }).map((_, j) => (
                      <span key={j} className="h-3.5 w-3.5 rounded-full bg-sky-brand-600 ring-2 ring-sky-brand-700/30" />
                    ))}
                  </div>
                  <div className="flex flex-wrap justify-center gap-1">
                    {Array.from({ length: perKelompokB }).map((_, j) => (
                      <span key={j} className="h-3.5 w-3.5 rounded-full bg-orange-500 ring-2 ring-orange-600/30" />
                    ))}
                  </div>
                </div>
              ) : (
                <p className="font-display text-sm font-extrabold text-navy-800">
                  {perKelompokA} biru
                  <br />
                  {perKelompokB} oranye
                </p>
              )}
            </motion.div>
          ))}
        </div>

        {hasil.fpb > jumlahGambar && (
          <p className="rounded-xl border-2 border-dashed border-pink-200 px-4 py-2.5 text-center text-sm font-bold text-pink-500">
            ... dan seterusnya sampai kelompok ke-{hasil.fpb} dengan isi yang sama!
          </p>
        )}

        <div className="grid gap-2 text-sm font-bold text-navy-800 sm:grid-cols-2">
          <p className="rounded-xl bg-sky-brand-50 px-4 py-2.5">
            {hasil.a} benda biru : {hasil.fpb} kelompok = {perKelompokA} per kelompok ✓
          </p>
          <p className="rounded-xl bg-orange-50 px-4 py-2.5">
            {hasil.b} benda oranye : {hasil.fpb} kelompok = {perKelompokB} per kelompok ✓
          </p>
        </div>
        <p className="text-sm font-semibold text-navy-700">
          Tidak ada kelompok yang lebih banyak dari {hasil.fpb} yang bisa membagi kedua benda tanpa sisa.
          Itulah mengapa disebut Faktor Persekutuan <b>Terbesar</b>!
        </p>
      </div>
    </Kartu>
  );
}
