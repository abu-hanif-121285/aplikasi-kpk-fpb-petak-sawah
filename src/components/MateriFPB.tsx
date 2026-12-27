import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  Candy,
  GitBranch,
  Lightbulb,
  ListOrdered,
  Play,
  RotateCcw,
  Sparkles,
  Sprout,
} from "lucide-react";
import { ChipAngka, DaftarLangkah, JudulKartu, Kartu, Tag, Tombol } from "./ui";
import PohonFaktorView from "./PohonFaktor";
import { formatPangkat, pangkatPrima } from "../utils/math";

const FAK12 = [1, 2, 3, 4, 6, 12];
const FAK18 = [1, 2, 3, 6, 9, 18];
const PERSEKUTUAN = [1, 2, 3, 6];

export default function MateriFPB() {
  const [fase, setFase] = useState(0);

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
      {/* ---------- Pengertian faktor ---------- */}
      <Kartu>
        <JudulKartu icon={<ListOrdered className="h-6 w-6" />}>
          Apa itu Faktor Bilangan?
        </JudulKartu>
        <div className="space-y-4 p-5 sm:p-6">
          <p className="text-[15px] font-semibold leading-relaxed text-navy-800">
            <b>Faktor</b> adalah bilangan yang dapat <b>membagi habis</b> suatu bilangan (tidak ada sisa).
            Bayangkan kamu punya 12 kue — faktor adalah semua cara membagi kue itu <b>sama rata</b>!
          </p>
          <div className="rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 p-4">
            <p className="mb-3 font-display text-sm font-extrabold text-navy-800">
              Contoh: faktor dari 12
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {[
                "12 : 1 = 12 ✓",
                "12 : 2 = 6 ✓",
                "12 : 3 = 4 ✓",
                "12 : 4 = 3 ✓",
                "12 : 6 = 2 ✓",
                "12 : 12 = 1 ✓",
              ].map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.12 }}
                  className="rounded-xl border-2 border-emerald-300 bg-emerald-50 px-3 py-2 text-center font-display text-sm font-extrabold text-emerald-700"
                >
                  {t.replace(" ✓", "")}
                </motion.span>
              ))}
            </div>
            <p className="mt-3 text-sm font-semibold text-navy-700">
              Tapi 12 : 5 = 2 sisa 2 ✗, jadi 5 <b>bukan</b> faktor 12. Faktor 12 = 1, 2, 3, 4, 6, 12.
            </p>
          </div>
        </div>
      </Kartu>

      {/* ---------- Faktor persekutuan ---------- */}
      <Kartu>
        <JudulKartu icon={<Sparkles className="h-6 w-6 text-amber-500" />}>
          Apa itu Faktor Persekutuan?
        </JudulKartu>
        <div className="space-y-3 p-5 sm:p-6">
          <p className="text-[15px] font-semibold leading-relaxed text-navy-800">
            <b>Faktor persekutuan</b> adalah faktor yang <b>sama</b> dari dua bilangan atau lebih.
            Misalnya faktor 12 dan 18 sama-sama punya 1, 2, 3, dan 6 — itulah faktor persekutuannya.
          </p>
          <div className="rounded-xl bg-amber-100 px-4 py-2.5 text-sm font-extrabold text-amber-800">
            Ingat: "persekutuan" = milik bersama. Kita mencari angka yang dimiliki <u>kedua</u> bilangan.
          </div>
        </div>
      </Kartu>

      {/* ---------- Pengertian FPB ---------- */}
      <motion.div
        initial={{ scale: 0.97, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        className="rounded-[26px] border-4 border-white bg-gradient-to-r from-emerald-600 to-emerald-500 p-6 text-center shadow-[0_14px_30px_rgba(21,128,61,0.3)]"
      >
        <Tag warna="kuning">Konsep Utama</Tag>
        <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
          FPB = Faktor Persekutuan Terbesar
        </h3>
        <p className="mx-auto mt-2 max-w-2xl text-[15px] font-bold leading-relaxed text-emerald-50">
          FPB dari dua bilangan adalah <u>faktor yang sama</u> dan <u>paling besar</u> di antara semua
          faktor persekutuannya. Singkatnya: cari faktor yang sama, lalu pilih yang paling besar!
        </p>
      </motion.div>

      {/* ---------- Cara 1: daftar faktor (animasi) ---------- */}
      <Kartu>
        <JudulKartu icon={<ListOrdered className="h-6 w-6" />}>
          Cara 1: Mencari FPB dengan Daftar Faktor
        </JudulKartu>
        <div className="space-y-5 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Tag warna="hijau">Contoh: Tentukan FPB dari 12 dan 18</Tag>
            <Tombol warna="kuning" className="!px-4 !py-2 !text-sm" onClick={putarUlang}>
              <RotateCcw className="h-4 w-4" />
              Putar Ulang Animasi
            </Tombol>
          </div>

          {/* Langkah 1 */}
          <div>
            <p className="mb-2.5 flex items-center gap-2 font-display text-base font-extrabold text-navy-800">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-brand-600 text-sm text-white">1</span>
              Tuliskan faktor masing-masing bilangan
            </p>
            <div className="space-y-3">
              <div className="rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 p-3.5">
                <p className="mb-2 text-sm font-extrabold text-sky-brand-700">Faktor 12:</p>
                <div className="flex flex-wrap gap-2">
                  {FAK12.map((n) => (
                    <ChipAngka
                      key={`a-${n}`}
                      nilai={n}
                      kecil
                      sorot={fase >= 2 && n === 6 ? "terpilih" : fase >= 1 && PERSEKUTUAN.includes(n) ? "sama" : "tidak"}
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border-[3px] border-orange-200 bg-orange-50 p-3.5">
                <p className="mb-2 text-sm font-extrabold text-orange-600">Faktor 18:</p>
                <div className="flex flex-wrap gap-2">
                  {FAK18.map((n) => (
                    <ChipAngka
                      key={`b-${n}`}
                      nilai={n}
                      kecil
                      sorot={fase >= 2 && n === 6 ? "terpilih" : fase >= 1 && PERSEKUTUAN.includes(n) ? "sama" : "tidak"}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Langkah 2 */}
          <motion.div animate={{ opacity: fase >= 1 ? 1 : 0.35 }}>
            <p className="mb-2.5 flex items-center gap-2 font-display text-base font-extrabold text-navy-800">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-sm text-white">2</span>
              Cari faktor yang sama (warna hijau)
            </p>
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border-[3px] border-emerald-200 bg-emerald-50 p-3.5">
              <span className="text-sm font-extrabold text-emerald-700">Faktor persekutuan =</span>
              {PERSEKUTUAN.map((n) => (
                <ChipAngka key={`s-${n}`} nilai={n} kecil sorot={fase >= 1 ? (fase >= 2 && n === 6 ? "terpilih" : "sama") : "tidak"} />
              ))}
            </div>
          </motion.div>

          {/* Langkah 3 */}
          <motion.div animate={{ opacity: fase >= 2 ? 1 : 0.35 }}>
            <p className="mb-2.5 flex items-center gap-2 font-display text-base font-extrabold text-navy-800">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sun-500 text-sm text-white">3</span>
              Pilih yang paling besar (warna kuning)
            </p>
            {fase >= 2 && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="rounded-2xl border-[3px] border-sun-500 bg-sun-400 p-4 text-center shadow-[0_5px_0_#c78d00]"
              >
                <p className="font-display text-xl font-extrabold text-navy-900">
                  Jadi, FPB dari 12 dan 18 adalah <span className="text-3xl">6</span>!
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </Kartu>

      {/* ---------- Cara 2: faktorisasi prima ---------- */}
      <Kartu>
        <JudulKartu icon={<Sprout className="h-6 w-6 text-emerald-500" />}>
          Cara 2: Mencari FPB dengan Faktorisasi Prima
        </JudulKartu>
        <div className="space-y-4 p-5 sm:p-6">
          <p className="text-[15px] font-semibold leading-relaxed text-navy-800">
            Untuk FPB, cari faktor prima yang <b>sama-sama dimiliki</b> kedua bilangan,
            lalu pilih <b>pangkat yang paling kecil</b> dan kalikan.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 p-4 text-center">
              <p className="font-display text-2xl font-extrabold text-navy-800">12</p>
              <ArrowDown className="mx-auto my-1 h-5 w-5 text-sky-brand-500" />
              <p className="font-display text-lg font-extrabold text-sky-brand-700">2 × 2 × 3 = 2² × 3</p>
            </div>
            <div className="rounded-2xl border-[3px] border-orange-200 bg-orange-50 p-4 text-center">
              <p className="font-display text-2xl font-extrabold text-navy-800">18</p>
              <ArrowDown className="mx-auto my-1 h-5 w-5 text-orange-500" />
              <p className="font-display text-lg font-extrabold text-orange-600">2 × 3 × 3 = 2 × 3²</p>
            </div>
          </div>
          <DaftarLangkah
            warna="hijau"
            langkah={[
              "Urai kedua bilangan: 12 = 2² × 3 dan 18 = 2 × 3².",
              "Cari faktor prima yang muncul di keduanya: 2 dan 3.",
              "Ambil pangkat terkecil: 2¹ (bukan 2²) dan 3¹ (bukan 3²).",
              "Kalikan: FPB = 2 × 3 = 6.",
            ]}
          />
          <p className="rounded-xl bg-emerald-100 px-4 py-2.5 text-center font-display text-base font-extrabold text-emerald-700">
            Hasilnya sama: FPB dari 12 dan 18 = 6. Mantap!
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
            Sama seperti pada KPK, pohon faktor membantu kita menguraikan bilangan menjadi faktor prima.
            Perhatikan ujung-ujung kuningnya — di sanalah faktor primanya bersembunyi!
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 p-4">
              <PohonFaktorView n={12} judul="Pohon Faktor 12" />
              <p className="mt-1 text-center font-display text-sm font-extrabold text-navy-800">
                12 = {formatPangkat(pangkatPrima(12))}
              </p>
            </div>
            <div className="rounded-2xl border-[3px] border-orange-200 bg-orange-50 p-4">
              <PohonFaktorView n={18} judul="Pohon Faktor 18" />
              <p className="mt-1 text-center font-display text-sm font-extrabold text-navy-800">
                18 = {formatPangkat(pangkatPrima(18))}
              </p>
            </div>
          </div>
          <p className="rounded-xl bg-violet-100 px-4 py-2.5 text-sm font-extrabold text-violet-700">
            Faktor prima yang sama adalah 2 dan 3 dengan pangkat terkecil: FPB = 2 × 3 = 6.
          </p>
        </div>
      </Kartu>

      {/* ---------- Ilustrasi pembagian ---------- */}
      <Kartu>
        <JudulKartu icon={<Candy className="h-6 w-6 text-pink-500" />}>
          Bayangkan Seperti Ini...
        </JudulKartu>
        <div className="space-y-4 p-5 sm:p-6">
          <p className="text-[15px] font-semibold leading-relaxed text-navy-800">
            Kamu punya <b>12 permen cokelat</b> dan <b>18 permen stroberi</b>. Kamu ingin membagikannya ke
            beberapa kantong supaya setiap kantong berisi jumlah yang sama dari tiap jenis. Berapa kantong
            terbanyak? Jawabannya adalah FPB dari 12 dan 18, yaitu <b>6 kantong</b>!
          </p>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring", stiffness: 260, damping: 16 }}
                className="rounded-2xl border-[3px] border-pink-200 bg-pink-50 p-2.5 text-center"
              >
                <p className="mb-1.5 font-display text-xs font-extrabold text-pink-600">Kantong {i + 1}</p>
                <div className="mb-1 flex justify-center gap-1">
                  {Array.from({ length: 2 }).map((_, j) => (
                    <span key={j} className="h-3.5 w-3.5 rounded-full bg-amber-700 ring-2 ring-amber-900/30" />
                  ))}
                </div>
                <div className="flex justify-center gap-1">
                  {Array.from({ length: 3 }).map((_, j) => (
                    <span key={j} className="h-3.5 w-3.5 rounded-full bg-pink-400 ring-2 ring-pink-500/40" />
                  ))}
                </div>
                <p className="mt-1.5 text-[10px] font-bold text-navy-700">2 cokelat + 3 stroberi</p>
              </motion.div>
            ))}
          </div>
          <p className="text-sm font-semibold text-navy-700">
            12 permen cokelat : 6 kantong = 2 per kantong. 18 permen stroberi : 6 kantong = 3 per kantong.
            Tidak ada sisa — itulah keajaiban FPB!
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
            <li>FPB selalu sama atau lebih kecil dari bilangan aslinya.</li>
            <li>Kata kunci FPB: <i>faktor</i> → kita <b>membagi</b> bilangan menjadi bagian-bagian.</li>
            <li>FPB biasa dipakai untuk soal pembagian sama banyak dan ukuran potongan terbesar.</li>
          </ul>
          <div className="mt-3 flex items-center gap-2">
            <Play className="h-4 w-4 text-navy-800" />
            <p className="text-sm font-extrabold text-navy-900">Coba langsung di tab Simulasi FPB — lebih seru kalau kamu yang mencoba!</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
