import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Divide, Repeat } from "lucide-react";
import SimulasiKPK from "./SimulasiKPK";
import SimulasiFPB from "./SimulasiFPB";
import { Halaman } from "./ui";
import type { TabSimulasi } from "../types";
import { cn } from "../utils/cn";

export default function SimulasiPage({ tabAwal = "kpk" }: { tabAwal?: TabSimulasi }) {
  const [tab, setTab] = useState<TabSimulasi>(tabAwal);
  useEffect(() => setTab(tabAwal), [tabAwal]);

  return (
    <Halaman className="space-y-6">
      {/* Kepala halaman */}
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="title-outline font-display text-4xl font-extrabold sm:text-5xl">Simulasi Interaktif</h1>
        <p className="max-w-xl text-[15px] font-bold text-navy-700">
          Masukkan angka favoritmu dan biarkan komputer menggambar semuanya untukmu. Ayo bereksperimen!
        </p>
      </div>

      {/* Tab */}
      <div className="flex flex-wrap justify-center gap-2.5">
        <button
          onClick={() => setTab("kpk")}
          className={cn(
            "flex cursor-pointer items-center gap-2 rounded-2xl border-4 px-5 py-2.5 font-display text-sm font-extrabold transition-all sm:text-base",
            tab === "kpk"
              ? "border-white bg-sky-brand-600 text-white shadow-[0_5px_0_#1448a8]"
              : "border-white bg-white/80 text-navy-700 hover:-translate-y-0.5 hover:bg-white"
          )}
        >
          <Repeat className="h-5 w-5" />
          Simulasi KPK
        </button>
        <button
          onClick={() => setTab("fpb")}
          className={cn(
            "flex cursor-pointer items-center gap-2 rounded-2xl border-4 px-5 py-2.5 font-display text-sm font-extrabold transition-all sm:text-base",
            tab === "fpb"
              ? "border-white bg-emerald-500 text-white shadow-[0_5px_0_#15803d]"
              : "border-white bg-white/80 text-navy-700 hover:-translate-y-0.5 hover:bg-white"
          )}
        >
          <Divide className="h-5 w-5" />
          Simulasi FPB
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
        >
          {tab === "kpk" ? <SimulasiKPK /> : <SimulasiFPB />}
        </motion.div>
      </AnimatePresence>
    </Halaman>
  );
}
