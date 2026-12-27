// =============================================
// Bank Soal: Latihan & Kuis KPK / FPB
// =============================================

export type KategoriSoal = "kpk" | "fpb" | "cerita";
export type JenisSoal = "pg" | "isian";

export interface Soal {
  id: string;
  kategori: KategoriSoal;
  jenis: JenisSoal;
  pertanyaan: string;
  pilihan?: string[];
  jawaban: string; // untuk isian: dibandingkan sebagai angka
  langkah: string[]; // pembahasan bertahap
}

// ---------------------------------------------
// LATIHAN: 10 soal KPK
// ---------------------------------------------
export const latihanKPK: Soal[] = [
  {
    id: "lk1", kategori: "kpk", jenis: "pg",
    pertanyaan: "Tentukan KPK dari 4 dan 6!",
    pilihan: ["10", "12", "18", "24"],
    jawaban: "12",
    langkah: [
      "Kelipatan 4 = 4, 8, 12, 16, 20, 24, ...",
      "Kelipatan 6 = 6, 12, 18, 24, ...",
      "Kelipatan persekutuan (yang sama) = 12, 24, ...",
      "Yang terkecil adalah 12. Jadi, KPK dari 4 dan 6 adalah 12.",
    ],
  },
  {
    id: "lk2", kategori: "kpk", jenis: "isian",
    pertanyaan: "Tentukan KPK dari 5 dan 7!",
    jawaban: "35",
    langkah: [
      "Kelipatan 5 = 5, 10, 15, 20, 25, 30, 35, ...",
      "Kelipatan 7 = 7, 14, 21, 28, 35, ...",
      "Kelipatan persekutuan terkecil adalah 35.",
      "Jadi, KPK dari 5 dan 7 adalah 35.",
    ],
  },
  {
    id: "lk3", kategori: "kpk", jenis: "pg",
    pertanyaan: "Tentukan KPK dari 6 dan 9!",
    pilihan: ["15", "18", "27", "54"],
    jawaban: "18",
    langkah: [
      "Kelipatan 6 = 6, 12, 18, 24, 30, ...",
      "Kelipatan 9 = 9, 18, 27, 36, ...",
      "Kelipatan persekutuan terkecil adalah 18.",
      "Jadi, KPK dari 6 dan 9 adalah 18.",
    ],
  },
  {
    id: "lk4", kategori: "kpk", jenis: "isian",
    pertanyaan: "Tentukan KPK dari 8 dan 12!",
    jawaban: "24",
    langkah: [
      "Kelipatan 8 = 8, 16, 24, 32, ...",
      "Kelipatan 12 = 12, 24, 36, ...",
      "Kelipatan persekutuan terkecil adalah 24.",
      "Jadi, KPK dari 8 dan 12 adalah 24.",
    ],
  },
  {
    id: "lk5", kategori: "kpk", jenis: "pg",
    pertanyaan: "Tentukan KPK dari 10 dan 15!",
    pilihan: ["20", "25", "30", "45"],
    jawaban: "30",
    langkah: [
      "Kelipatan 10 = 10, 20, 30, 40, ...",
      "Kelipatan 15 = 15, 30, 45, 60, ...",
      "Kelipatan persekutuan terkecil adalah 30.",
      "Jadi, KPK dari 10 dan 15 adalah 30.",
    ],
  },
  {
    id: "lk6", kategori: "kpk", jenis: "isian",
    pertanyaan: "Tentukan KPK dari 9 dan 12!",
    jawaban: "36",
    langkah: [
      "Kelipatan 9 = 9, 18, 27, 36, 45, ...",
      "Kelipatan 12 = 12, 24, 36, 48, ...",
      "Kelipatan persekutuan terkecil adalah 36.",
      "Jadi, KPK dari 9 dan 12 adalah 36.",
    ],
  },
  {
    id: "lk7", kategori: "kpk", jenis: "pg",
    pertanyaan: "Tentukan KPK dari 7 dan 8!",
    pilihan: ["48", "54", "56", "64"],
    jawaban: "56",
    langkah: [
      "7 dan 8 tidak punya faktor persekutuan selain 1, jadi KPK-nya adalah hasil kalinya.",
      "KPK = 7 × 8 = 56.",
      "Cek: kelipatan 8 = 8, 16, 24, 32, 40, 48, 56 → 56 juga kelipatan 7.",
      "Jadi, KPK dari 7 dan 8 adalah 56.",
    ],
  },
  {
    id: "lk8", kategori: "kpk", jenis: "isian",
    pertanyaan: "Tentukan KPK dari 14 dan 21!",
    jawaban: "42",
    langkah: [
      "Kelipatan 14 = 14, 28, 42, 56, ...",
      "Kelipatan 21 = 21, 42, 63, ...",
      "Kelipatan persekutuan terkecil adalah 42.",
      "Jadi, KPK dari 14 dan 21 adalah 42.",
    ],
  },
  {
    id: "lk9", kategori: "kpk", jenis: "pg",
    pertanyaan: "Tentukan KPK dari 15 dan 20!",
    pilihan: ["40", "50", "60", "80"],
    jawaban: "60",
    langkah: [
      "Kelipatan 15 = 15, 30, 45, 60, 75, ...",
      "Kelipatan 20 = 20, 40, 60, 80, ...",
      "Kelipatan persekutuan terkecil adalah 60.",
      "Jadi, KPK dari 15 dan 20 adalah 60.",
    ],
  },
  {
    id: "lk10", kategori: "kpk", jenis: "isian",
    pertanyaan: "Tentukan KPK dari 12 dan 18!",
    jawaban: "36",
    langkah: [
      "Kelipatan 12 = 12, 24, 36, 48, ...",
      "Kelipatan 18 = 18, 36, 54, ...",
      "Kelipatan persekutuan terkecil adalah 36.",
      "Jadi, KPK dari 12 dan 18 adalah 36.",
    ],
  },
];

