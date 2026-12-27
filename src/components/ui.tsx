import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Lock, Star } from "lucide-react";
import { cn } from "../utils/cn";

// =============================================
// Komponen UI bersama
// =============================================

// ---------- Kartu ----------
export function Kartu({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-[26px] border-4 border-white bg-white/95 shadow-[0_14px_34px_rgba(20,55,122,0.16)]", className)}>
      {children}
    </div>
  );
}

// ---------- Judul bagian di dalam kartu ----------
export function JudulKartu({ icon, children, className }: { icon?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5 border-b-[3px] border-dashed border-sky-brand-100 px-5 py-4 sm:px-6", className)}>
      {icon && <span className="text-sky-brand-600">{icon}</span>}
      <h3 className="font-display text-lg font-bold text-navy-800 sm:text-xl">{children}</h3>
    </div>
  );
}

// ---------- Tombol tebal ala game ----------
type WarnaTombol = "biru" | "hijau" | "oranye" | "merahMuda" | "kuning" | "ungu" | "putih" | "merah";

const gayaTombol: Record<WarnaTombol, string> = {
  biru: "bg-sky-brand-600 text-white shadow-[0_5px_0_#1448a8]",
  hijau: "bg-emerald-500 text-white shadow-[0_5px_0_#15803d]",
  oranye: "bg-orange-500 text-white shadow-[0_5px_0_#c2410c]",
  merahMuda: "bg-pink-500 text-white shadow-[0_5px_0_#be185d]",
  kuning: "bg-sun-400 text-navy-900 shadow-[0_5px_0_#c78d00]",
  ungu: "bg-violet-600 text-white shadow-[0_5px_0_#5b21b6]",
  putih: "bg-white text-sky-brand-700 border-[3px] border-sky-brand-200 shadow-[0_5px_0_#bfdcf8]",
  merah: "bg-rose-500 text-white shadow-[0_5px_0_#be123c]",
};

export function Tombol({
  children,
  onClick,
  warna = "biru",
  className,
  disabled,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  warna?: WarnaTombol;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 py-3 font-display text-base font-bold transition-all duration-150",
        "hover:-translate-y-0.5 hover:brightness-105 active:translate-y-1 active:shadow-none",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0",
        gayaTombol[warna],
        className
      )}
    >
      {children}
    </button>
  );
}

// ---------- Chip angka ----------
export function ChipAngka({
  nilai,
  sorot = "tidak", // tidak | sama | terpilih
  kecil,
}: {
  nilai: number | string;
  sorot?: "tidak" | "sama" | "terpilih";
  kecil?: boolean;
}) {
  return (
    <motion.span
      layout
      className={cn(
        "inline-flex items-center justify-center rounded-xl border-[3px] font-display font-bold chip-pop",
        kecil ? "min-w-9 px-1.5 py-1 text-sm" : "min-w-11 px-2 py-1.5 text-base",
        sorot === "terpilih" && "border-sun-500 bg-sun-400 text-navy-900 scale-110 shadow-[0_4px_0_#c78d00]",
        sorot === "sama" && "border-emerald-500 bg-emerald-400 text-white shadow-[0_4px_0_#15803d]",
        sorot === "tidak" && "border-sky-brand-200 bg-sky-brand-50 text-navy-800"
      )}
    >
      {nilai}
    </motion.span>
  );
}

// ---------- Langkah pembahasan bernomor ----------
export function DaftarLangkah({ langkah, warna = "biru" }: { langkah: string[]; warna?: "biru" | "hijau" | "oranye" }) {
  const warnaBg = {
    biru: "bg-sky-brand-600",
    hijau: "bg-emerald-500",
    oranye: "bg-orange-500",
  }[warna];
  return (
    <ol className="space-y-2.5">
      {langkah.map((teks, i) => (
        <motion.li
          key={i}
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.12, duration: 0.35 }}
          className="flex items-start gap-3"
        >
          <span className={cn("mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold text-white", warnaBg)}>
            {i + 1}
          </span>
          <p className="text-[15px] font-semibold leading-relaxed text-navy-800">{teks}</p>
        </motion.li>
      ))}
    </ol>
  );
}

// ---------- Bar progres ----------
export function BarProgres({ persen, className, warna = "hijau" }: { persen: number; className?: string; warna?: "hijau" | "biru" | "kuning" }) {
  const warnaBg = {
    hijau: "from-emerald-400 to-emerald-600",
    biru: "from-sky-brand-400 to-sky-brand-600",
    kuning: "from-sun-300 to-sun-500",
  }[warna];
  return (
    <div className={cn("h-5 w-full overflow-hidden rounded-full border-[3px] border-white bg-sky-brand-100 shadow-inner", className)}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, Math.max(0, persen))}%` }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className={cn("h-full rounded-full bg-gradient-to-b", warnaBg)}
      />
    </div>
  );
}

// ---------- Badge penghargaan ----------
export function BadgeHexagon({ nama, terbuka, warna }: { nama: string; terbuka: boolean; warna: "kuning" | "hijau" | "ungu" }) {
  const gradien = {
    kuning: "from-amber-300 via-sun-400 to-amber-500",
    hijau: "from-lime-300 via-emerald-400 to-emerald-600",
    ungu: "from-violet-300 via-violet-500 to-purple-700",
  }[warna];
  return (
    <div className="flex w-24 flex-col items-center gap-1.5">
      <div
        className={cn(
          "relative flex h-[74px] w-[68px] items-center justify-center transition-all",
          !terbuka && "grayscale"
        )}
        style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
      >
        <div className={cn("flex h-full w-full items-center justify-center bg-gradient-to-b", terbuka ? gradien : "from-slate-300 via-slate-400 to-slate-500")}>
          <div
            className="flex h-[62px] w-[56px] items-center justify-center bg-white/25"
            style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
          >
            {terbuka ? (
              <Star className="h-8 w-8 fill-white text-white drop-shadow" />
            ) : (
              <Lock className="h-7 w-7 text-white" />
            )}
          </div>
        </div>
      </div>
      <span className={cn("text-center font-display text-[11px] font-bold leading-tight", terbuka ? "text-navy-800" : "text-slate-400")}>
        {nama}
      </span>
    </div>
  );
}

// ---------- Bintang kecil ----------
export function IkonBintang({ className }: { className?: string }) {
  return <Star className={cn("h-5 w-5 fill-sun-400 text-sun-500", className)} />;
}

// ---------- Pembungkus halaman ----------
export function Halaman({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn("mx-auto w-full max-w-7xl px-4 pb-16 pt-6 sm:px-6", className)}
    >
      {children}
    </motion.main>
  );
}

// ---------- Tag kategori kecil ----------
export function Tag({ children, warna = "biru" }: { children: ReactNode; warna?: "biru" | "kuning" | "hijau" | "merahMuda" | "oranye" | "ungu" }) {
  const gaya = {
    biru: "bg-sky-brand-100 text-sky-brand-700 border-sky-brand-300",
    kuning: "bg-amber-100 text-amber-700 border-sun-400",
    hijau: "bg-emerald-100 text-emerald-700 border-emerald-300",
    merahMuda: "bg-pink-100 text-pink-700 border-pink-300",
    oranye: "bg-orange-100 text-orange-700 border-orange-300",
    ungu: "bg-violet-100 text-violet-700 border-violet-300",
  }[warna];
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border-2 px-3 py-1 font-display text-xs font-bold", gaya)}>
      {children}
    </span>
  );
}
