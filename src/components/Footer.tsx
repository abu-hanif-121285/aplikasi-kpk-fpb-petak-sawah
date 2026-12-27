import { Calculator, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative mt-4 overflow-hidden bg-navy-800 text-white">
      {/* ombak dekoratif */}
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="block h-10 w-full text-sky-brand-100 sm:h-14">
        <path
          d="M0,32 C240,64 480,0 720,24 C960,48 1200,16 1440,40 L1440,0 L0,0 Z"
          fill="currentColor"
          opacity="0.55"
        />
      </svg>

      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-4 px-4 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-brand-500">
            <Calculator className="h-5 w-5 text-white" />
          </span>
          <div>
            <p className="font-display text-base font-bold">Petualangan Matematika KPK &amp; FPB</p>
            <p className="text-sm font-semibold text-sky-brand-200">Kelas 6 SD • Belajar Jadi Menyenangkan</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-1 sm:items-end">
          <p className="flex items-center gap-1.5 font-display text-base font-bold text-sun-400">
            Created by Wiyanto Abu Hanif
            <Heart className="h-4 w-4 fill-rose-400 text-rose-400" />
          </p>
          <p className="text-xs font-semibold text-sky-brand-200">
            Media pembelajaran interaktif KPK &amp; FPB untuk siswa kelas 6 SD
          </p>
        </div>
      </div>
    </footer>
  );
}
