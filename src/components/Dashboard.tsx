import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Lightbulb,
  Monitor,
  Pencil,
  PlayCircle,
  Target,
  Trophy,
} from "lucide-react";
import { BadgeHexagon, BarProgres, Halaman, IkonBintang, JudulKartu, Kartu, Tombol } from "./ui";
import { useProgres } from "../store/progress";
import type { HalamanId, TabMateri, TabSimulasi } from "../types";

interface Props {
  pindah: (h: HalamanId, opsi?: { tabMateri?: TabMateri; tabSimulasi?: TabSimulasi }) => void;
}

const MENU_MATERI: { label: string; tab: TabMateri }[] = [
  { label: "Apa itu KPK?", tab: "kpk" },
  { label: "Cara Mencari KPK", tab: "kpk" },
  { label: "Apa itu FPB?", tab: "fpb" },
  { label: "Cara Mencari FPB", tab: "fpb" },
  { label: "Contoh Soal & Kehidupan Nyata", tab: "kehidupan" },
  { label: "Perbedaan KPK dan FPB", tab: "perbedaan" },
  { label: "Trik Petak Sawah", tab: "trik" },
];

export default function Dashboard({ pindah }: Props) {
  const { persenProgres, badge, state } = useProgres();

  return (
    <Halaman className="space-y-6">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden rounded-[32px] border-4 border-white bg-gradient-to-br from-sky-brand-400 via-sky-brand-500 to-sky-brand-600 shadow-[0_18px_40px_rgba(20,55,122,0.25)]">
        {/* awan dekoratif */}
        <div className="cloud left-[8%] top-6 h-8 w-24" style={{ animationDelay: "0s" }} />
        <div className="cloud right-[12%] top-10 h-6 w-20" style={{ animationDelay: "2s" }} />
        <div className="cloud bottom-8 left-[35%] h-5 w-16 opacity-60" style={{ animationDelay: "4s" }} />

        <div className="relative grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_1.15fr] lg:p-10">
          {/* Ilustrasi */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="order-2 lg:order-1"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/hero-kids.webp`}
              alt="Anak-anak sedang belajar matematika dengan gembira"
              className="floaty mx-auto w-full max-w-md rounded-[24px] border-4 border-white/70 shadow-[0_16px_30px_rgba(15,45,92,0.35)]"
            />
          </motion.div>

          {/* Teks */}
          <div className="order-1 text-center lg:order-2">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display text-4xl font-extrabold leading-[1.05] text-white drop-shadow-[0_4px_0_rgba(15,45,92,0.35)] sm:text-5xl xl:text-6xl"
            >
              Yuk, Taklukkan
              <span className="block text-sun-400">KPK &amp; FPB!</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mx-auto mt-4 inline-block -rotate-1 rounded-2xl bg-sun-400 px-5 py-2.5 shadow-[0_5px_0_#c78d00]"
            >
              <p className="font-display text-base font-extrabold text-navy-900 sm:text-lg">
                Belajar Matematika Jadi Mudah dan Menyenangkan
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mx-auto mt-5 grid max-w-md grid-cols-1 gap-3 text-left sm:grid-cols-2"
            >
              <div className="rounded-2xl border-[3px] border-white/40 bg-navy-900/40 p-3.5 backdrop-blur-sm">
                <p className="font-display text-sm font-extrabold text-sun-300">KPK</p>
                <p className="text-xs font-bold text-white">Kelipatan Persekutuan Terkecil</p>
              </div>
              <div className="rounded-2xl border-[3px] border-white/40 bg-navy-900/40 p-3.5 backdrop-blur-sm">
                <p className="font-display text-sm font-extrabold text-sun-300">FPB</p>
                <p className="text-xs font-bold text-white">Faktor Persekutuan Terbesar</p>
              </div>
            </motion.div>
          </div>
        </div>

        <Lightbulb className="wiggle absolute right-6 top-5 hidden h-10 w-10 fill-sun-400 text-sun-300 drop-shadow-lg sm:block" />
      </section>

      {/* ================= TOMBOL MENU UTAMA ================= */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: "Mulai Belajar",
            sub: "Pelajari materi KPK dan FPB",
            ikon: BookOpen,
            warna: "from-sky-brand-500 to-sky-brand-700",
            bayangan: "shadow-[0_8px_0_#1448a8]",
            aksi: () => pindah("materi", { tabMateri: "kpk" }),
          },
          {
            label: "Simulasi",
            sub: "Coba langsung perhitungan KPK & FPB",
            ikon: Monitor,
            warna: "from-emerald-400 to-emerald-600",
            bayangan: "shadow-[0_8px_0_#15803d]",
            aksi: () => pindah("simulasi", { tabSimulasi: "kpk" }),
          },
          {
            label: "Latihan Soal",
            sub: "Asah pemahamanmu dengan berbagai soal",
            ikon: ClipboardList,
            warna: "from-orange-400 to-orange-600",
            bayangan: "shadow-[0_8px_0_#c2410c]",
            aksi: () => pindah("latihan"),
          },
          {
            label: "Kuis",
            sub: "Uji kemampuanmu dan raih nilai terbaik",
            ikon: Trophy,
            warna: "from-pink-400 to-pink-600",
            bayangan: "shadow-[0_8px_0_#be185d]",
            aksi: () => pindah("kuis"),
          },
        ].map((m, i) => (
          <motion.button
            key={m.label}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
            whileHover={{ y: -6, rotate: i % 2 === 0 ? -0.7 : 0.7 }}
            whileTap={{ scale: 0.97 }}
            onClick={m.aksi}
            className={`group cursor-pointer rounded-[26px] border-4 border-white bg-gradient-to-b p-5 text-left text-white ${m.warna} ${m.bayangan} transition-all`}
          >
            <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/25">
              <m.ikon className="h-7 w-7" strokeWidth={2.2} />
            </span>
            <span className="flex items-center gap-1.5 font-display text-xl font-extrabold leading-tight">
              {m.label}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-1 block text-[13px] font-bold leading-snug text-white/90">{m.sub}</span>
          </motion.button>
        ))}
      </section>

      {/* ================= PROGRES & PENCAPAIAN ================= */}
      <section className="grid gap-4 lg:grid-cols-2">
        <Kartu>
          <JudulKartu icon={<BarChart3 className="h-6 w-6" />}>Progres Belajar</JudulKartu>
          <div className="p-5 sm:p-6">
            <div className="mb-2 flex items-end justify-between">
              <span className="text-sm font-bold text-navy-700">Perkembanganmu:</span>
              <span className="font-display text-3xl font-extrabold text-sky-brand-600">{persenProgres}%</span>
            </div>
            <BarProgres persen={persenProgres} />
            <p className="mt-3 text-sm font-semibold text-navy-700">
              {persenProgres === 100
                ? "Luar biasa! Semua petualangan sudah kamu selesaikan!"
                : persenProgres >= 50
                ? "Hebat, sudah setengah jalan! Terus semangat!"
                : "Ayo mulai petualanganmu: baca materi, coba simulasi, lalu kerjakan latihan!"}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Tombol warna="biru" onClick={() => pindah("progres")}>
                Lihat Progres Lengkap
              </Tombol>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1.5 font-display text-sm font-extrabold text-amber-700">
                <IkonBintang className="h-4 w-4" /> {state.bintang} Bintang
              </span>
            </div>
          </div>
        </Kartu>

        <Kartu>
          <JudulKartu icon={<Trophy className="h-6 w-6 text-amber-500" />}>Pencapaian</JudulKartu>
          <div className="flex flex-wrap items-start justify-center gap-4 p-5 sm:justify-around sm:p-6">
            <BadgeHexagon nama="Jago KPK" terbuka={badge.jagoKPK} warna="kuning" />
            <BadgeHexagon nama="Jago FPB" terbuka={badge.jagoFPB} warna="hijau" />
            <BadgeHexagon nama="Master Matematika" terbuka={badge.master} warna="ungu" />
          </div>
          <p className="px-5 pb-5 text-center text-sm font-semibold text-navy-700">
            Kumpulkan semua badge dengan menyelesaikan latihan dan kuis!
          </p>
        </Kartu>
      </section>

      {/* ================= 4 KARTU FITUR ================= */}
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {/* Materi */}
        <Kartu className="flex flex-col">
          <JudulKartu icon={<BookOpen className="h-6 w-6" />}>Materi Pembelajaran</JudulKartu>
          <div className="flex flex-1 flex-col gap-1.5 p-4">
            {MENU_MATERI.map((m) => (
              <button
                key={m.label}
                onClick={() => pindah("materi", { tabMateri: m.tab })}
                className="flex cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm font-bold text-navy-800 transition-colors hover:bg-sky-brand-50"
              >
                <PlayCircle className="h-5 w-5 shrink-0 text-sky-brand-500" />
                {m.label}
              </button>
            ))}
          </div>
        </Kartu>

        {/* Simulasi KPK mini */}
        <Kartu className="flex flex-col">
          <JudulKartu icon={<Monitor className="h-6 w-6" />}>Simulasi KPK</JudulKartu>
          <div className="flex flex-1 flex-col p-4">
            <p className="text-sm font-bold text-navy-700">Masukkan dua bilangan:</p>
            <div className="mt-2 flex items-center gap-2">
              <span className="flex h-10 w-12 items-center justify-center rounded-xl border-[3px] border-sky-brand-200 bg-white font-display text-lg font-extrabold text-navy-800">6</span>
              <span className="text-sm font-bold text-navy-700">dan</span>
              <span className="flex h-10 w-12 items-center justify-center rounded-xl border-[3px] border-sky-brand-200 bg-white font-display text-lg font-extrabold text-navy-800">8</span>
              <Tombol warna="biru" className="!px-3.5 !py-2 !text-sm" onClick={() => pindah("simulasi", { tabSimulasi: "kpk" })}>
                Proses
              </Tombol>
            </div>
            <div className="mt-3 space-y-1.5 text-[13px] font-bold text-navy-800">
              <p>Kelipatan 6: 6, 12, 18, <span className="rounded-md bg-sun-400 px-1.5">24</span>, 30, ...</p>
              <p>Kelipatan 8: 8, 16, <span className="rounded-md bg-sun-400 px-1.5">24</span>, 32, ...</p>
            </div>
            <p className="mt-3 rounded-xl bg-emerald-100 px-3 py-2 text-center font-display text-sm font-extrabold text-emerald-700">
              KPK dari 6 dan 8 adalah 24.
            </p>
            <button onClick={() => pindah("simulasi", { tabSimulasi: "kpk" })} className="mt-3 cursor-pointer text-center font-display text-sm font-extrabold text-sky-brand-600 hover:underline">
              Coba angka lainnya →
            </button>
          </div>
        </Kartu>

        {/* Contoh nyata */}
        <Kartu className="flex flex-col overflow-hidden">
          <JudulKartu icon={<Target className="h-6 w-6 text-rose-500" />}>Contoh Nyata di Kehidupan</JudulKartu>
          <div className="flex flex-1 flex-col p-4">
            <img src={`${import.meta.env.BASE_URL}images/bus.webp`} alt="Dua bus berangkat bersama" className="h-28 w-full rounded-2xl border-[3px] border-sky-brand-100 object-cover" />
            <p className="mt-3 font-display text-sm font-extrabold text-navy-800">Jadwal Bus</p>
            <p className="mt-1 text-[13px] font-semibold leading-snug text-navy-700">
              Bus A tiap 10 menit, Bus B tiap 15 menit. Kapan berangkat bersama lagi?
            </p>
            <p className="mt-2 rounded-xl bg-amber-100 px-3 py-2 text-[13px] font-extrabold text-amber-800">
              KPK dari 10 dan 15 = 30. Mereka berangkat bersama lagi setelah 30 menit!
            </p>
            <button onClick={() => pindah("materi", { tabMateri: "kehidupan" })} className="mt-3 cursor-pointer text-left font-display text-sm font-extrabold text-sky-brand-600 hover:underline">
              Lihat contoh lainnya →
            </button>
          </div>
        </Kartu>

        {/* Kuis cepat */}
        <Kartu className="flex flex-col">
          <JudulKartu icon={<Trophy className="h-6 w-6 text-amber-500" />}>Kuis Cepat</JudulKartu>
          <div className="flex flex-1 flex-col p-4">
            <p className="font-display text-base font-extrabold text-navy-800">Siap menguji kemampuanmu?</p>
            <ul className="mt-3 space-y-2">
              {["15 soal campuran KPK & FPB", "Penilaian otomatis", "Pembahasan lengkap", "Dapatkan badge spesial!"].map((t) => (
                <li key={t} className="flex items-center gap-2 text-[13px] font-bold text-navy-800">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-4">
              <Tombol warna="ungu" className="w-full" onClick={() => pindah("kuis")}>
                Mulai Kuis Sekarang
                <PlayCircle className="h-5 w-5" />
              </Tombol>
              {state.kuis.nilaiTerbaik !== null && (
                <p className="mt-2 text-center text-xs font-bold text-navy-700">
                  Nilai terbaikmu: <span className="text-sky-brand-600">{state.kuis.nilaiTerbaik}</span>
                </p>
              )}
            </div>
          </div>
        </Kartu>
      </section>

      {/* ================= AJAKAN ================= */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center gap-4 rounded-[28px] border-4 border-white bg-gradient-to-r from-sun-300 via-sun-400 to-sun-300 p-6 text-center shadow-[0_14px_30px_rgba(199,141,0,0.3)] sm:p-8"
      >
        <Pencil className="h-9 w-9 text-navy-800" />
        <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Belajar sambil bermain itu lebih seru!
        </h2>
        <p className="max-w-2xl text-sm font-bold text-navy-800 sm:text-base">
          Mulai dari materi, coba simulasi interaktifnya, kerjakan latihan soal, lalu buktikan kemampuanmu di kuis akhir.
          Kumpulkan bintang dan jadilah Master Matematika!
        </p>
        <Tombol warna="biru" onClick={() => pindah("materi", { tabMateri: "kpk" })}>
          Mulai Petualangan
          <ArrowRight className="h-5 w-5" />
        </Tombol>
      </motion.section>
    </Halaman>
  );
}
