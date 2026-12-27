// =============================================
// Utilitas Matematika: KPK & FPB
// =============================================

/** Faktor Persekutuan Terbesar (algoritma Euclidean) */
export function fpb(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

/** Kelipatan Persekutuan Terkecil */
export function kpk(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / fpb(a, b);
}

/** Daftar kelipatan pertama dari sebuah bilangan */
export function kelipatan(n: number, jumlah: number): number[] {
  return Array.from({ length: jumlah }, (_, i) => n * (i + 1));
}

/** Daftar faktor dari sebuah bilangan (urut naik) */
export function faktor(n: number): number[] {
  const hasil: number[] = [];
  for (let i = 1; i <= n; i++) {
    if (n % i === 0) hasil.push(i);
  }
  return hasil;
}

/** Apakah bilangan prima? */
export function isPrima(n: number): boolean {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

/** Faktor prima terkecil dari n */
export function faktorPrimaTerkecil(n: number): number {
  for (let i = 2; i <= n; i++) {
    if (n % i === 0 && isPrima(i)) return i;
  }
  return n;
}

/** Faktorisasi prima, mis. 12 -> [2, 2, 3] */
export function faktorisasiPrima(n: number): number[] {
  const hasil: number[] = [];
  let sisa = n;
  while (sisa > 1) {
    const p = faktorPrimaTerkecil(sisa);
    hasil.push(p);
    sisa = sisa / p;
  }
  return hasil.length > 0 ? hasil : [1];
}

export interface PangkatPrima {
  prima: number;
  pangkat: number;
}

/** Kelompokkan faktorisasi prima menjadi pangkat: 12 -> [{prima:2,pangkat:2},{prima:3,pangkat:1}] */
export function pangkatPrima(n: number): PangkatPrima[] {
  const faktorList = faktorisasiPrima(n);
  const peta = new Map<number, number>();
  for (const f of faktorList) peta.set(f, (peta.get(f) ?? 0) + 1);
  return Array.from(peta.entries())
    .map(([prima, pangkat]) => ({ prima, pangkat }))
    .sort((a, b) => a.prima - b.prima);
}

/** Format faktorisasi prima jadi teks, mis. "2² × 3" */
const SUPERSKRIP: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴",
  "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
};

export function formatPangkat(daftar: PangkatPrima[]): string {
  if (daftar.length === 0) return "1";
  return daftar
    .map(({ prima, pangkat }) => {
      if (pangkat === 1) return String(prima);
      const sup = String(pangkat).split("").map((c) => SUPERSKRIP[c] ?? c).join("");
      return `${prima}${sup}`;
    })
    .join(" × ");
}

// ---------- Pohon Faktor ----------
export interface NodePohon {
  nilai: number;
  prima: boolean;
  anak: NodePohon[]; // 0 atau 2 anak
}

/** Bangun struktur pohon faktor */
export function pohonFaktor(n: number): NodePohon {
  if (n <= 1 || isPrima(n)) {
    return { nilai: n, prima: true, anak: [] };
  }
  const p = faktorPrimaTerkecil(n);
  return {
    nilai: n,
    prima: false,
    anak: [
      { nilai: p, prima: true, anak: [] },
      pohonFaktor(n / p),
    ],
  };
}

/** Node pohon dengan posisi untuk digambar */
export interface NodeTataletak {
  nilai: number;
  prima: boolean;
  x: number; // kolom (unit daun)
  y: number; // kedalaman
}

export interface TataLetakPohon {
  nodes: NodeTataletak[];
  edges: { dari: number; ke: number }[];
  jumlahDaun: number;
  kedalaman: number;
}

/** Hitung tata letak pohon: daun diberi kolom berurutan, orang tua di tengah anak-anaknya */
export function tataLetakPohon(akar: NodePohon): TataLetakPohon {
  const nodes: NodeTataletak[] = [];
  const edges: { dari: number; ke: number }[] = [];
  let penghitungDaun = 0;
  let kedalamanMaks = 0;

  function jalan(node: NodePohon, kedalaman: number): { idx: number; x: number } {
    kedalamanMaks = Math.max(kedalamanMaks, kedalaman);
    if (node.anak.length === 0) {
      const idx = nodes.length;
      const x = penghitungDaun++;
      nodes.push({ nilai: node.nilai, prima: node.prima, x, y: kedalaman });
      return { idx, x };
    }
    const anakInfo = node.anak.map((anak) => jalan(anak, kedalaman + 1));
    const x = anakInfo.reduce((a, b) => a + b.x, 0) / anakInfo.length;
    const idx = nodes.length;
    nodes.push({ nilai: node.nilai, prima: node.prima, x, y: kedalaman });
    for (const anak of anakInfo) edges.push({ dari: idx, ke: anak.idx });
    return { idx, x };
  }

  jalan(akar, 0);
  return { nodes, edges, jumlahDaun: Math.max(penghitungDaun, 1), kedalaman: kedalamanMaks };
}

// ---------- Metode Petak Sawah ----------
export interface LangkahPetak {
  pembagi: number;
  aSebelum: number;
  aSesudah: number;
  bSebelum: number;
  bSesudah: number;
  keduanya: boolean; // true jika pembagi membagi habis kedua bilangan
}

export interface HasilPetak {
  langkah: LangkahPetak[];
  semuaPembagi: number[];
  pembagiFPB: number[];
}

/**
 * Metode petak sawah (tabel pembagian serentak):
 * kedua bilangan dibagi bersama dengan bilangan prima terkecil
 * sampai keduanya menjadi 1. Bilangan yang tidak bisa dibagi
 * diturunkan apa adanya. Pembagi yang membagi keduanya
 * (dilingkari) dikalikan menjadi FPB; semua pembagi
 * dikalikan menjadi KPK.
 */
export function petakSawah(a: number, b: number): HasilPetak {
  let x = a;
  let y = b;
  const langkah: LangkahPetak[] = [];
  let pengaman = 0;
  while ((x > 1 || y > 1) && pengaman < 200) {
    pengaman++;
    let p = 2;
    for (;;) {
      const bagiX = x > 1 && x % p === 0;
      const bagiY = y > 1 && y % p === 0;
      if (bagiX || bagiY) {
        const baruX = bagiX ? x / p : x;
        const baruY = bagiY ? y / p : y;
        langkah.push({
          pembagi: p,
          aSebelum: x,
          aSesudah: baruX,
          bSebelum: y,
          bSesudah: baruY,
          keduanya: bagiX && bagiY,
        });
        x = baruX;
        y = baruY;
        break;
      }
      p = p === 2 ? 3 : p + 2;
    }
  }
  return {
    langkah,
    semuaPembagi: langkah.map((l) => l.pembagi),
    pembagiFPB: langkah.filter((l) => l.keduanya).map((l) => l.pembagi),
  };
}

/** Validasi input bilangan bulat positif untuk simulasi */
export function validasiBilangan(
  teks: string,
  min = 1,
  maks = 999
): { ok: boolean; pesan?: string; nilai?: number } {
  if (teks.trim() === "") return { ok: false, pesan: "Isi dulu ya, jangan dikosongkan!" };
  if (!/^\d+$/.test(teks.trim())) return { ok: false, pesan: "Hanya boleh angka bulat positif ya!" };
  const nilai = parseInt(teks.trim(), 10);
  if (nilai < min) return { ok: false, pesan: `Bilangan harus minimal ${min}.` };
  if (nilai > maks) return { ok: false, pesan: `Bilangan maksimal ${maks} supaya gambarnya tetap mudah dibaca.` };
  return { ok: true, nilai };
}
