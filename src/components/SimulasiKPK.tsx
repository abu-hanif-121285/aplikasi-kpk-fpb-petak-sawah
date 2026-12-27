import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, Eraser, MousePointerClick, Play, Rocket, Star } from "lucide-react";
import { ChipAngka, DaftarLangkah, JudulKartu, Kartu, Tag, Tombol } from "./ui";
import { kelipatan, kpk, validasiBilangan } from "../utils/math";
import { useProgres } from "../store/progress";

// =============================================
// Simulasi Interaktif KPK + Garis Bilangan
// =============================================

interface Hasil {
  a: number;
  b: number;
  kpk: number;
  kelA: number[];
  kelB: number[];
  persekutuan: number[];
}

export default function SimulasiKPK() {
  const [inputA, setInputA] = useState("6");
  const [inputB, setInputB] = useState("8");
  const [error, setError] = useState<string | null>(null);
  const [hasil, setHasil] = useState<Hasil | null>(null);
  const [kunciMain, setKunciMain] = useState(0);
  const { catatSimulasi } = useProgres();

  const proses = () => {
    const va = validasiBilangan(inputA, 1, 99);
    if (!va.ok) return setError(va.pesan!);
    const vb = validasiBilangan(inputB, 1, 99);
    if (!vb.ok) return setError(vb.pesan!);
    setError(null);

    const a = va.nilai!;
    const b = vb.nilai!;
    const k = kpk(a, b);
    const jumlahA = Math.max(Math.ceil(k / a), 6);
    const jumlahB = Math.max(Math.ceil(k / b), 6);
    const kelA = kelipatan(a, jumlahA);
    const kelB = kelipatan(b, jumlahB);
    const setB = new Set(kelB);
    const persekutuan = kelA.filter((n) => setB.has(n));

    setHasil({ a, b, kpk: k, kelA, kelB, persekutuan });
    setKunciMain((x) => x + 1);
    catatSimulasi("kpk");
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
                min={1}
                max={99}
                value={inputA}
                onChange={(e) => setInputA(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && proses()}
                className="h-16 w-24 rounded-2xl border-4 border-sky-brand-300 bg-sky-brand-50 text-center font-display text-3xl font-extrabold text-navy-800 outline-none transition-colors focus:border-sky-brand-600"
                placeholder="6"
              />
            </div>
            <span className="pb-4 font-display text-2xl font-extrabold text-navy-700">dan</span>
            <div className="text-center">
              <label className="mb-1.5 block font-display text-sm font-extrabold text-orange-600">Bilangan kedua</label>
              <input
                type="number"
                min={1}
                max={99}
                value={inputB}
                onChange={(e) => setInputB(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && proses()}
                className="h-16 w-24 rounded-2xl border-4 border-orange-300 bg-orange-50 text-center font-display text-3xl font-extrabold text-navy-800 outline-none transition-colors focus:border-orange-500"
                placeholder="8"
              />
            </div>
            <div className="flex gap-2 pb-1.5">
              <Tombol warna="biru" onClick={proses}>
                <Rocket className="h-5 w-5" />
                Proses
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
            Tips: coba pasangan favoritmu, misalnya 4 dan 6, 10 dan 15, atau 9 dan 12!
          </p>
        </div>
      </Kartu>

      {hasil && (
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
          {/* ---------- Daftar kelipatan ---------- */}
          <Kartu>
            <JudulKartu icon={<Play className="h-6 w-6" />}>Daftar Kelipatan Otomatis</JudulKartu>
            <div className="space-y-4 p-5 sm:p-6">
              <div className="rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 p-4">
                <p className="mb-2 font-display text-sm font-extrabold text-sky-brand-700">
                  Kelipatan {hasil.a} (warna biru):
                </p>
                <div className="flex flex-wrap gap-2">
                  {hasil.kelA.map((n, i) => (
                    <motion.span key={`a-${i}`} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}>
                      <ChipAngka
                        nilai={n}
                        kecil
                        sorot={n === hasil.kpk ? "terpilih" : hasil.persekutuan.includes(n) ? "sama" : "tidak"}
                      />
                    </motion.span>
                  ))}
                  <span className="self-center font-display text-lg font-extrabold text-sky-brand-400">...</span>
                </div>
              </div>
              <div className="rounded-2xl border-[3px] border-orange-200 bg-orange-50 p-4">
                <p className="mb-2 font-display text-sm font-extrabold text-orange-600">
                  Kelipatan {hasil.b} (warna oranye):
                </p>
                <div className="flex flex-wrap gap-2">
                  {hasil.kelB.map((n, i) => (
                    <motion.span key={`b-${i}`} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + i * 0.05 }}>
                      <ChipAngka
                        nilai={n}
                        kecil
                        sorot={n === hasil.kpk ? "terpilih" : hasil.persekutuan.includes(n) ? "sama" : "tidak"}
                      />
                    </motion.span>
                  ))}
                  <span className="self-center font-display text-lg font-extrabold text-orange-400">...</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-extrabold text-navy-700">
                <span className="flex items-center gap-1.5"><span className="h-3.5 w-3.5 rounded-md bg-emerald-400" /> Kelipatan persekutuan</span>
                <span className="flex items-center gap-1.5"><span className="h-3.5 w-3.5 rounded-md bg-sun-400" /> KPK (yang terkecil)</span>
              </div>
            </div>
          </Kartu>

          {/* ---------- Garis bilangan ---------- */}
          {hasil.kpk <= 120 ? (
            <GarisBilangan key={`${hasil.a}-${hasil.b}-${kunciMain}`} hasil={hasil} />
          ) : (
            <Kartu>
              <div className="p-5 text-center text-sm font-bold text-navy-700 sm:p-6">
                KPK-nya besar sekali ({hasil.kpk})! Garis bilangannya terlalu panjang untuk digambar,
                tapi hasil perhitungannya tetap bisa kamu lihat di atas dan di bawah.
              </div>
            </Kartu>
          )}

          {/* ---------- Langkah penyelesaian ---------- */}
          <Kartu>
            <JudulKartu icon={<Star className="h-6 w-6 text-amber-500" />}>Penjelasan Langkah demi Langkah</JudulKartu>
            <div className="space-y-4 p-5 sm:p-6">
              <DaftarLangkah
                langkah={[
                  `Tuliskan kelipatan ${hasil.a} = ${hasil.kelA.join(", ")}, ...`,
                  `Tuliskan kelipatan ${hasil.b} = ${hasil.kelB.join(", ")}, ...`,
                  `Cari angka yang muncul di kedua daftar (kelipatan persekutuan) = ${hasil.persekutuan.join(", ")}, ...`,
                  `Pilih yang paling kecil, yaitu ${hasil.kpk}.`,
                ]}
              />
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="rounded-2xl border-[3px] border-sun-500 bg-sun-400 p-4 text-center shadow-[0_5px_0_#c78d00]"
              >
                <Tag warna="biru">Hasil Akhir</Tag>
                <p className="mt-1 font-display text-2xl font-extrabold text-navy-900">
                  KPK dari {hasil.a} dan {hasil.b} adalah <span className="text-4xl">{hasil.kpk}</span>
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
// Garis bilangan interaktif dengan animasi lompatan
// =============================================
function GarisBilangan({ hasil }: { hasil: Hasil }) {
  const [main, setMain] = useState(0);
  const L = hasil.kpk;
  const lompatanA = useMemo(() => Array.from({ length: L / hasil.a }, (_, i) => i), [L, hasil.a]);
  const lompatanB = useMemo(() => Array.from({ length: L / hasil.b }, (_, i) => i), [L, hasil.b]);
  const total = lompatanA.length + lompatanB.length;

  const LEBAR = 1000;
  const TINGGI = 250;
  const PAD = 50;
  const garisY = 130;
  const px = (t: number) => PAD + (t / L) * (LEBAR - 2 * PAD);

  return (
    <Kartu>
      <JudulKartu icon={<Play className="h-6 w-6" />}>Garis Bilangan Interaktif</JudulKartu>
      <div className="space-y-3 p-5 sm:p-6">
        <p className="text-sm font-semibold text-navy-700">
          Lihat bagaimana <b>lompatan {hasil.a}</b> (biru, di atas) dan <b>lompatan {hasil.b}</b> (oranye, di bawah)
          akhirnya <b>bertemu</b> di titik yang sama — itulah KPK!
        </p>
        <div className="overflow-x-auto rounded-2xl border-[3px] border-sky-brand-100 bg-gradient-to-b from-sky-brand-50 to-white">
          <svg key={main} viewBox={`0 0 ${LEBAR} ${TINGGI}`} className="min-w-[560px]">
            {/* garis dasar */}
            <line x1={PAD - 20} y1={garisY} x2={LEBAR - PAD + 20} y2={garisY} stroke="#1d4a9e" strokeWidth={4} strokeLinecap="round" />
            <polygon points={`${LEBAR - PAD + 28},${garisY} ${LEBAR - PAD + 14},${garisY - 7} ${LEBAR - PAD + 14},${garisY + 7}`} fill="#1d4a9e" />

            {/* tanda skala */}
            {Array.from({ length: L + 1 }, (_, t) => (
              <g key={`t${t}`}>
                <line x1={px(t)} y1={garisY - (t % 5 === 0 ? 9 : 5)} x2={px(t)} y2={garisY + (t % 5 === 0 ? 9 : 5)} stroke="#7cc4ff" strokeWidth={2.5} />
              </g>
            ))}

            {/* label kelipatan a (atas) */}
            {lompatanA.map((i) => (
              <text key={`la${i}`} x={px((i + 1) * hasil.a)} y={garisY - 88} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e6fe8" fontFamily="'Baloo 2', sans-serif">
                {(i + 1) * hasil.a}
              </text>
            ))}
            {/* label kelipatan b (bawah) */}
            {lompatanB.map((i) => (
              <text key={`lb${i}`} x={px((i + 1) * hasil.b)} y={garisY + 104} textAnchor="middle" fontSize={15} fontWeight={800} fill="#ea580c" fontFamily="'Baloo 2', sans-serif">
                {(i + 1) * hasil.b}
              </text>
            ))}

            {/* lompatan bilangan A (atas garis) */}
            {lompatanA.map((i) => {
              const x1 = px(i * hasil.a);
              const x2 = px((i + 1) * hasil.a);
              const xm = (x1 + x2) / 2;
              return (
                <g key={`ja${i}`}>
                  <motion.path
                    d={`M ${x1} ${garisY - 4} Q ${xm} ${garisY - 78} ${x2} ${garisY - 4}`}
                    fill="none"
                    stroke="#1e6fe8"
                    strokeWidth={4.5}
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: i * 0.55, duration: 0.5, ease: "easeInOut" }}
                  />
                  <motion.polygon
                    points={`${x2},${garisY - 4} ${x2 - 8},${garisY - 14} ${x2 - 1},${garisY - 16}`}
                    fill="#1e6fe8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.55 + 0.45 }}
                  />
                </g>
              );
            })}

            {/* lompatan bilangan B (bawah garis) */}
            {lompatanB.map((i) => {
              const x1 = px(i * hasil.b);
              const x2 = px((i + 1) * hasil.b);
              const xm = (x1 + x2) / 2;
              return (
                <g key={`jb${i}`}>
                  <motion.path
                    d={`M ${x1} ${garisY + 4} Q ${xm} ${garisY + 78} ${x2} ${garisY + 4}`}
                    fill="none"
                    stroke="#f97316"
                    strokeWidth={4.5}
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: lompatanA.length * 0.55 + i * 0.55, duration: 0.5, ease: "easeInOut" }}
                  />
                  <motion.polygon
                    points={`${x2},${garisY + 4} ${x2 - 8},${garisY + 14} ${x2 - 1},${garisY + 16}`}
                    fill="#f97316"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: lompatanA.length * 0.55 + i * 0.55 + 0.45 }}
                  />
                </g>
              );
            })}

            {/* titik nol */}
            <circle cx={px(0)} cy={garisY} r={8} fill="#0f2d5c" />
            <text x={px(0)} y={garisY + 28} textAnchor="middle" fontSize={16} fontWeight={800} fill="#0f2d5c" fontFamily="'Baloo 2', sans-serif">0</text>

            {/* bintang KPK */}
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: total * 0.55 + 0.3, type: "spring", stiffness: 260, damping: 12 }}
            >
              <circle cx={px(L)} cy={garisY} r={20} fill="#ffc727" stroke="#c78d00" strokeWidth={3.5} />
              <text x={px(L)} y={garisY + 1} textAnchor="middle" dominantBaseline="central" fontSize={16} fontWeight={800} fill="#0f2d5c" fontFamily="'Baloo 2', sans-serif">
                {L}
              </text>
              <text x={px(L)} y={garisY - 34} textAnchor="middle" fontSize={15} fontWeight={800} fill="#c78d00" fontFamily="'Baloo 2', sans-serif">
                KPK!
              </text>
            </motion.g>
          </svg>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-4 text-xs font-extrabold text-navy-700">
            <span className="flex items-center gap-1.5"><span className="h-3 w-6 rounded-full bg-sky-brand-600" /> Lompatan {hasil.a}</span>
            <span className="flex items-center gap-1.5"><span className="h-3 w-6 rounded-full bg-orange-500" /> Lompatan {hasil.b}</span>
          </div>
          <Tombol warna="kuning" className="!px-4 !py-2 !text-sm" onClick={() => setMain((m) => m + 1)}>
            <Play className="h-4 w-4" />
            Putar Lagi Animasi
          </Tombol>
        </div>
      </div>
    </Kartu>
  );
}
