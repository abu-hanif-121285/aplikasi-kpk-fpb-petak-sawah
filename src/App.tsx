import { useCallback, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Dashboard from "./components/Dashboard";
import MateriPage from "./components/MateriPage";
import SimulasiPage from "./components/SimulasiPage";
import LatihanPage from "./components/LatihanPage";
import KuisPage from "./components/KuisPage";
import ProgresPage from "./components/ProgresPage";
import TentangPage from "./components/TentangPage";
import { ProgresProvider } from "./store/progress";
import type { HalamanId, TabMateri, TabSimulasi } from "./types";

export default function App() {
  const [halaman, setHalaman] = useState<HalamanId>("beranda");
  const [tabMateri, setTabMateri] = useState<TabMateri>("kpk");
  const [tabSimulasi, setTabSimulasi] = useState<TabSimulasi>("kpk");

  const pindah = useCallback((h: HalamanId, opsi?: { tabMateri?: TabMateri; tabSimulasi?: TabSimulasi }) => {
    if (opsi?.tabMateri) setTabMateri(opsi.tabMateri);
    if (opsi?.tabSimulasi) setTabSimulasi(opsi.tabSimulasi);
    setHalaman(h);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  return (
    <ProgresProvider>
      <div className="flex min-h-screen flex-col">
        <Header halaman={halaman} pindah={pindah} />

        <div className="flex-1">
          {halaman === "beranda" && <Dashboard pindah={pindah} />}
          {halaman === "materi" && <MateriPage tabAwal={tabMateri} />}
          {halaman === "simulasi" && <SimulasiPage tabAwal={tabSimulasi} />}
          {halaman === "latihan" && <LatihanPage />}
          {halaman === "kuis" && <KuisPage pindah={pindah} />}
          {halaman === "progres" && <ProgresPage pindah={pindah} />}
          {halaman === "tentang" && <TentangPage pindah={pindah} />}
        </div>

        <Footer />
      </div>
    </ProgresProvider>
  );
}
