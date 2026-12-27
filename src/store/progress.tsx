import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { KategoriSoal } from "../data/questions";

// =============================================
// Penyimpanan Progres Belajar (localStorage)
// =============================================

export interface HasilLatihan {
  benar: number;
  total: number;
  selesai: boolean;
}

export interface ProgresState {
  kunjungan: {
    materiKPK: boolean;
    materiFPB: boolean;
    kehidupan: boolean;
    perbedaan: boolean;
    trik: boolean;
  };
  simulasi: { kpk: number; fpb: number };
  latihan: Record<KategoriSoal, HasilLatihan>;
  kuis: { nilaiTerbaik: number | null; percobaan: number; nilaiTerakhir: number | null; benarTerakhir: number };
  bintang: number;
}

const AWAL: ProgresState = {
  kunjungan: { materiKPK: false, materiFPB: false, kehidupan: false, perbedaan: false, trik: false },
  simulasi: { kpk: 0, fpb: 0 },
  latihan: {
    kpk: { benar: 0, total: 0, selesai: false },
    fpb: { benar: 0, total: 0, selesai: false },
    cerita: { benar: 0, total: 0, selesai: false },
  },
  kuis: { nilaiTerbaik: null, percobaan: 0, nilaiTerakhir: null, benarTerakhir: 0 },
  bintang: 0,
};

const KUNCI = "petualangan-matematika-kpk-fpb-v1";

function muat(): ProgresState {
  try {
    const mentah = localStorage.getItem(KUNCI);
    if (!mentah) return AWAL;
    const data = JSON.parse(mentah) as ProgresState;
    // gabungkan dengan struktur awal agar tahan terhadap perubahan versi
    return {
      ...AWAL,
      ...data,
      kunjungan: { ...AWAL.kunjungan, ...data.kunjungan },
      simulasi: { ...AWAL.simulasi, ...data.simulasi },
      latihan: { ...AWAL.latihan, ...data.latihan },
      kuis: { ...AWAL.kuis, ...data.kuis },
    };
  } catch {
    return AWAL;
  }
}

interface ProgresKonteks {
  state: ProgresState;
  tandaiKunjungan: (bagian: keyof ProgresState["kunjungan"]) => void;
  catatSimulasi: (jenis: "kpk" | "fpb") => void;
  catatLatihan: (kategori: KategoriSoal, benar: number, total: number) => void;
  catatKuis: (nilai: number, benar: number) => void;
  reset: () => void;
  persenProgres: number;
  badge: { jagoKPK: boolean; jagoFPB: boolean; master: boolean };
}

const Konteks = createContext<ProgresKonteks | null>(null);

export function ProgresProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgresState>(muat);

  useEffect(() => {
    try {
      localStorage.setItem(KUNCI, JSON.stringify(state));
    } catch {
      // abaikan jika penyimpanan tidak tersedia
    }
  }, [state]);

  const nilai = useMemo<ProgresKonteks>(() => {
    const tandaiKunjungan: ProgresKonteks["tandaiKunjungan"] = (bagian) =>
      setState((s) => ({ ...s, kunjungan: { ...s.kunjungan, [bagian]: true } }));

    const catatSimulasi: ProgresKonteks["catatSimulasi"] = (jenis) =>
      setState((s) => ({ ...s, simulasi: { ...s.simulasi, [jenis]: s.simulasi[jenis] + 1 } }));

    const catatLatihan: ProgresKonteks["catatLatihan"] = (kategori, benar, total) =>
      setState((s) => {
        const lama = s.latihan[kategori];
        const sudahPernah = lama.selesai;
        return {
          ...s,
          latihan: { ...s.latihan, [kategori]: { benar, total, selesai: true } },
          // bintang hanya ditambah saat pertama kali menyelesaikan kategori
          bintang: s.bintang + (sudahPernah ? 0 : benar),
        };
      });

    const catatKuis: ProgresKonteks["catatKuis"] = (nilai, benar) =>
      setState((s) => ({
        ...s,
        kuis: {
          nilaiTerbaik: s.kuis.nilaiTerbaik === null ? nilai : Math.max(s.kuis.nilaiTerbaik, nilai),
          percobaan: s.kuis.percobaan + 1,
          nilaiTerakhir: nilai,
          benarTerakhir: benar,
        },
        bintang: s.bintang + (s.kuis.percobaan === 0 ? benar : 0),
      }));

    const reset = () => setState(AWAL);

    // ---------- perhitungan persen progres ----------
    const item: boolean[] = [
      state.kunjungan.materiKPK,
      state.kunjungan.materiFPB,
      state.kunjungan.kehidupan,
      state.kunjungan.perbedaan,
      state.kunjungan.trik,
      state.simulasi.kpk > 0,
      state.simulasi.fpb > 0,
      state.latihan.kpk.selesai,
      state.latihan.fpb.selesai,
      state.latihan.cerita.selesai,
      state.kuis.percobaan > 0,
    ];
    const persenProgres = Math.round((item.filter(Boolean).length / item.length) * 100);

    const badge = {
      jagoKPK: state.latihan.kpk.selesai && state.latihan.kpk.benar >= 8,
      jagoFPB: state.latihan.fpb.selesai && state.latihan.fpb.benar >= 8,
      master: state.kuis.nilaiTerbaik !== null && state.kuis.nilaiTerbaik >= 90,
    };

    return {
      state,
      tandaiKunjungan,
      catatSimulasi,
      catatLatihan,
      catatKuis,
      reset,
      persenProgres,
      badge,
    };
  }, [state]);

  return <Konteks.Provider value={nilai}>{children}</Konteks.Provider>;
}

export function useProgres(): ProgresKonteks {
  const ctx = useContext(Konteks);
  if (!ctx) throw new Error("useProgres harus dipakai di dalam ProgresProvider");
  return ctx;
}