// ---------------------------------------------
// LATIHAN: 10 soal FPB
// ---------------------------------------------
export const latihanFPB: Soal[] = [
  {
    id: "lf1", kategori: "fpb", jenis: "pg",
    pertanyaan: "Tentukan FPB dari 12 dan 18!",
    pilihan: ["3", "4", "6", "9"],
    jawaban: "6",
    langkah: [
      "Faktor 12 = 1, 2, 3, 4, 6, 12.",
      "Faktor 18 = 1, 2, 3, 6, 9, 18.",
      "Faktor persekutuan = 1, 2, 3, 6.",
      "Yang terbesar adalah 6. Jadi, FPB dari 12 dan 18 adalah 6.",
    ],
  },
  {
    id: "lf2", kategori: "fpb", jenis: "isian",
    pertanyaan: "Tentukan FPB dari 20 dan 30!",
    jawaban: "10",
    langkah: [
      "Faktor 20 = 1, 2, 4, 5, 10, 20.",
      "Faktor 30 = 1, 2, 3, 5, 6, 10, 15, 30.",
      "Faktor persekutuan = 1, 2, 5, 10.",
      "Yang terbesar adalah 10. Jadi, FPB dari 20 dan 30 adalah 10.",
    ],
  },
  {
    id: "lf3", kategori: "fpb", jenis: "pg",
    pertanyaan: "Tentukan FPB dari 24 dan 36!",
    pilihan: ["6", "8", "12", "18"],
    jawaban: "12",
    langkah: [
      "Faktor 24 = 1, 2, 3, 4, 6, 8, 12, 24.",
      "Faktor 36 = 1, 2, 3, 4, 6, 9, 12, 18, 36.",
      "Faktor persekutuan = 1, 2, 3, 4, 6, 12.",
      "Yang terbesar adalah 12. Jadi, FPB dari 24 dan 36 adalah 12.",
    ],
  },
  {
    id: "lf4", kategori: "fpb", jenis: "isian",
    pertanyaan: "Tentukan FPB dari 15 dan 25!",
    jawaban: "5",
    langkah: [
      "Faktor 15 = 1, 3, 5, 15.",
      "Faktor 25 = 1, 5, 25.",
      "Faktor persekutuan = 1, 5.",
      "Yang terbesar adalah 5. Jadi, FPB dari 15 dan 25 adalah 5.",
    ],
  },
  {
    id: "lf5", kategori: "fpb", jenis: "pg",
    pertanyaan: "Tentukan FPB dari 16 dan 24!",
    pilihan: ["4", "6", "8", "12"],
    jawaban: "8",
    langkah: [
      "Faktor 16 = 1, 2, 4, 8, 16.",
      "Faktor 24 = 1, 2, 3, 4, 6, 8, 12, 24.",
      "Faktor persekutuan = 1, 2, 4, 8.",
      "Yang terbesar adalah 8. Jadi, FPB dari 16 dan 24 adalah 8.",
    ],
  },
  {
    id: "lf6", kategori: "fpb", jenis: "isian",
    pertanyaan: "Tentukan FPB dari 18 dan 27!",
    jawaban: "9",
    langkah: [
      "Faktor 18 = 1, 2, 3, 6, 9, 18.",
      "Faktor 27 = 1, 3, 9, 27.",
      "Faktor persekutuan = 1, 3, 9.",
      "Yang terbesar adalah 9. Jadi, FPB dari 18 dan 27 adalah 9.",
    ],
  },
  {
    id: "lf7", kategori: "fpb", jenis: "pg",
    pertanyaan: "Tentukan FPB dari 28 dan 42!",
    pilihan: ["7", "12", "14", "21"],
    jawaban: "14",
    langkah: [
      "Faktor 28 = 1, 2, 4, 7, 14, 28.",
      "Faktor 42 = 1, 2, 3, 6, 7, 14, 21, 42.",
      "Faktor persekutuan = 1, 2, 7, 14.",
      "Yang terbesar adalah 14. Jadi, FPB dari 28 dan 42 adalah 14.",
    ],
  },
  {
    id: "lf8", kategori: "fpb", jenis: "isian",
    pertanyaan: "Tentukan FPB dari 30 dan 45!",
    jawaban: "15",
    langkah: [
      "Faktor 30 = 1, 2, 3, 5, 6, 10, 15, 30.",
      "Faktor 45 = 1, 3, 5, 9, 15, 45.",
      "Faktor persekutuan = 1, 3, 5, 15.",
      "Yang terbesar adalah 15. Jadi, FPB dari 30 dan 45 adalah 15.",
    ],
  },
  {
    id: "lf9", kategori: "fpb", jenis: "pg",
    pertanyaan: "Tentukan FPB dari 32 dan 48!",
    pilihan: ["8", "12", "16", "24"],
    jawaban: "16",
    langkah: [
      "Faktor 32 = 1, 2, 4, 8, 16, 32.",
      "Faktor 48 = 1, 2, 3, 4, 6, 8, 12, 16, 24, 48.",
      "Faktor persekutuan = 1, 2, 4, 8, 16.",
      "Yang terbesar adalah 16. Jadi, FPB dari 32 dan 48 adalah 16.",
    ],
  },
  {
    id: "lf10", kategori: "fpb", jenis: "isian",
    pertanyaan: "Tentukan FPB dari 36 dan 54!",
    jawaban: "18",
    langkah: [
      "Faktor 36 = 1, 2, 3, 4, 6, 9, 12, 18, 36.",
      "Faktor 54 = 1, 2, 3, 6, 9, 18, 27, 54.",
      "Faktor persekutuan = 1, 2, 3, 6, 9, 18.",
      "Yang terbesar adalah 18. Jadi, FPB dari 36 dan 54 adalah 18.",
    ],
  },
];

