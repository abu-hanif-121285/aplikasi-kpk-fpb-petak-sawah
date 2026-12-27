import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Divide, Globe, LayoutGrid, Repeat } from "lucide-react";
import MateriKPK from "./MateriKPK";
import MateriFPB from "./MateriFPB";
import KehidupanNyata from "./KehidupanNyata";
import Perbedaan from "./Perbedaan";
import TrikPetakSawah from "./TrikPetakSawah";
import { Halaman } from "./ui";
import { useProgres } from "../store/progress";
import type { TabMateri } from "../types";
import { cn } from "../utils/cn";

const TAB: { id: TabMateri; label: string; ikon: typeof Repeat }[] = [
  { id: "kpk", label: "Materi KPK", ikon: Repeat },
  { id: "fpb", label: "Materi FPB", ikon: Divide },
  { id: "trik", label: "Trik Petak Sawah", ikon: LayoutGrid },
  { id: "kehidupan", label: "Di Sekitar Kita", ikon: Globe },
  { id: "perbedaan", label: "KPK vs FPB", ikon: BookOpen },
];

export default function MateriPage({ tabAwal = "kpk" }: { tabAwal?: TabMateri }) {
  const [tab, setTab] = useState<TabMateri>(tabAwal);
  const { tandaiKunjungan } = useProgres();

  useEffect(() => setTab(tabAwal), [tabAwal]);

  useEffect(() => {
    if (tab === "kpk") tandaiKunjungan("materiKPK");
    if (tab === "fpb") tandaiKunjungan("materiFPB");
    if (tab === "kehidupan") tandaiKunjungan("kehidupan");
    if (tab === "perbedaan") tandaiKunjungan("perbedaan");
    if (tab === "trik") tandaiKunjungan("trik");
  }, [tab, tandaiKunjungan]);

  return (
    <Halaman className="space-y-6">
      {/* Kepala halaman */}
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="title-outline font-display text-4xl font-extrabold sm:text-5xl">Materi Pembelajaran</h1>
        <p className="max-w-xl text-[15px] font-bold text-navy-700">
          Pilih topiknya, baca pelan-pelan, dan perhatikan animasinya. Tidak perlu terburu-buru!
        </p>
      </div>

      {/* Tab */}
      <div className="flex flex-wrap justify-center gap-2.5">
        {TAB.map(({ id, label, ikon: Ikon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={cn(
              "flex cursor-pointer items-center gap-2 rounded-2xl border-4 px-4 py-2.5 font-display text-sm font-extrabold transition-all sm:text-base",
              tab === id
                ? "border-white bg-sky-brand-600 text-white shadow-[0_5px_0_#1448a8]"
                : "border-white bg-white/80 text-navy-700 hover:-translate-y-0.5 hover:bg-white"
            )}
          >
            <Ikon className="h-5 w-5" />
            {label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
        >
          {tab === "kpk" && <MateriKPK />}
          {tab === "fpb" && <MateriFPB />}
          {tab === "trik" && <TrikPetakSawah />}
          {tab === "kehidupan" && <KehidupanNyata />}
          {tab === "perbedaan" && <Perbedaan />}
        </motion.div>
      </AnimatePresence>
    </Halaman>
  );
}
