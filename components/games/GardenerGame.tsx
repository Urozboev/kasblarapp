"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { speak } from "@/lib/speech";

type Plant = {
  id: number;
  watered: boolean;
  variant: string; // turli rangdagi gullar
};

const FLOWER_EMOJIS = ["🌻", "🌷", "🌼", "🌹", "🌺", "🌸"];
const DRY_EMOJI = "🥀";

function makePlants(): Plant[] {
  return Array.from({ length: 6 }, (_, i) => ({
    id: i,
    watered: false,
    variant: FLOWER_EMOJIS[i % FLOWER_EMOJIS.length],
  }));
}

export function GardenerGame() {
  const [plants, setPlants] = useState<Plant[]>(makePlants);
  const [won, setWon] = useState(false);

  const wateredCount = plants.filter((p) => p.watered).length;

  useEffect(() => {
    if (wateredCount === plants.length && !won) {
      setWon(true);
      speak("Ofarin! Hamma gullar gulladi!");
    }
  }, [wateredCount, plants.length, won]);

  const water = (id: number) => {
    setPlants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, watered: true } : p))
    );
    speak("Suv quydim!");
  };

  const reset = () => {
    setWon(false);
    setPlants(makePlants());
  };

  return (
    <div className="rounded-3xl bg-white p-5 shadow-md ring-1 ring-black/5 sm:p-8">
      {/* Holat panel */}
      <div className="mb-5 flex items-center justify-between">
        <div className="rounded-full bg-gardener-100 px-4 py-2 text-sm font-bold text-gardener-700">
          Gulladi: {wateredCount}/{plants.length}
        </div>
        <button
          onClick={reset}
          className="rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-200 active:scale-95"
        >
          🔁 Boshidan
        </button>
      </div>

      {/* Gullar bog'i */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {plants.map((p) => (
          <button
            key={p.id}
            onClick={() => !p.watered && water(p.id)}
            disabled={p.watered}
            className={`group relative aspect-square overflow-hidden rounded-3xl ring-2 transition no-select ${
              p.watered
                ? "bg-gradient-to-b from-sky-100 to-gardener-100 ring-gardener-300"
                : "bg-gradient-to-b from-amber-50 to-amber-100 ring-amber-200 hover:ring-amber-400 active:scale-95"
            }`}
            aria-label={p.watered ? "Gulladi" : "Suv ber"}
          >
            {/* Tuproq */}
            <div className="absolute inset-x-2 bottom-2 h-3 rounded-full bg-amber-800/30" />
            <div className="flex h-full items-center justify-center">
              <AnimatePresence mode="wait">
                {p.watered ? (
                  <motion.span
                    key="bloom"
                    initial={{ scale: 0.4, rotate: -25 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 12 }}
                    className="text-6xl drop-shadow-md sm:text-7xl"
                  >
                    {p.variant}
                  </motion.span>
                ) : (
                  <motion.span
                    key="dry"
                    initial={{ rotate: 0 }}
                    animate={{ rotate: [-2, 2, -2] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-6xl opacity-80 grayscale-[40%] sm:text-7xl"
                  >
                    {DRY_EMOJI}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            {!p.watered && (
              <span className="absolute right-2 top-2 rounded-full bg-sky-500 px-2.5 py-1 text-xs font-bold text-white shadow opacity-0 transition group-hover:opacity-100">
                💧 Suv ber
              </span>
            )}
          </button>
        ))}
      </div>

      {/* G'olib bo'lganidagi modal */}
      <AnimatePresence>
        {won && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          >
            <motion.div
              initial={{ scale: 0.7, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="w-full max-w-sm rounded-3xl bg-white p-7 text-center shadow-2xl"
            >
              <div className="mb-2 text-7xl">🌸</div>
              <h3
                className="text-3xl font-extrabold text-gardener-700"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Ofarin!
              </h3>
              <p className="mt-2 text-slate-600">Hamma gullar chiroyli gulladi 🌷</p>
              <button
                onClick={reset}
                className="mt-5 w-full rounded-full bg-gardener-500 px-6 py-3 font-bold text-white shadow-md hover:bg-gardener-600 active:scale-95"
              >
                Yana o'ynash
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
