import { motion } from "framer-motion";
import { useMemo } from "react";
import { pohonFaktor, tataLetakPohon } from "../utils/math";

// =============================================
// Visualisasi Pohon Faktor (SVG interaktif)
// =============================================

const UNIT_X = 68;
const UNIT_Y = 68;
const R = 21;

export default function PohonFaktorView({ n, judul }: { n: number; judul?: string }) {
  const tataLetak = useMemo(() => tataLetakPohon(pohonFaktor(n)), [n]);

  const lebar = Math.max(tataLetak.jumlahDaun, 2) * UNIT_X + 24;
  const tinggi = (tataLetak.kedalaman + 1) * UNIT_Y + 40;

  const px = (x: number) => x * UNIT_X + UNIT_X / 2 + 12;
  const py = (y: number) => y * UNIT_Y + R + 16;

  return (
    <div className="w-full overflow-x-auto">
      {judul && (
        <p className="mb-2 text-center font-display text-base font-extrabold text-navy-800">{judul}</p>
      )}
      <svg
        viewBox={`0 0 ${lebar} ${tinggi}`}
        className="mx-auto min-w-[260px] max-w-full"
        style={{ width: Math.min(lebar, 420) }}
        role="img"
        aria-label={`Pohon faktor dari ${n}`}
      >
        {/* garis penghubung */}
        {tataLetak.edges.map((e, i) => {
          const dari = tataLetak.nodes[e.dari];
          const ke = tataLetak.nodes[e.ke];
          return (
            <motion.line
              key={`g-${i}`}
              x1={px(dari.x)}
              y1={py(dari.y) + R - 4}
              x2={px(ke.x)}
              y2={py(ke.y) - R + 4}
              stroke="#7cc4ff"
              strokeWidth={4}
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: 0.15 + ke.y * 0.2, duration: 0.4 }}
            />
          );
        })}

        {/* node */}
        {tataLetak.nodes.map((node, i) => (
          <motion.g
            key={`n-${i}`}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: node.y * 0.2, type: "spring", stiffness: 300, damping: 18 }}
          >
            <circle
              cx={px(node.x)}
              cy={py(node.y)}
              r={R}
              fill={node.prima ? "#ffc727" : "#1e6fe8"}
              stroke={node.prima ? "#c78d00" : "#1448a8"}
              strokeWidth={3.5}
            />
            <text
              x={px(node.x)}
              y={py(node.y)}
              textAnchor="middle"
              dominantBaseline="central"
              fill={node.prima ? "#0f2d5c" : "#ffffff"}
              fontSize={17}
              fontWeight={800}
              fontFamily="'Baloo 2', sans-serif"
            >
              {node.nilai}
            </text>
          </motion.g>
        ))}
      </svg>
      <p className="mt-1 text-center text-xs font-bold text-navy-700">
        <span className="inline-block h-3 w-3 rounded-full bg-sun-400 align-middle" /> = bilangan prima
        <span className="mx-2 inline-block h-3 w-3 rounded-full bg-sky-brand-600 align-middle" /> = dibagi lagi
      </p>
    </div>
  );
}
