import { motion } from "framer-motion";
import {
  BookOpen,
  Database,
  Gamepad2,
  Heart,
  Info,
  Monitor,
  MousePointerClick,
  Smartphone,
  Star,
  Trophy,
} from "lucide-react";
import { Halaman, JudulKartu, Kartu, Tombol } from "./ui";
import type { HalamanId } from "../types";

export default function TentangPage({ pindah }: { pindah: (h: HalamanId) => void }) {
  return (
    <Halaman className="space-y-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="title-outline font-display text-4xl font-extrabold sm:text-5xl">Tentang Aplikasi</h1>
        <p className="max-w-xl text-[15px] font-bold text-navy-700">
          Kenalan lebih dekat dengan Petualangan Matematika KPK &amp; FPB!
        </p>
      </div>

      <div className="mx-auto grid max-w-4xl gap-4 lg:grid-cols-[300px_1fr]">
        {/* Maskot */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <Kartu className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
            <img src={`${import.meta.env.BASE_URL}images/maskot.webp`} alt="Maskot kalkulator ceria" className="floaty w-44 rounded-[24px] border-4 border-sky-brand-100" />
            <p className="font-display text-lg font-extrabold text-navy-800">Halo, aku Kalku!</p>
            <p className="text-sm font-bold text-navy-700">
              Maskot yang akan menemanimu berpetualang di dunia KPK dan FPB.
            </p>
          </Kartu>
        </motion.div>

        {/* Deskripsi */}
        <div className="space-y-4">
          <Kartu>
            <JudulKartu icon={<Info className="h-6 w-6" />}>Apa ini?</JudulKartu>
            <div className="space-y-3 p-5 text-[15px] font-semibold leading-relaxed text-navy-800 sm:p-6">
              <p>
                <b>Petualangan Matematika: KPK &amp; FPB</b> adalah aplikasi pembelajaran interaktif untuk siswa
                kelas 6 SD. Aplikasi ini membantu kamu memahami konsep <b>KPK</b> (Kelipatan Persekutuan Terkecil)
                dan <b>FPB</b> (Faktor Persekutuan Terbesar) dengan cara yang mudah, visual, dan menyenangkan.
              </p>
              <p>
                Kamu bisa belajar mandiri tanpa bantuan guru: baca materi dengan bahasa sederhana, coba simulasi
                dengan angka pilihanmu sendiri, lihat contoh dalam kehidupan sehari-hari, kerjakan latihan, lalu
                uji kemampuanmu di kuis evaluasi!
              </p>
            </div>
          </Kartu>

          <Kartu>
            <JudulKartu icon={<Gamepad2 className="h-6 w-6" />}>Fitur-Fitur Seru</JudulKartu>
            <div className="grid gap-2.5 p-5 sm:grid-cols-2 sm:p-6">
              {[
                { ikon: BookOpen, teks: "Materi lengkap dengan animasi langkah demi langkah" },
                { ikon: Monitor, teks: "Simulasi KPK & FPB dengan garis bilangan dan pohon faktor" },
                { ikon: MousePointerClick, teks: "Latihan 25 soal interaktif dengan pembahasan" },
                { ikon: Trophy, teks: "Kuis evaluasi 15 soal dengan penilaian otomatis" },
                { ikon: Star, teks: "Bintang dan badge penghargaan yang bisa dikumpulkan" },
                { ikon: Database, teks: "Progres tersimpan otomatis di perangkatmu" },
              ].map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-3 rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 px-4 py-3"
                >
                  <f.ikon className="h-6 w-6 shrink-0 text-sky-brand-600" />
                  <p className="text-[13px] font-extrabold text-navy-800">{f.teks}</p>
                </motion.div>
              ))}
            </div>
          </Kartu>
        </div>
      </div>

      {/* Responsif */}
      <Kartu className="mx-auto max-w-4xl">
        <div className="flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:text-left">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-brand-100">
            <Smartphone className="h-8 w-8 text-sky-brand-600" />
          </span>
          <div>
            <p className="font-display text-lg font-extrabold text-navy-800">Bisa dibuka di mana saja!</p>
            <p className="text-sm font-bold text-navy-700">
              Aplikasi ini responsif — nyaman dibuka di laptop, tablet, maupun smartphone.
              Cukup dengan browser, tanpa perlu instal aplikasi apa pun.
            </p>
          </div>
          <Tombol warna="biru" className="shrink-0 sm:ml-auto" onClick={() => pindah("materi")}>
            Mulai Belajar
          </Tombol>
        </div>
      </Kartu>

      {/* Kredit */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="mx-auto max-w-4xl rounded-[26px] border-4 border-white bg-gradient-to-r from-navy-800 to-navy-700 p-6 text-center shadow-[0_14px_30px_rgba(15,45,92,0.35)]"
      >
        <p className="text-sm font-bold text-sky-brand-200">Aplikasi ini dibuat dengan penuh semangat oleh</p>
        <p className="mt-1 flex items-center justify-center gap-2 font-display text-2xl font-extrabold text-sun-400 sm:text-3xl">
          Wiyanto Abu Hanif
          <Heart className="h-6 w-6 fill-rose-400 text-rose-400" />
        </p>
        <p className="mt-1 text-sm font-bold text-sky-brand-200">
          Untuk adik-adik hebat kelas 6 SD di seluruh Indonesia. Semangat belajar!
        </p>
      </motion.div>
    </Halaman>
  );
}
