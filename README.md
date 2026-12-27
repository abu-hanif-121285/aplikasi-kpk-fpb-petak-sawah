# Petualangan Matematika: KPK & FPB

Aplikasi pembelajaran interaktif untuk siswa **kelas 6 SD** — belajar **KPK** (Kelipatan Persekutuan Terkecil) dan **FPB** (Faktor Persekutuan Terbesar) dengan cara yang mudah, visual, dan menyenangkan.

**Created by Wiyanto Abu Hanif**

## Fitur

- **Dashboard** — beranda ceria dengan menu belajar, indikator progres, dan pencapaian.
- **Materi KPK & FPB** — penjelasan bahasa sederhana + animasi langkah demi langkah (daftar kelipatan/faktor, faktorisasi prima, pohon faktor).
- **Trik Petak Sawah** — metode cepat mencari KPK & FPB sekaligus dengan contoh animasi 48 & 60 plus fitur coba-sendiri.
- **Simulasi Interaktif** — masukkan dua bilangan, lihat daftar kelipatan/faktor otomatis, sorotan persekutuan, garis bilangan animasi (KPK), pohon faktor + ilustrasi pengelompokan benda (FPB).
- **Matematika Ada di Sekitar Kita** — 4 contoh penerapan nyata (jadwal bus, lampu berkedip, membagikan permen, memotong pita).
- **Perbedaan KPK & FPB** — tabel perbandingan, tips mudah, dan kuis kilat "KPK atau FPB?".
- **Latihan Soal** — 10 soal KPK + 10 soal FPB + 5 soal cerita, pilihan ganda & isian, pembahasan bertahap, skor, dan pesan motivasi.
- **Kuis Evaluasi** — 15 soal campuran dengan navigasi soal, konfirmasi pengumpulan, nilai otomatis `(benar/15 × 100)`, predikat, pembahasan lengkap, dan rekomendasi belajar.
- **Gamifikasi** — bintang, badge "Jago KPK", "Jago FPB", "Master Matematika", dan perayaan confetti untuk nilai 100.
- **Penyimpanan** — progres belajar tersimpan otomatis di `localStorage` browser.

## Teknologi

- React 19 + TypeScript + Vite
- Tailwind CSS 4
- Framer Motion (animasi), Lucide React (ikon), canvas-confetti (perayaan)
- Penyimpanan progres: `localStorage` (tanpa backend — seluruh aplikasi berjalan di browser)

## Struktur Folder

```
├── index.html                  # Shell HTML + font Google
├── public/images/              # Ilustrasi (hero, bus, lampu, permen, pita, maskot)
├── src/
│   ├── App.tsx                 # Navigasi antar halaman
│   ├── main.tsx                # Entry point
│   ├── index.css               # Tema & gaya global
│   ├── types.ts                # Tipe navigasi
│   ├── data/questions.ts       # Bank soal latihan & kuis + pembahasan
│   ├── store/progress.tsx      # State progres + localStorage
│   ├── utils/math.ts           # Fungsi KPK, FPB, faktorisasi prima, pohon faktor
│   └── components/             # Semua halaman & komponen UI
│       ├── Dashboard.tsx, Header.tsx, Footer.tsx, ui.tsx
│       ├── MateriPage.tsx, MateriKPK.tsx, MateriFPB.tsx
│       ├── KehidupanNyata.tsx, Perbedaan.tsx
│       ├── SimulasiPage.tsx, SimulasiKPK.tsx, SimulasiFPB.tsx
│       ├── LatihanPage.tsx, KuisPage.tsx
│       ├── ProgresPage.tsx, TentangPage.tsx, PohonFaktor.tsx
```

## Petunjuk Instalasi

Syarat: **Node.js 18+** terpasang di komputer.

```bash
npm install
```

## Menjalankan Aplikasi (Lokal)

Mode pengembangan:

```bash
npm run dev
```

Buka alamat yang muncul (biasanya `http://localhost:5173`) di browser.

Build produksi + pratinjau:

```bash
npm run build
npm run preview
```

## Petunjuk Deployment (Online)

Hasil `npm run build` ada di folder `dist/` (statis, bisa di-host di mana saja):

- **Netlify / Vercel**: hubungkan repositori, build command `npm run build`, output `dist`.
- **GitHub Pages**: unggah isi folder `dist/` ke branch `gh-pages`.
- **Hosting statis lain**: cukup unggah isi folder `dist/`.

Karena seluruh data disimpan di `localStorage` browser pengguna, tidak diperlukan server/database tambahan.
