import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eraser,
  LayoutGrid,
  Lightbulb,
  Play,
  RotateCcw,
  Rocket,
  Sparkles,
} from "lucide-react";
import { DaftarLangkah, JudulKartu, Kartu, Tag, Tombol } from "./ui";
import { fpb, kpk, petakSawah, validasiBilangan } from "../utils/math";
import type { HasilPetak, LangkahPetak } from "../utils/math";
import { cn } from "../utils/cn";

// =============================================
// Trik Petak Sawah: KPK & FPB sekaligus!
// =============================================

/** Membuat kalimat penjelasan untuk satu baris petak sawah */
function narasi(l: LangkahPetak): string {
  if (l.keduanya) {
    return `Angka ${l.pembagi} bisa membagi ${l.aSebelum} dan ${l.bSebelum} sekaligus, menjadi ${l.aSesudah} dan ${l.bSesudah}. Lingkari angka ${l.pembagi} ini!`;
  }
  if (l.aSebelum === 1) {
    return `Kolom kiri sudah 1, jadi langsung diturunkan. ${l.bSebelum} ÷ ${l.pembagi} = ${l.bSesudah}. Jangan lingkari.`;
  }
  if (l.bSebelum === 1) {
    return `Kolom kanan sudah 1, jadi langsung diturunkan. ${l.aSebelum} ÷ ${l.pembagi} = ${l.aSesudah}. Jangan lingkari.`;
  }
  if (l.aSesudah === l.aSebelum) {
    return `Angka ${l.pembagi} tidak bisa membagi ${l.aSebelum} (ada sisa), jadi ${l.aSebelum} diturunkan apa adanya. ${l.bSebelum} ÷ ${l.pembagi} = ${l.bSesudah}. Jangan lingkari.`;
  }
  return `Angka ${l.pembagi} tidak bisa membagi ${l.bSebelum} (ada sisa), jadi ${l.bSebelum} diturunkan apa adanya. ${l.aSebelum} ÷ ${l.pembagi} = ${l.aSesudah}. Jangan lingkari.`;
}

