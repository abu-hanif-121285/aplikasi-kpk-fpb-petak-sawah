import { motion } from "framer-motion";
import { Bus, Candy, Lightbulb, Lightbulb as LampuIkon, Ruler, Scissors } from "lucide-react";
import { ChipAngka, JudulKartu, Kartu, Tag } from "./ui";

// =============================================
// Matematika Ada di Sekitar Kita
// =============================================

function GarisWaktuBus() {
  // KPK 10 & 15 -> 30
  const titik10 = [0, 10, 20, 30];
  const titik15 = [0, 15, 30];
  return (
    <div className="rounded-2xl border-[3px] border-sky-brand-100 bg-sky-brand-50 p-4">
      <div className="relative mx-auto h-24 max-w-xl">
        {/* garis */}
        <div className="absolute left-0 right-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-sky-brand-300" />
        {Array.from({ length: 31 }).map((_, m) => (
          <span
            key={m}
            className="absolute top-1/2 h-2 w-0.5 -translate-y-1/2 bg-sky-brand-300"
            style={{ left: `${(m / 30) * 100}%` }}
          />
        ))}
        {/* titik bus A */}
        {titik10.map((t) => (
          <motion.span
            key={`a${t}`}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: t * 0.02 }}
            className="absolute -top-1 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-[3px] border-white bg-sky-brand-600 font-display text-[10px] font-extrabold text-white shadow"
            style={{ left: `${(t / 30) * 100}%`, top: "18%" }}
          >
            {t}
          </motion.span>
        ))}
        {/* titik bus B */}
        {titik15.map((t) => (
          <motion.span
            key={`b${t}`}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + t * 0.02 }}
            className="absolute flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-[3px] border-white bg-orange-500 font-display text-[10px] font-extrabold text-white shadow"
            style={{ left: `${(t / 30) * 100}%`, top: "62%" }}
          >
            {t}
          </motion.span>
        ))}
        {/* titik bertemu */}
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, type: "spring" }}
          className="absolute left-full top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-sun-400 font-display text-sm font-extrabold text-navy-900 shadow-lg pulse-ring"
        >
          30
        </motion.span>
      </div>
      <div className="mt-2 flex justify-center gap-5 text-xs font-extrabold">
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-sky-brand-600" /> Bus A (tiap 10 menit)</span>
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-orange-500" /> Bus B (tiap 15 menit)</span>
      </div>
    </div>
  );
}