// ---------------------------------------------
// LATIHAN: 5 soal cerita kehidupan sehari-hari
// ---------------------------------------------
export const latihanCerita: Soal[] = [
  {
    id: "lc1", kategori: "cerita", jenis: "pg",
    pertanyaan: "Bus A berangkat setiap 12 menit dan Bus B berangkat setiap 18 menit. Pukul 06.00 kedua bus berangkat bersama-sama. Berapa menit lagi kedua bus akan berangkat bersama-sama lagi?",
    pilihan: ["24 menit", "30 menit", "36 menit", "48 menit"],
    jawaban: "36 menit",
    langkah: [
      "Kejadian berulang dan bertemu bersama lagi → gunakan KPK.",
      "Kelipatan 12 = 12, 24, 36, 48, ...",
      "Kelipatan 18 = 18, 36, 54, ...",
      "KPK dari 12 dan 18 adalah 36.",
      "Jadi, kedua bus berangkat bersama lagi setelah 36 menit (pukul 06.36).",
    ],
  },
  {
    id: "lc2", kategori: "cerita", jenis: "pg",
    pertanyaan: "Lampu merah berkedip setiap 8 detik dan lampu biru berkedip setiap 12 detik. Jika sekarang keduanya berkedip bersama, berapa detik lagi keduanya berkedip bersama lagi?",
    pilihan: ["16 detik", "20 detik", "24 detik", "36 detik"],
    jawaban: "24 detik",
    langkah: [
      "Kedua lampu berkedip berulang dan kita mencari kapan bersama lagi → gunakan KPK.",
      "Kelipatan 8 = 8, 16, 24, 32, ...",
      "Kelipatan 12 = 12, 24, 36, ...",
      "KPK dari 8 dan 12 adalah 24.",
      "Jadi, kedua lampu berkedip bersama lagi setelah 24 detik.",
    ],
  },
  {
    id: "lc3", kategori: "cerita", jenis: "pg",
    pertanyaan: "Ibu memiliki 36 apel dan 48 jeruk. Buah-buahan itu akan dimasukkan ke dalam beberapa kantong dengan jumlah masing-masing jenis buah yang sama banyak di setiap kantong. Berapa kantong terbanyak yang bisa dibuat?",
    pilihan: ["6 kantong", "8 kantong", "12 kantong", "18 kantong"],
    jawaban: "12 kantong",
    langkah: [
      "Membagi sama banyak tanpa sisa → gunakan FPB.",
      "Faktor 36 = 1, 2, 3, 4, 6, 9, 12, 18, 36.",
      "Faktor 48 = 1, 2, 3, 4, 6, 8, 12, 16, 24, 48.",
      "FPB dari 36 dan 48 adalah 12.",
      "Jadi, kantong terbanyak adalah 12, setiap kantong berisi 3 apel dan 4 jeruk.",
    ],
  },
  {
    id: "lc4", kategori: "cerita", jenis: "pg",
    pertanyaan: "Sebuah pita merah sepanjang 40 cm dan pita biru sepanjang 60 cm akan dipotong menjadi beberapa bagian dengan panjang yang sama dan tanpa sisa. Berapa panjang potongan pita terbesar yang dapat dibuat?",
    pilihan: ["10 cm", "15 cm", "20 cm", "30 cm"],
    jawaban: "20 cm",
    langkah: [
      "Memotong sama panjang tanpa sisa, cari yang terbesar → gunakan FPB.",
      "Faktor 40 = 1, 2, 4, 5, 8, 10, 20, 40.",
      "Faktor 60 = 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60.",
      "FPB dari 40 dan 60 adalah 20.",
      "Jadi, panjang potongan terbesar adalah 20 cm (pita merah jadi 2 potong, pita biru jadi 3 potong).",
    ],
  },
  {
    id: "lc5", kategori: "cerita", jenis: "isian",
    pertanyaan: "Andi les matematika setiap 4 hari dan Budi les setiap 6 hari. Hari ini mereka les bersama. Berapa hari lagi mereka akan les bersama lagi? (tulis angkanya saja)",
    jawaban: "12",
    langkah: [
      "Kejadian berulang, mencari kapan bersama lagi → gunakan KPK.",
      "Kelipatan 4 = 4, 8, 12, 16, ...",
      "Kelipatan 6 = 6, 12, 18, ...",
      "KPK dari 4 dan 6 adalah 12.",
      "Jadi, mereka les bersama lagi 12 hari lagi.",
    ],
  },
];

