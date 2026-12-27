import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Circle,
  Monitor,
  Pencil,
  RotateCcw,
  Star,
  Trophy,
} from "lucide-react";
import { BadgeHexagon, BarProgres, Halaman, JudulKartu, Kartu, Tombol } from "./ui";
import { useProgres } from "../store/progress";
import type { HalamanId } from "../types";
import { cn } from "../utils/cn";

export default function ProgresPage({ pindah }: { pindah: (h: HalamanId) => void }) {
  const { state, persenProgres, badge, reset } = useProgres();
  const [konfirmasi, setKonfirmasi] = useState(false);

  const aktivitas: { label: string; selesai: boolean; ikon: typeof BookOpen }[] = [
    { label: "Membaca Materi KPK", selesai: state.kunjungan.materiKPK, ikon: BookOpen },
    { label: "Membaca Materi FPB", selesai: state.kunjungan.materiFPB, ikon: BookOpen },
    { label: "Melihat Contoh di Kehidupan Nyata", selesai: state.kunjungan.kehidupan, ikon: BookOpen },
    { label: "Mempelajari Perbedaan KPK & FPB", selesai: state.kunjungan.perbedaan, ikon: BookOpen },
    { label: "Mempelajari Trik Petak Sawah", selesai: state.kunjungan.trik, ikon: BookOpen },
    { label: "Mencoba Simulasi KPK", selesai: state.simulasi.kpk > 0, ikon: Monitor },
    { label: "Mencoba Simulasi FPB", selesai: state.simulasi.fpb > 0, ikon: Monitor },
    { label: "Menyelesaikan Latihan KPK", selesai: state.latihan.kpk.selesai, ikon: Pencil },
    { label: "Menyelesaikan Latihan FPB", selesai: state.latihan.fpb.selesai, ikon: Pencil },
    { label: "Menyelesaikan Latihan Soal Cerita", selesai: state.latihan.cerita.selesai, ikon: Pencil },
    { label: "Mengerjakan Kuis Evaluasi", selesai: state.kuis.percobaan > 0, ikon: Trophy },
  ];

  return (
    <Halaman className="space-y-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="title-outline font-display text-4xl font-extrabold sm:text-5xl">Progres Belajarku</h1>
        <p className="max-w-xl text-[15px] font-bold text-navy-700">
          Lihat seberapa jauh petualanganmu. Semua progres tersimpan otomatis di perangkatmu!
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* ---------- Ringkasan ---------- */}
        <Kartu>
          <JudulKartu icon={<BarChart3 className="h-6 w-6" />}>Ringkasan</JudulKartu>
          <div className="space-y-5 p-5 sm:p-6">
            <div>
              <div className="mb-2 flex items-end justify-between">
                <span className="text-sm font-bold text-navy-700">Perkembangan keseluruhan:</span>
                <span className="font-display text-4xl font-extrabold text-sky-brand-600">{persenProgres}%</span>
              </div>
              <BarProgres persen={persenProgres} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border-[3px] border-amber-300 bg-amber-50 p-4 text-center">
                <Star className="mx-auto h-8 w-8 fill-sun-400 text-sun-500" />
                <p className="mt-1 font-display text-3xl font-extrabold text-navy-800">{state.bintang}</p>
                <p className="text-xs font-bold text-navy-700">Bintang Terkumpul</p>
              </div>
              <div className="rounded-2xl border-[3px] border-violet-300 bg-violet-50 p-4 text-center">
                <Trophy className="mx-auto h-8 w-8 text-violet-500" />
                <p className="mt-1 font-display text-3xl font-extrabold text-navy-800">
                  {state.kuis.nilaiTerbaik ?? "—"}
                </p>
                <p className="text-xs font-bold text-navy-700">Nilai Kuis Terbaik</p>
              </div>
            </div>

            <div className="space-y-2 text-sm font-bold text-navy-700">
              <p className="flex justify-between rounded-xl bg-sky-brand-50 px-4 py-2.5">
                <span>Simulasi KPK dicoba</span>
                <span className="text-sky-brand-600">{state.simulasi.kpk}×</span>
              </p>
              <p className="flex justify-between rounded-xl bg-emerald-50 px-4 py-2.5">
                <span>Simulasi FPB dicoba</span>
                <span className="text-emerald-600">{state.simulasi.fpb}×</span>
              </p>
              <p className="flex justify-between rounded-xl bg-orange-50 px-4 py-2.5">
                <span>Kuis dikerjakan</span>
                <span className="text-orange-600">{state.kuis.percobaan}×</span>
              </p>
            </div>
          </div>
        </Kartu>

        {/* ---------- Badge ---------- */}
        <Kartu>
          <JudulKartu icon={<Trophy className="h-6 w-6 text-amber-500" />}>Koleksi Badge</JudulKartu>
          <div className="flex flex-wrap items-start justify-center gap-5 p-5 sm:justify-around sm:p-6">
            <BadgeHexagon nama="Jago KPK" terbuka={badge.jagoKPK} warna="kuning" />
            <BadgeHexagon nama="Jago FPB" terbuka={badge.jagoFPB} warna="hijau" />
            <BadgeHexagon nama="Master Matematika" terbuka={badge.master} warna="ungu" />
          </div>
          <div className="space-y-2 px-5 pb-5 text-[13px] font-bold text-navy-700 sm:px-6">
            <p className="rounded-xl bg-amber-50 px-4 py-2">Jago KPK: benar minimal 8 soal di Latihan KPK</p>
            <p className="rounded-xl bg-emerald-50 px-4 py-2">Jago FPB: benar minimal 8 soal di Latihan FPB</p>
            <p className="rounded-xl bg-violet-50 px-4 py-2">Master Matematika: raih nilai kuis 90 atau lebih</p>
          </div>
        </Kartu>
      </div>

      {/* ---------- Hasil latihan per kategori ---------- */}
      <Kartu>
        <JudulKartu icon={<Pencil className="h-6 w-6" />}>Hasil Latihan</JudulKartu>
        <div className="grid gap-3 p-5 sm:grid-cols-3 sm:p-6">
          {(
            [
              { label: "Latihan KPK", data: state.latihan.kpk, warna: "text-sky-brand-600", bg: "bg-sky-brand-50 border-sky-brand-200" },
              { label: "Latihan FPB", data: state.latihan.fpb, warna: "text-emerald-600", bg: "bg-emerald-50 border-emerald-200" },
              { label: "Soal Cerita", data: state.latihan.cerita, warna: "text-orange-600", bg: "bg-orange-50 border-orange-200" },
            ] as const
          ).map((l) => (
            <div key={l.label} className={cn("rounded-2xl border-[3px] p-4 text-center", l.bg)}>
              <p className="font-display text-base font-extrabold text-navy-800">{l.label}</p>
              {l.data.selesai ? (
                <>
                  <p className={cn("mt-1 font-display text-3xl font-extrabold", l.warna)}>
                    {l.data.benar}/{l.data.total}
                  </p>
                  <p className="text-xs font-bold text-navy-700">jawaban benar</p>
                  <BarProgres persen={(l.data.benar / Math.max(l.data.total, 1)) * 100} className="mt-2 !h-3" />
                </>
              ) : (
                <p className="mt-2 text-sm font-bold text-navy-700">Belum dikerjakan</p>
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-center pb-5">
          <Tombol warna="oranye" onClick={() => pindah("latihan")}>
            Kerjakan Latihan Sekarang
          </Tombol>
        </div>
      </Kartu>

      {/* ---------- Daftar aktivitas ---------- */}
      <Kartu>
        <JudulKartu icon={<CheckCircle2 className="h-6 w-6 text-emerald-500" />}>Daftar Petualangan</JudulKartu>
        <div className="grid gap-2 p-5 sm:grid-cols-2 sm:p-6">
          {aktivitas.map((a) => (
            <div
              key={a.label}
              className={cn(
                "flex items-center gap-3 rounded-2xl border-[3px] px-4 py-3",
                a.selesai ? "border-emerald-300 bg-emerald-50" : "border-sky-brand-100 bg-sky-brand-50/60"
              )}
            >
              {a.selesai ? (
                <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-500" />
              ) : (
                <Circle className="h-6 w-6 shrink-0 text-sky-brand-300" />
              )}
              <p className={cn("text-sm font-extrabold", a.selesai ? "text-emerald-700" : "text-navy-700")}>{a.label}</p>
              {a.selesai && <Star className="ml-auto h-4 w-4 shrink-0 fill-sun-400 text-sun-500" />}
            </div>
          ))}
        </div>
      </Kartu>

      {/* ---------- Reset ---------- */}
      <div className="flex justify-center">
        <button
          onClick={() => setKonfirmasi(true)}
          className="flex cursor-pointer items-center gap-2 rounded-2xl border-[3px] border-rose-200 bg-white px-5 py-2.5 font-display text-sm font-extrabold text-rose-500 transition-all hover:border-rose-400 hover:bg-rose-50"
        >
          <RotateCcw className="h-4 w-4" />
          Atur Ulang Semua Progres
        </button>
      </div>

      {/* Modal konfirmasi reset */}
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
              <AlertTriangle className="mx-auto h-12 w-12 text-rose-500" />
              <h3 className="mt-2 font-display text-2xl font-extrabold text-navy-800">Yakin mau mengulang dari awal?</h3>
              <p className="mt-2 text-sm font-bold text-navy-700">
                Semua bintang, badge, dan nilai kuis akan dihapus permanen dari perangkat ini.
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <Tombol warna="putih" onClick={() => setKonfirmasi(false)}>
                  Batal
                </Tombol>
                <Tombol warna="merah" onClick={() => { reset(); setKonfirmasi(false); }}>
                  Ya, Hapus Semua
                </Tombol>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Halaman>
  );
}