export default function KehidupanNyata() {
  return (
    <div className="space-y-5">
      <div className="rounded-[26px] border-4 border-white bg-gradient-to-r from-violet-500 to-purple-600 p-6 text-center shadow-[0_14px_30px_rgba(91,33,182,0.3)]">
        <h3 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Matematika Ada di Sekitar Kita!</h3>
        <p className="mx-auto mt-2 max-w-2xl text-[15px] font-bold text-violet-100">
          KPK dan FPB bukan cuma di buku — mereka dipakai setiap hari! Lihat contoh-contoh seru berikut ini.
        </p>
      </div>

      {/* ---------- KPK: Jadwal Bus ---------- */}
      <Kartu>
        <JudulKartu icon={<Bus className="h-6 w-6" />}>
          <span className="flex flex-wrap items-center gap-2">Jadwal Bus <Tag warna="biru">Pakai KPK</Tag></span>
        </JudulKartu>
        <div className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[280px_1fr]">
          <img src={`${import.meta.env.BASE_URL}images/bus.webp`} alt="Dua bus berangkat bersama" className="h-44 w-full rounded-2xl border-[3px] border-sky-brand-100 object-cover lg:h-full" />
          <div className="space-y-3">
            <p className="rounded-2xl bg-sky-brand-50 p-4 text-[15px] font-semibold leading-relaxed text-navy-800">
              Bus A berangkat <b>setiap 10 menit</b> dan Bus B berangkat <b>setiap 15 menit</b>. Jika keduanya
              berangkat bersama-sama sekarang, <b>berapa menit lagi</b> mereka berangkat bersama-sama lagi?
            </p>
            <GarisWaktuBus />
            <div className="space-y-1.5 text-sm font-bold text-navy-800">
              <p>Kelipatan 10 = 10, 20, <span className="rounded bg-sun-400 px-1">30</span>, 40, ...</p>
              <p>Kelipatan 15 = 15, <span className="rounded bg-sun-400 px-1">30</span>, 45, ...</p>
            </div>
            <p className="rounded-xl bg-emerald-100 px-4 py-2.5 font-display text-base font-extrabold text-emerald-700">
              KPK dari 10 dan 15 = 30. Jadi, kedua bus berangkat bersama lagi setelah 30 menit!
            </p>
          </div>
        </div>
      </Kartu>

      {/* ---------- KPK: Lampu berkedip ---------- */}
      <Kartu>
        <JudulKartu icon={<LampuIkon className="h-6 w-6" />}>
          <span className="flex flex-wrap items-center gap-2">Lampu Berkedip <Tag warna="biru">Pakai KPK</Tag></span>
        </JudulKartu>
        <div className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[280px_1fr]">
          <img src={`${import.meta.env.BASE_URL}images/lampu.webp`} alt="Lampu merah dan biru berkedip" className="h-44 w-full rounded-2xl border-[3px] border-sky-brand-100 object-cover lg:h-full" />
          <div className="space-y-3">
            <p className="rounded-2xl bg-sky-brand-50 p-4 text-[15px] font-semibold leading-relaxed text-navy-800">
              Lampu merah berkedip <b>setiap 4 detik</b> dan lampu biru berkedip <b>setiap 6 detik</b>.
              Jika sekarang keduanya berkedip bersama, <b>kapan</b> keduanya berkedip bersama lagi?
            </p>
            <div className="rounded-2xl border-[3px] border-sky-brand-100 bg-white p-4">
              <div className="space-y-1.5 text-sm font-bold text-navy-800">
                <p>Detik ke- (merah): 4, 8, <span className="rounded bg-sun-400 px-1">12</span>, 16, 20, <span className="rounded bg-sun-400 px-1">24</span>, ...</p>
                <p>Detik ke- (biru): 6, <span className="rounded bg-sun-400 px-1">12</span>, 18, <span className="rounded bg-sun-400 px-1">24</span>, ...</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {[4, 8, 12, 16, 20, 24].map((n) => (
                  <ChipAngka key={n} nilai={n} kecil sorot={n === 12 ? "terpilih" : n === 24 ? "sama" : "tidak"} />
                ))}
              </div>
            </div>
            <p className="rounded-xl bg-emerald-100 px-4 py-2.5 font-display text-base font-extrabold text-emerald-700">
              KPK dari 4 dan 6 = 12. Kedua lampu berkedip bersama lagi setelah 12 detik!
            </p>
          </div>
        </div>
      </Kartu>

      {/* ---------- FPB: Membagikan permen ---------- */}
      <Kartu>
        <JudulKartu icon={<Candy className="h-6 w-6 text-pink-500" />}>
          <span className="flex flex-wrap items-center gap-2">Membagikan Permen <Tag warna="merahMuda">Pakai FPB</Tag></span>
        </JudulKartu>
        <div className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[280px_1fr]">
          <img src={`${import.meta.env.BASE_URL}images/permen.webp`} alt="Permen cokelat dan stroberi dimasukkan ke kantong" className="h-44 w-full rounded-2xl border-[3px] border-pink-100 object-cover lg:h-full" />
          <div className="space-y-3">
            <p className="rounded-2xl bg-pink-50 p-4 text-[15px] font-semibold leading-relaxed text-navy-800">
              Ibu memiliki <b>24 permen cokelat</b> dan <b>36 permen stroberi</b>. Semua permen akan dimasukkan
              ke dalam beberapa kantong dengan jumlah masing-masing jenis permen yang <b>sama</b> pada setiap kantong.
              <b> Berapa kantong terbanyak</b> yang bisa dibuat?
            </p>
            <div className="rounded-2xl border-[3px] border-pink-100 bg-white p-4">
              <p className="mb-2 font-display text-sm font-extrabold text-navy-800">FPB dari 24 dan 36 = 12 kantong</p>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0.6, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="rounded-xl border-2 border-pink-200 bg-pink-50 p-2 text-center"
                  >
                    <p className="text-[10px] font-extrabold text-pink-600">Kantong {i + 1}</p>
                    <p className="mt-1 text-[11px] font-bold text-navy-700">2 cokelat</p>
                    <p className="text-[11px] font-bold text-navy-700">3 stroberi</p>
                  </motion.div>
                ))}
                <div className="col-span-3 flex items-center justify-center rounded-xl border-2 border-dashed border-pink-200 p-2 text-xs font-bold text-pink-400 sm:col-span-6">
                  ... sampai kantong ke-12 (24 : 12 = 2 dan 36 : 12 = 3)
                </div>
              </div>
            </div>
            <p className="rounded-xl bg-emerald-100 px-4 py-2.5 font-display text-base font-extrabold text-emerald-700">
              FPB dari 24 dan 36 = 12. Jadi, dapat dibuat 12 kantong, masing-masing berisi 2 permen cokelat dan 3 permen stroberi!
            </p>
          </div>
        </div>
      </Kartu>

      {/* ---------- FPB: Memotong pita ---------- */}
      <Kartu>
        <JudulKartu icon={<Scissors className="h-6 w-6 text-orange-500" />}>
          <span className="flex flex-wrap items-center gap-2">Memotong Pita <Tag warna="merahMuda">Pakai FPB</Tag></span>
        </JudulKartu>
        <div className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[280px_1fr]">
          <img src={`${import.meta.env.BASE_URL}images/pita.webp`} alt="Pita dipotong menjadi bagian yang sama panjang" className="h-44 w-full rounded-2xl border-[3px] border-orange-100 object-cover lg:h-full" />
          <div className="space-y-3">
            <p className="rounded-2xl bg-orange-50 p-4 text-[15px] font-semibold leading-relaxed text-navy-800">
              Terdapat pita sepanjang <b>48 cm</b> dan <b>60 cm</b>. Kedua pita akan dipotong menjadi beberapa
              bagian dengan <b>panjang sama</b> dan <b>tanpa sisa</b>. Berapa <b>panjang potongan terbesar</b>?
            </p>
            <div className="space-y-2.5 rounded-2xl border-[3px] border-orange-100 bg-white p-4">
              {[
                { label: "Pita 48 cm", potong: 4, warna: "bg-rose-400", total: "48 : 12 = 4 potongan" },
                { label: "Pita 60 cm", potong: 5, warna: "bg-sky-brand-500", total: "60 : 12 = 5 potongan" },
              ].map((p) => (
                <div key={p.label}>
                  <p className="mb-1 text-xs font-extrabold text-navy-700">{p.label}</p>
                  <div className="flex gap-1">
                    {Array.from({ length: p.potong }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className={`h-8 flex-1 origin-left rounded-lg ${p.warna} flex items-center justify-center border-2 border-white/60 font-display text-[11px] font-extrabold text-white`}
                      >
                        12
                      </motion.div>
                    ))}
                  </div>
                  <p className="mt-0.5 text-[11px] font-bold text-navy-700">{p.total}</p>
                </div>
              ))}
            </div>
            <p className="rounded-xl bg-emerald-100 px-4 py-2.5 font-display text-base font-extrabold text-emerald-700">
              FPB dari 48 dan 60 = 12 cm. Jadi, panjang potongan terbesar adalah 12 cm!
            </p>
          </div>
        </div>
      </Kartu>

      {/* ---------- Catatan ---------- */}
      <div className="flex items-start gap-4 rounded-[26px] border-4 border-white bg-gradient-to-r from-sun-300 to-sun-400 p-5 shadow-[0_12px_26px_rgba(199,141,0,0.3)]">
        <Ruler className="mt-0.5 h-8 w-8 shrink-0 text-navy-800" />
        <div>
          <p className="font-display text-lg font-extrabold text-navy-900">Lihat polanya?</p>
          <p className="text-sm font-bold text-navy-800">
            Soal tentang <b>jadwal</b> atau <b>kejadian yang berulang</b> hampir selalu memakai <b>KPK</b>,
            sedangkan soal tentang <b>membagi sama banyak</b> atau <b>ukuran terbesar</b> memakai <b>FPB</b>.
            Latihan mengenali polanya di tab "Perbedaan KPK & FPB"!
          </p>
        </div>
        <Lightbulb className="hidden h-8 w-8 shrink-0 fill-sun-400 text-amber-600 sm:block" />
      </div>
    </div>
  );
}