// ---------------------------------------------
// KUIS EVALUASI: 15 soal campuran
// ---------------------------------------------
export const soalKuis: Soal[] = [
  // --- 5 soal KPK pilihan ganda ---
  {
    id: "k1", kategori: "kpk", jenis: "pg",
    pertanyaan: "KPK dari 3 dan 5 adalah ...",
    pilihan: ["8", "10", "15", "30"],
    jawaban: "15",
    langkah: [
      "Kelipatan 3 = 3, 6, 9, 12, 15, ...",
      "Kelipatan 5 = 5, 10, 15, 20, ...",
      "Kelipatan persekutuan terkecil adalah 15.",
    ],
  },
  {
    id: "k2", kategori: "kpk", jenis: "pg",
    pertanyaan: "KPK dari 6 dan 8 adalah ...",
    pilihan: ["12", "18", "24", "48"],
    jawaban: "24",
    langkah: [
      "Kelipatan 6 = 6, 12, 18, 24, 30, ...",
      "Kelipatan 8 = 8, 16, 24, 32, ...",
      "Kelipatan persekutuan terkecil adalah 24.",
    ],
  },
  {
    id: "k3", kategori: "kpk", jenis: "pg",
    pertanyaan: "KPK dari 8 dan 10 adalah ...",
    pilihan: ["18", "20", "40", "80"],
    jawaban: "40",
    langkah: [
      "Kelipatan 8 = 8, 16, 24, 32, 40, ...",
      "Kelipatan 10 = 10, 20, 30, 40, ...",
      "Kelipatan persekutuan terkecil adalah 40.",
    ],
  },
  {
    id: "k4", kategori: "kpk", jenis: "pg",
    pertanyaan: "KPK dari 9 dan 15 adalah ...",
    pilihan: ["27", "45", "60", "90"],
    jawaban: "45",
    langkah: [
      "Kelipatan 9 = 9, 18, 27, 36, 45, ...",
      "Kelipatan 15 = 15, 30, 45, 60, ...",
      "Kelipatan persekutuan terkecil adalah 45.",
    ],
  },
  {
    id: "k5", kategori: "kpk", jenis: "pg",
    pertanyaan: "KPK dari 12 dan 16 adalah ...",
    pilihan: ["24", "36", "48", "64"],
    jawaban: "48",
    langkah: [
      "Kelipatan 12 = 12, 24, 36, 48, ...",
      "Kelipatan 16 = 16, 32, 48, 64, ...",
      "Kelipatan persekutuan terkecil adalah 48.",
    ],
  },
  // --- 5 soal FPB pilihan ganda ---
  {
    id: "k6", kategori: "fpb", jenis: "pg",
    pertanyaan: "FPB dari 10 dan 15 adalah ...",
    pilihan: ["3", "5", "10", "15"],
    jawaban: "5",
    langkah: [
      "Faktor 10 = 1, 2, 5, 10.",
      "Faktor 15 = 1, 3, 5, 15.",
      "Faktor persekutuan terbesar adalah 5.",
    ],
  },
  {
    id: "k7", kategori: "fpb", jenis: "pg",
    pertanyaan: "FPB dari 18 dan 24 adalah ...",
    pilihan: ["3", "4", "6", "12"],
    jawaban: "6",
    langkah: [
      "Faktor 18 = 1, 2, 3, 6, 9, 18.",
      "Faktor 24 = 1, 2, 3, 4, 6, 8, 12, 24.",
      "Faktor persekutuan = 1, 2, 3, 6 → yang terbesar adalah 6.",
    ],
  },
  {
    id: "k8", kategori: "fpb", jenis: "pg",
    pertanyaan: "FPB dari 27 dan 36 adalah ...",
    pilihan: ["3", "6", "9", "12"],
    jawaban: "9",
    langkah: [
      "Faktor 27 = 1, 3, 9, 27.",
      "Faktor 36 = 1, 2, 3, 4, 6, 9, 12, 18, 36.",
      "Faktor persekutuan = 1, 3, 9 → yang terbesar adalah 9.",
    ],
  },
  {
    id: "k9", kategori: "fpb", jenis: "pg",
    pertanyaan: "FPB dari 40 dan 60 adalah ...",
    pilihan: ["10", "15", "20", "30"],
    jawaban: "20",
    langkah: [
      "Faktor 40 = 1, 2, 4, 5, 8, 10, 20, 40.",
      "Faktor 60 = 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60.",
      "Faktor persekutuan terbesar adalah 20.",
    ],
  },
  {
    id: "k10", kategori: "fpb", jenis: "pg",
    pertanyaan: "FPB dari 42 dan 56 adalah ...",
    pilihan: ["7", "8", "14", "21"],
    jawaban: "14",
    langkah: [
      "Faktor 42 = 1, 2, 3, 6, 7, 14, 21, 42.",
      "Faktor 56 = 1, 2, 4, 7, 8, 14, 28, 56.",
      "Faktor persekutuan = 1, 2, 7, 14 → yang terbesar adalah 14.",
    ],
  },
  // --- 5 soal cerita KPK & FPB ---
  {
    id: "k11", kategori: "cerita", jenis: "pg",
    pertanyaan: "Lampu hias A menyala setiap 5 detik dan lampu hias B setiap 8 detik. Jika sekarang keduanya menyala bersama, berapa detik lagi keduanya menyala bersama lagi?",
    pilihan: ["20 detik", "30 detik", "40 detik", "45 detik"],
    jawaban: "40 detik",
    langkah: [
      "Kejadian berulang, kapan bersama lagi → gunakan KPK.",
      "Kelipatan 5 = 5, 10, 15, ..., 35, 40, ...",
      "Kelipatan 8 = 8, 16, 24, 32, 40, ...",
      "KPK dari 5 dan 8 adalah 40. Jadi, menyala bersama lagi setelah 40 detik.",
    ],
  },
  {
    id: "k12", kategori: "cerita", jenis: "pg",
    pertanyaan: "Ibu mempunyai 24 kue cokelat dan 32 kue keju. Kue akan dimasukkan ke dalam toples dengan jumlah masing-masing jenis yang sama banyak. Berapa toples terbanyak yang diperlukan?",
    pilihan: ["4 toples", "6 toples", "8 toples", "12 toples"],
    jawaban: "8 toples",
    langkah: [
      "Membagi sama banyak tanpa sisa → gunakan FPB.",
      "Faktor 24 = 1, 2, 3, 4, 6, 8, 12, 24.",
      "Faktor 32 = 1, 2, 4, 8, 16, 32.",
      "FPB dari 24 dan 32 adalah 8. Jadi, diperlukan 8 toples (isi: 3 kue cokelat dan 4 kue keju per toples).",
    ],
  },
  {
    id: "k13", kategori: "cerita", jenis: "pg",
    pertanyaan: "Bus X berangkat setiap 20 menit dan Bus Y setiap 25 menit. Jika keduanya berangkat bersama sekarang, berapa menit lagi berangkat bersama lagi?",
    pilihan: ["50 menit", "75 menit", "100 menit", "125 menit"],
    jawaban: "100 menit",
    langkah: [
      "Kejadian berulang → gunakan KPK.",
      "Kelipatan 20 = 20, 40, 60, 80, 100, ...",
      "Kelipatan 25 = 25, 50, 75, 100, ...",
      "KPK dari 20 dan 25 adalah 100. Jadi, berangkat bersama lagi setelah 100 menit.",
    ],
  },
  {
    id: "k14", kategori: "cerita", jenis: "pg",
    pertanyaan: "Pak Dodi memiliki tali sepanjang 36 meter dan 48 meter. Kedua tali dipotong menjadi beberapa bagian sama panjang tanpa sisa. Berapa panjang potongan terbesar yang dapat dibuat?",
    pilihan: ["6 meter", "8 meter", "12 meter", "18 meter"],
    jawaban: "12 meter",
    langkah: [
      "Memotong sama panjang tanpa sisa, cari yang terbesar → gunakan FPB.",
      "Faktor 36 = 1, 2, 3, 4, 6, 9, 12, 18, 36.",
      "Faktor 48 = 1, 2, 3, 4, 6, 8, 12, 16, 24, 48.",
      "FPB dari 36 dan 48 adalah 12. Jadi, panjang potongan terbesar adalah 12 meter.",
    ],
  },
  {
    id: "k15", kategori: "cerita", jenis: "pg",
    pertanyaan: "Sinta berenang setiap 3 hari dan Rani berenang setiap 5 hari. Jika hari ini mereka berenang bersama, berapa hari lagi mereka berenang bersama lagi?",
    pilihan: ["8 hari", "10 hari", "12 hari", "15 hari"],
    jawaban: "15 hari",
    langkah: [
      "Kejadian berulang → gunakan KPK.",
      "Kelipatan 3 = 3, 6, 9, 12, 15, ...",
      "Kelipatan 5 = 5, 10, 15, 20, ...",
      "KPK dari 3 dan 5 adalah 15. Jadi, mereka berenang bersama lagi 15 hari lagi.",
    ],
  },
];

export function predikatNilai(nilai: number): { teks: string; pesan: string; warna: string } {
  if (nilai >= 90) return { teks: "Hebat Sekali!", pesan: "Kamu luar biasa! Pertahankan prestasimu, Master Matematika sejati!", warna: "text-emerald-600" };
  if (nilai >= 80) return { teks: "Bagus!", pesan: "Kerja bagus! Sedikit lagi menuju sempurna, terus berlatih ya!", warna: "text-sky-brand-600" };
  if (nilai >= 70) return { teks: "Cukup Baik!", pesan: "Lumayan! Yuk pelajari lagi materi yang belum dikuasai.", warna: "text-amber-500" };
  return { teks: "Ayo Belajar Lagi!", pesan: "Jangan menyerah! Baca lagi materinya, coba simulasinya, lalu ulangi kuisnya. Kamu pasti bisa!", warna: "text-rose-500" };
}
