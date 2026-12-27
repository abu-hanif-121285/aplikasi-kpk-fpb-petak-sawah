import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  BookOpen,
  Calculator,
  GraduationCap,
  Home,
  Info,
  Menu,
  Monitor,
  Pencil,
  Trophy,
  User,
  X,
} from "lucide-react";
import { cn } from "../utils/cn";
import type { HalamanId } from "../types";

const NAVIGASI: { id: HalamanId; label: string; ikon: typeof Home }[] = [
  { id: "beranda", label: "Beranda", ikon: Home },
  { id: "materi", label: "Materi", ikon: BookOpen },
  { id: "simulasi", label: "Simulasi", ikon: Monitor },
  { id: "latihan", label: "Latihan", ikon: Pencil },
  { id: "kuis", label: "Kuis", ikon: Trophy },
  { id: "progres", label: "Progres", ikon: BarChart3 },
  { id: "tentang", label: "Tentang", ikon: Info },
];

export default function Header({
  halaman,
  pindah,
}: {
  halaman: HalamanId;
  pindah: (h: HalamanId) => void;
}) {
  const [buka, setBuka] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-sky-brand-200 bg-white/95 shadow-[0_6px_20px_rgba(20,55,122,0.12)] backdrop-blur">
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center gap-3 px-4 sm:px-6">
        {/* Logo */}
        <button
          onClick={() => pindah("beranda")}
          className="flex shrink-0 cursor-pointer items-center gap-2.5 text-left"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border-[3px] border-navy-800 bg-sky-brand-500 shadow-[0_3px_0_#1448a8]">
            <Calculator className="h-6 w-6 text-white" strokeWidth={2.4} />
          </span>
          <span className="hidden leading-[1.05] min-[420px]:block">
            <span className="block font-display text-[15px] font-bold text-navy-800">
              Petualangan Matematika
            </span>
            <span className="block font-display text-lg font-extrabold text-sun-500 drop-shadow-[0_2px_0_rgba(20,55,122,0.25)]">
              KPK &amp; FPB
            </span>
          </span>
        </button>

        {/* Badge kelas */}
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-navy-800 px-3.5 py-1.5 font-display text-xs font-bold text-white md:inline-flex">
          <GraduationCap className="h-4 w-4" />
          Kelas 6 SD
        </span>

        {/* Navigasi desktop */}
        <nav className="ml-auto hidden items-center gap-1 lg:flex">
          {NAVIGASI.map(({ id, label, ikon: Ikon }) => (
            <button
              key={id}
              onClick={() => pindah(id)}
              className={cn(
                "flex cursor-pointer flex-col items-center gap-0.5 rounded-2xl px-3 py-1.5 transition-all hover:bg-sky-brand-50",
                halaman === id && "bg-sky-brand-100 shadow-[inset_0_0_0_2px_#7cc4ff]"
              )}
            >
              <Ikon className={cn("h-5 w-5", halaman === id ? "text-sky-brand-600" : "text-navy-700")} strokeWidth={2.3} />
              <span className={cn("font-display text-[11px] font-bold", halaman === id ? "text-sky-brand-700" : "text-navy-700")}>
                {label}
              </span>
            </button>
          ))}
        </nav>

        {/* Badge siswa */}
        <span className="ml-auto flex shrink-0 items-center gap-2 rounded-full border-[3px] border-sky-brand-200 bg-sky-brand-50 py-1 pl-1 pr-3 lg:ml-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-brand-600">
            <User className="h-5 w-5 text-white" />
          </span>
          <span className="hidden font-display text-sm font-bold text-navy-800 sm:block">Siswa</span>
        </span>

        {/* Tombol menu mobile */}
        <button
          onClick={() => setBuka((b) => !b)}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl border-[3px] border-sky-brand-200 bg-white text-navy-800 lg:hidden"
          aria-label="Menu"
        >
          {buka ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {buka && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t-[3px] border-sky-brand-100 bg-white lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-3">
              {NAVIGASI.map(({ id, label, ikon: Ikon }) => (
                <button
                  key={id}
                  onClick={() => {
                    pindah(id);
                    setBuka(false);
                  }}
                  className={cn(
                    "flex cursor-pointer items-center gap-2.5 rounded-2xl border-[3px] px-4 py-3 font-display text-sm font-bold transition-all",
                    halaman === id
                      ? "border-sky-brand-500 bg-sky-brand-100 text-sky-brand-700"
                      : "border-sky-brand-100 bg-sky-brand-50 text-navy-800 hover:border-sky-brand-300"
                  )}
                >
                  <Ikon className="h-5 w-5" />
                  {label}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