// ---------- Sel angka di dalam petak ----------
function SelPetak({ nilai, tetap }: { nilai: number; tetap: boolean }) {
  return (
    <span className="flex min-h-[52px] flex-col items-center justify-center rounded-xl border-[3px] border-lime-300 bg-white px-2 py-1 font-display text-lg font-extrabold leading-tight text-navy-800">
      {nilai}
      {tetap && <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">tetap</span>}
    </span>
  );
}

// ---------- Tabel petak sawah ----------
function TabelPetak({ a, b, langkah }: { a: number; b: number; langkah: LangkahPetak[] }) {
  return (
    <div className="flex justify-center overflow-x-auto">
      <div className="inline-block min-w-[300px] rounded-2xl border-4 border-lime-600 bg-lime-50 p-3 shadow-[0_6px_0_#4d7c0f]">
        <p className="mb-2 text-center font-display text-xs font-extrabold uppercase tracking-wider text-lime-700">
          Petak Sawah {a} &amp; {b}
        </p>
        {/* baris awal */}
        <div className="mb-1.5 grid grid-cols-[68px_88px_88px] items-center gap-2 px-1 text-center">
          <span className="font-display text-xs font-extrabold text-lime-700">Pembagi</span>
          <span className="rounded-xl bg-navy-800 px-2 py-1.5 font-display text-lg font-extrabold text-white">{a}</span>
          <span className="rounded-xl bg-navy-800 px-2 py-1.5 font-display text-lg font-extrabold text-white">{b}</span>
        </div>
        {/* baris langkah */}
        {langkah.map((l, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08, duration: 0.3 }}
            className="grid grid-cols-[68px_88px_88px] items-center gap-2 px-1 py-1"
          >
            <span
              className={cn(
                "mx-auto flex h-12 w-12 items-center justify-center rounded-full border-4 font-display text-lg font-extrabold",
                l.keduanya
                  ? "border-emerald-600 bg-emerald-400 text-white shadow-[0_3px_0_#15803d]"
                  : "border-lime-300 bg-white text-navy-800"
              )}
            >
              {l.pembagi}
            </span>
            <SelPetak nilai={l.aSesudah} tetap={l.aSesudah === l.aSebelum} />
            <SelPetak nilai={l.bSesudah} tetap={l.bSesudah === l.bSebelum} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ---------- Kotak hasil FPB & KPK ----------
function HasilPetakView({ a, b, hasil }: { a: number; b: number; hasil: HasilPetak }) {
  const nilaiFPB = fpb(a, b);
  const nilaiKPK = kpk(a, b);
  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="rounded-2xl border-[3px] border-emerald-400 bg-emerald-50 p-4 text-center"
        >
          <Tag warna="hijau">FPB = yang dilingkari</Tag>
          <p className="mt-2 font-display text-lg font-extrabold leading-relaxed text-navy-800">
            {hasil.pembagiFPB.join(" × ") || "1"} = <span className="text-3xl text-emerald-600">{nilaiFPB}</span>
          </p>
        </motion.div>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="rounded-2xl border-[3px] border-sky-brand-400 bg-sky-brand-50 p-4 text-center"
        >
          <Tag warna="biru">KPK = semua pembagi</Tag>
          <p className="mt-2 font-display text-lg font-extrabold leading-relaxed text-navy-800">
            {hasil.semuaPembagi.join(" × ")} = <span className="text-3xl text-sky-brand-600">{nilaiKPK}</span>
          </p>
        </motion.div>
      </div>
      <p className="rounded-xl bg-amber-100 px-4 py-2.5 text-center text-sm font-extrabold text-amber-800">
        Cara cek jawaban: FPB × KPK = {nilaiFPB} × {nilaiKPK} = {nilaiFPB * nilaiKPK},
        sama dengan {a} × {b} = {a * b}. Cocok! ✓
      </p>
    </div>
  );
}

export default function TrikPetakSawah() {
  // ---------- Contoh animasi 48 & 60 ----------
  const contoh = useMemo(() => petakSawah(48, 60), []);
  const [tampil, setTampil] = useState(0);
  const jumlahLangkah = contoh.langkah.length;
  const selesai = tampil >= jumlahLangkah;

  // ---------- Coba sendiri ----------
  const [inputA, setInputA] = useState("24");
  const [inputB, setInputB] = useState("36");
  const [error, setError] = useState<string | null>(null);
  const [hasilCoba, setHasilCoba] = useState<{ a: number; b: number; hasil: HasilPetak } | null>(null);

  const prosesCoba = () => {
    const va = validasiBilangan(inputA, 2, 300);
    if (!va.ok) return setError(va.pesan === "Bilangan harus minimal 2." ? "Isi bilangan minimal 2 ya!" : va.pesan!);
    const vb = validasiBilangan(inputB, 2, 300);
    if (!vb.ok) return setError(vb.pesan === "Bilangan harus minimal 2." ? "Isi bilangan minimal 2 ya!" : vb.pesan!);
    setError(null);
    const a = va.nilai!;
    const b = vb.nilai!;
    setHasilCoba({ a, b, hasil: petakSawah(a, b) });
  };

  const resetCoba = () => {
    setHasilCoba(null);
    setError(null);
    setInputA("");
    setInputB("");
  };

  return (
    <div className="space-y-5">
      {/* ---------- Pembuka ---------- */}
      <motion.div
        initial={{ scale: 0.97, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        className="rounded-[26px] border-4 border-white bg-gradient-to-r from-lime-600 to-emerald-600 p-6 text-center shadow-[0_14px_30px_rgba(77,124,15,0.35)]"
      >
        <div className="flex flex-wrap justify-center gap-2">
          <Tag warna="kuning">Trik Cepat</Tag>
          <Tag warna="biru">Contoh: 48 dan 60</Tag>
        </div>
        <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
          Trik Petak Sawah: Sekali Kerja, Dapat Dua-duanya!
        </h3>
        <p className="mx-auto mt-2 max-w-2xl text-[15px] font-bold leading-relaxed text-lime-50">
          Biasanya kita mencari KPK dan FPB dengan cara terpisah. Dengan <b>metode petak sawah</b>,
          cukup satu tabel saja — KPK dan FPB langsung ketemu sekaligus! Namanya petak sawah karena
          tabelnya berpetak-petak seperti sawah, dan kolom pembagi di kiri seperti pematangnya.
        </p>
      </motion.div>

      {/* ---------- Aturan main ---------- */}
      <Kartu>
        <JudulKartu icon={<LayoutGrid className="h-6 w-6 text-lime-600" />}>Aturan Main Petak Sawah</JudulKartu>
        <div className="space-y-4 p-5 sm:p-6">
          <DaftarLangkah
            warna="hijau"
            langkah={[
              "Tulis kedua bilangan berdampingan di dalam petak.",
              "Bagi dengan bilangan prima terkecil yang bisa: mulai dari 2, kalau tidak bisa naik ke 3, 5, 7, dan seterusnya. Tulis pembaginya di kolom kiri.",
              "Kalau pembagi hanya bisa membagi SATU bilangan, bilangan satunya diturunkan apa adanya (bertanda 'tetap').",
              "Kalau pembagi bisa membagi KEDUA bilangan sekaligus — LINGKARI pembaginya!",
              "Ulangi terus sampai kedua bilangan menjadi 1, lalu berhenti.",
              "FPB = hasil kali semua pembagi yang DILINGKARI. KPK = hasil kali SEMUA pembagi.",
            ]}
          />
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl bg-lime-50 px-4 py-3 text-xs font-extrabold text-navy-700">
            <span className="flex items-center gap-1.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border-[3px] border-emerald-600 bg-emerald-400 font-display text-sm text-white">2</span>
              Dilingkari → dipakai untuk FPB
            </span>
            <span className="flex items-center gap-1.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border-[3px] border-lime-300 bg-white font-display text-sm text-navy-800">5</span>
              Tidak dilingkari → hanya untuk KPK
            </span>
          </div>
        </div>
      </Kartu>

      {/* ---------- Contoh animasi 48 & 60 ---------- */}
      <Kartu>
        <JudulKartu icon={<Play className="h-6 w-6" />}>
          <span className="flex flex-wrap items-center gap-2">
            Contoh Animasi: Petak Sawah 48 &amp; 60
            <Tag warna="kuning">Langkah {Math.min(tampil + (selesai ? 0 : 1), jumlahLangkah)}/{jumlahLangkah}</Tag>
          </span>
        </JudulKartu>
        <div className="space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap justify-center gap-2.5">
            <Tombol warna="putih" className="!px-4 !py-2 !text-sm" onClick={() => setTampil(0)}>
              <RotateCcw className="h-4 w-4" />
              Ulangi
            </Tombol>
            <Tombol warna="hijau" className="!px-4 !py-2 !text-sm" onClick={() => setTampil((t) => Math.min(jumlahLangkah, t + 1))} disabled={selesai}>
              Langkah Berikutnya
              <ArrowRight className="h-4 w-4" />
            </Tombol>
            {!selesai && (
              <Tombol warna="kuning" className="!px-4 !py-2 !text-sm" onClick={() => setTampil(jumlahLangkah)}>
                <Sparkles className="h-4 w-4" />
                Tampilkan Semua
              </Tombol>
            )}
          </div>

          <AnimatePresence mode="wait">
            {tampil > 0 ? (
              <motion.div
                key={tampil}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mx-auto max-w-xl rounded-2xl border-[3px] border-sky-brand-200 bg-sky-brand-50 p-4"
              >
                <p className="text-sm font-bold leading-relaxed text-navy-800">
                  <b>Langkah {tampil}:</b> {narasi(contoh.langkah[tampil - 1])}
                </p>
              </motion.div>
            ) : (
              <motion.p
                key="awal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mx-auto max-w-xl rounded-2xl border-[3px] border-dashed border-lime-400 bg-lime-50 p-4 text-center text-sm font-bold text-lime-700"
              >
                Tekan "Langkah Berikutnya" untuk mulai membagi 48 dan 60 bersama-sama!
              </motion.p>
            )}
          </AnimatePresence>

          <TabelPetak a={48} b={60} langkah={contoh.langkah.slice(0, tampil)} />

          {selesai && (
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
              <p className="mx-auto flex w-fit items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 font-display text-sm font-extrabold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Keduanya sudah 1 — berhenti! Sekarang hitung hasilnya.
              </p>
              <HasilPetakView a={48} b={60} hasil={contoh} />
            </motion.div>
          )}
        </div>
      </Kartu>

      {/* ---------- Coba sendiri ---------- */}
      <Kartu>
        <JudulKartu icon={<Rocket className="h-6 w-6" />}>Coba Sendiri dengan Angkamu!</JudulKartu>
        <div className="space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-center gap-4">
            <div className="text-center">
              <label className="mb-1.5 block font-display text-sm font-extrabold text-sky-brand-700">Bilangan pertama</label>
              <input
                type="number"
                min={2}
                max={300}
                value={inputA}
                onChange={(e) => setInputA(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && prosesCoba()}
                className="h-16 w-24 rounded-2xl border-4 border-sky-brand-300 bg-sky-brand-50 text-center font-display text-3xl font-extrabold text-navy-800 outline-none transition-colors focus:border-sky-brand-600"
                placeholder="24"
              />
            </div>
            <span className="pb-4 font-display text-2xl font-extrabold text-navy-700">dan</span>
            <div className="text-center">
              <label className="mb-1.5 block font-display text-sm font-extrabold text-orange-600">Bilangan kedua</label>
              <input
                type="number"
                min={2}
                max={300}
                value={inputB}
                onChange={(e) => setInputB(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && prosesCoba()}
                className="h-16 w-24 rounded-2xl border-4 border-orange-300 bg-orange-50 text-center font-display text-3xl font-extrabold text-navy-800 outline-none transition-colors focus:border-orange-500"
                placeholder="36"
              />
            </div>
            <div className="flex gap-2 pb-1.5">
              <Tombol warna="hijau" onClick={prosesCoba}>
                <Rocket className="h-5 w-5" />
                Buat Petak Sawah
              </Tombol>
              {hasilCoba && (
                <Tombol warna="putih" onClick={resetCoba}>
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
              className="mx-auto flex w-fit items-center gap-2 rounded-xl border-[3px] border-rose-300 bg-rose-50 px-4 py-2 font-display text-sm font-extrabold text-rose-600"
            >
              <AlertCircle className="h-5 w-5" />
              {error}
            </motion.p>
          )}

          {hasilCoba && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className={cn(hasilCoba.hasil.langkah.length > 10 && "max-h-[430px] overflow-y-auto rounded-2xl border-[3px] border-dashed border-lime-300 p-2")}>
                <TabelPetak a={hasilCoba.a} b={hasilCoba.b} langkah={hasilCoba.hasil.langkah} />
              </div>
              <HasilPetakView a={hasilCoba.a} b={hasilCoba.b} hasil={hasilCoba.hasil} />
            </motion.div>
          )}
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
          <p className="font-display text-lg font-extrabold text-navy-900">Rahasia Petak Sawah!</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm font-bold text-navy-800">
            <li>Selalu coba pembagi dari yang paling kecil: 2 dulu, baru 3, 5, 7, dan seterusnya.</li>
            <li>Jangan lupa melingkari pembagi yang bisa membagi <u>keduanya</u> — itu kunci FPB-nya!</li>
            <li>Berhenti hanya saat <u>kedua</u> kolom sudah menjadi 1.</li>
            <li>Cek jawabanmu: FPB × KPK harus selalu sama dengan bilangan pertama × bilangan kedua.</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
