import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  Lightbulb,
  ListOrdered,
  Play,
  RotateCcw,
  Sparkles,
  Sprout,
  GitBranch,
} from "lucide-react";
import { ChipAngka, DaftarLangkah, JudulKartu, Kartu, Tag, Tombol } from "./ui";
import PohonFaktorView from "./PohonFaktor";
import { formatPangkat, pangkatPrima } from "../utils/math";

// Kelipatan untuk contoh animasi
const KEL6 = [6, 12, 18, 24, 30, 36, 42, 48];
const KEL8 = [8, 16, 24, 32, 40, 48, 56, 64];
const PERSEKUTUAN = [24, 48];

export default function MateriKPK() {
  const [fase, setFase] = useState(0);

  // animasi bertahap otomatis
  useEffect(() => {
    const waktu = [1400, 2800, 4000];
    const timer = waktu.map((w, i) => setTimeout(() => setFase(i + 1), w));
    return () => timer.forEach(clearTimeout);
  }, []);

  const putarUlang = () => {
    setFase(0);
    const waktu = [900, 1900, 2900];
    waktu.forEach((w, i) => setTimeout(() => setFase(i + 1), w));
  };

  return (
    <div className="space-y-5">
      {/* ---------- Pengertian kelipatan ---------- */}
      <Kartu>
        <JudulKartu icon={<ListOrdered className="h-6 w-6" />}>
          Apa itu Kelipatan Bilangan?
        </JudulKartu>
        <div className="space-y-4 p-5 sm:p-6">
          <p className="text-[15px] font-semibold leading-relaxed text-navy-800">
            <b>Kelipatan</b> adalah hasil <b>perkalian</b> sebuah bilangan dengan bilangan asli (1, 2, 3, 4, ...).
            Bayangkan kamu sedang <b>melompat</b> di garis bilangan dengan panjang lompatan yang sama!
          </p>
          <div className="rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 p-4">
            <p className="mb-3 font-display text-sm font-extrabold text-navy-800">
              Contoh: kelipatan 4 (lompat 4 langkah setiap kali):
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {[4, 8, 12, 16, 20, 24].map((n, i) => (
                <motion.span
                  key={n}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className="flex items-center gap-2"
                >
                  <ChipAngka nilai={n} />
                  {i < 5 && <span className="font-display text-lg font-extrabold text-sky-brand-400">+4</span>}
                </motion.span>
              ))}
              <span className="font-display text-xl font-extrabold text-sky-brand-400">...</span>
            </div>
            <p className="mt-3 text-sm font-semibold text-navy-700">
              4 × 1 = 4, 4 × 2 = 8, 4 × 3 = 12, dan seterusnya. Kelipatan tidak pernah berhenti!
            </p>
          </div>
        </div>
      </Kartu>

      {/* ---------- Kelipatan persekutuan ---------- */}
      <Kartu>
        <JudulKartu icon={<Sparkles className="h-6 w-6 text-amber-500" />}>
          Apa itu Kelipatan Persekutuan?
        </JudulKartu>
        <div className="space-y-3 p-5 sm:p-6">
          <p className="text-[15px] font-semibold leading-relaxed text-navy-800">
            <b>Kelipatan persekutuan</b> adalah kelipatan yang <b>sama</b> dari dua bilangan atau lebih.
            Kata <i>"persekutuan"</i> artinya <i>"milik bersama"</i> — seperti titik tempat dua pelompat mendarat di tempat yang sama!
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border-[3px] border-sky-brand-100 bg-white p-4">
              <p className="mb-2 font-display text-sm font-extrabold text-sky-brand-600">Kelipatan 3:</p>
              <p className="font-display text-base font-bold text-navy-800">3, 6, 9, <span className="rounded-md bg-sun-400 px-1">12</span>, 15, <span className="rounded-md bg-sun-400 px-1">18</span>, ...</p>
            </div>
            <div className="rounded-2xl border-[3px] border-emerald-200 bg-white p-4">
              <p className="mb-2 font-display text-sm font-extrabold text-emerald-600">Kelipatan 4:</p>
              <p className="font-display text-base font-bold text-navy-800">4, 8, <span className="rounded-md bg-sun-400 px-1">12</span>, 16, 20, ...</p>
            </div>
          </div>
          <p className="rounded-xl bg-amber-100 px-4 py-2.5 text-sm font-extrabold text-amber-800">
            Angka yang sama-sama muncul (12, 24, ...) disebut kelipatan persekutuan dari 3 dan 4.
          </p>
        </div>
      </Kartu>

      {/* ---------- Pengertian KPK ---------- */}
      <motion.div
        initial={{ scale: 0.97, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        className="rounded-[26px] border-4 border-white bg-gradient-to-r from-sky-brand-600 to-sky-brand-500 p-6 text-center shadow-[0_14px_30px_rgba(20,55,122,0.3)]"
      >
        <Tag warna="kuning">Konsep Utama</Tag>
        <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
          KPK = Kelipatan Persekutuan Terkecil
        </h3>
        <p className="mx-auto mt-2 max-w-2xl text-[15px] font-bold leading-relaxed text-sky-brand-50">
          KPK dari dua bilangan adalah <u>kelipatan yang sama</u> dan <u>paling kecil</u> di antara semua
          kelipatan persekutuannya. Singkatnya: cari angka yang sama, lalu pilih yang paling kecil!
        </p>
      </motion.div>

      {/* ---------- Cara 1: daftar kelipatan (animasi) ---------- */}
      <Kartu>
        <JudulKartu icon={<ListOrdered className="h-6 w-6" />}>
          Cara 1: Mencari KPK dengan Daftar Kelipatan
        </JudulKartu>
        <div className="space-y-5 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Tag warna="biru">Contoh: Tentukan KPK dari 6 dan 8</Tag>
            <Tombol warna="kuning" className="!px-4 !py-2 !text-sm" onClick={putarUlang}>
              <RotateCcw className="h-4 w-4" />
              Putar Ulang Animasi
            </Tombol>
          </div>

          {/* Langkah 1 */}
          <div>
            <p className="mb-2.5 flex items-center gap-2 font-display text-base font-extrabold text-navy-800">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-brand-600 text-sm text-white">1</span>
              Tuliskan kelipatan masing-masing bilangan
            </p>
            <div className="space-y-3">
              <div className="rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 p-3.5">
                <p className="mb-2 text-sm font-extrabold text-sky-brand-700">Kelipatan 6:</p>
                <div className="flex flex-wrap gap-2">
                  {KEL6.map((n) => (
                    <ChipAngka
                      key={`a-${n}`}
                      nilai={n}
                      kecil
                      sorot={fase >= 2 && n === 24 ? "terpilih" : fase >= 1 && PERSEKUTUAN.includes(n) ? "sama" : "tidak"}
                    />
                  ))}
                  <span className="self-center font-display text-lg font-extrabold text-sky-brand-400">...</span>
                </div>
              </div>
              <div className="rounded-2xl border-[3px] border-orange-200 bg-orange-50 p-3.5">
                <p className="mb-2 text-sm font-extrabold text-orange-600">Kelipatan 8:</p>
                <div className="flex flex-wrap gap-2">
                  {KEL8.map((n) => (
                    <ChipAngka
                      key={`b-${n}`}
                      nilai={n}
                      kecil
                      sorot={fase >= 2 && n === 24 ? "terpilih" : fase >= 1 && PERSEKUTUAN.includes(n) ? "sama" : "tidak"}
                    />
                  ))}
                  <span className="self-center font-display text-lg font-extrabold text-orange-400">...</span>
                </div>
              </div>
            </div>
          </div>

          {/* Langkah 2 */}
          <motion.div animate={{ opacity: fase >= 1 ? 1 : 0.35 }}>
            <p className="mb-2.5 flex items-center gap-2 font-display text-base font-extrabold text-navy-800">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-sm text-white">2</span>
              Cari kelipatan yang sama (warna hijau)
            </p>
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border-[3px] border-emerald-200 bg-emerald-50 p-3.5">
              <span className="text-sm font-extrabold text-emerald-700">Kelipatan persekutuan =</span>
              {PERSEKUTUAN.map((n) => (
                <ChipAngka key={`s-${n}`} nilai={n} kecil sorot={fase >= 1 ? (fase >= 2 && n === 24 ? "terpilih" : "sama") : "tidak"} />
              ))}
              <span className="font-display text-lg font-extrabold text-emerald-400">...</span>
            </div>
          </motion.div>

          {/* Langkah 3 */}
          <motion.div animate={{ opacity: fase >= 2 ? 1 : 0.35 }}>
            <p className="mb-2.5 flex items-center gap-2 font-display text-base font-extrabold text-navy-800">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sun-500 text-sm text-white">3</span>
              Pilih yang paling kecil (warna kuning)
            </p>
            {fase >= 2 && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="rounded-2xl border-[3px] border-sun-500 bg-sun-400 p-4 text-center shadow-[0_5px_0_#c78d00]"
              >
                <p className="font-display text-xl font-extrabold text-navy-900">
                  Jadi, KPK dari 6 dan 8 adalah <span className="text-3xl">24</span>!
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </Kartu>

      {/* ---------- Cara 2: faktorisasi prima ---------- */}
      <Kartu>
        <JudulKartu icon={<Sprout className="h-6 w-6 text-emerald-500" />}>
          Cara 2: Mencari KPK dengan Faktorisasi Prima
        </JudulKartu>
        <div className="space-y-4 p-5 sm:p-6">
          <p className="text-[15px] font-semibold leading-relaxed text-navy-800">
            <b>Faktorisasi prima</b> artinya menguraikan bilangan menjadi perkalian <b>bilangan prima</b> (2, 3, 5, 7, 11, ...).
            Untuk mencari KPK: <b>kalikan semua faktor prima</b>, dan jika ada yang sama, <b>pilih pangkat yang paling besar</b>.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 p-4 text-center">
              <p className="font-display text-2xl font-extrabold text-navy-800">6</p>
              <ArrowDown className="mx-auto my-1 h-5 w-5 text-sky-brand-500" />
              <p className="font-display text-lg font-extrabold text-sky-brand-700">2 × 3</p>
            </div>
            <div className="rounded-2xl border-[3px] border-orange-200 bg-orange-50 p-4 text-center">
              <p className="font-display text-2xl font-extrabold text-navy-800">8</p>
              <ArrowDown className="mx-auto my-1 h-5 w-5 text-orange-500" />
              <p className="font-display text-lg font-extrabold text-orange-600">2 × 2 × 2 = 2³</p>
            </div>
          </div>
          <DaftarLangkah
            warna="hijau"
            langkah={[
              "Urai kedua bilangan: 6 = 2 × 3 dan 8 = 2³.",
              "Kumpulkan semua faktor prima yang muncul: 2 dan 3.",
              "Untuk faktor 2, pilih pangkat terbesar: 2³ (dari 8), bukan 2¹ (dari 6).",
              "Kalikan semuanya: KPK = 2³ × 3 = 8 × 3 = 24.",
            ]}
          />
          <p className="rounded-xl bg-emerald-100 px-4 py-2.5 text-center font-display text-base font-extrabold text-emerald-700">
            Hasilnya sama: KPK dari 6 dan 8 = 24. Hebat!
          </p>
        </div>
      </Kartu>

      {/* ---------- Cara 3: pohon faktor ---------- */}
      <Kartu>
        <JudulKartu icon={<GitBranch className="h-6 w-6 text-violet-500" />}>
          Cara 3: Pohon Faktor
        </JudulKartu>
        <div className="space-y-4 p-5 sm:p-6">
          <p className="text-[15px] font-semibold leading-relaxed text-navy-800">
            <b>Pohon faktor</b> adalah cara menggambar faktorisasi prima seperti cabang pohon.
            Terus bagi bilangan dengan bilangan prima terkecil sampai semua ujungnya prima (warna kuning)!
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 p-4">
              <PohonFaktorView n={6} judul="Pohon Faktor 6" />
              <p className="mt-1 text-center font-display text-sm font-extrabold text-navy-800">
                6 = {formatPangkat(pangkatPrima(6))}
              </p>
            </div>
            <div className="rounded-2xl border-[3px] border-orange-200 bg-orange-50 p-4">
              <PohonFaktorView n={8} judul="Pohon Faktor 8" />
              <p className="mt-1 text-center font-display text-sm font-extrabold text-navy-800">
                8 = {formatPangkat(pangkatPrima(8))}
              </p>
            </div>
          </div>
          <p className="rounded-xl bg-violet-100 px-4 py-2.5 text-sm font-extrabold text-violet-700">
            Dari pohon faktor kita dapat faktorisasi primanya, lalu hitung KPK seperti Cara 2: 2³ × 3 = 24.
          </p>
        </div>
      </Kartu>

      {/* ---------- Tips ---------- */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="flex items-start gap-4 rounded-[26px] border-4 border-white bg-gradient-to-r from-sun-300 to-sun-400 p-5 shadow-[0_12px_26px_rgba(199,141,0,0.3)] sm:p-6"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/70">
          <Lightbulb className="h-7 w-7 fill-sun-400 text-amber-600" />
        </span>
        <div>
          <p className="font-display text-lg font-extrabold text-navy-900">Ayo Ingat!</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm font-bold text-navy-800">
            <li>KPK selalu sama atau lebih besar dari bilangan aslinya.</li>
            <li>Kata kunci KPK: <i>kelipatan</i> → kita <b>memperbesar</b> bilangan (melompat maju).</li>
            <li>KPK biasa dipakai untuk soal jadwal dan kejadian yang berulang.</li>
          </ul>
          <div className="mt-3 flex items-center gap-2">
            <Play className="h-4 w-4 text-navy-800" />
            <p className="text-sm font-extrabold text-navy-900">Sudah paham? Yuk lanjut ke tab Simulasi untuk mencoba sendiri!</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
