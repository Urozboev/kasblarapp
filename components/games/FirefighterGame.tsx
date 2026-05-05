"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { speak } from "@/lib/speech";

type Fire = {
  id: number;
  x: number; // 0-100 (%)
  y: number; // 0-100 (%)
  size: number;
};

const GAME_DURATION = 30; // soniya
const TARGET_SCORE = 12;
const MAX_FIRES = 4;

export function FirefighterGame() {
  const [started, setStarted] = useState(false);
  const [fires, setFires] = useState<Fire[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [done, setDone] = useState<null | "win" | "lose">(null);
  const fireIdRef = useRef(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const spawnRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = () => {
    setStarted(true);
    setScore(0);
    setFires([]);
    setTimeLeft(GAME_DURATION);
    setDone(null);
  };

  const reset = () => {
    setStarted(false);
    setDone(null);
    setScore(0);
    setFires([]);
    setTimeLeft(GAME_DURATION);
  };

  const spawnFire = useCallback(() => {
    setFires((prev) => {
      if (prev.length >= MAX_FIRES) return prev;
      const newFire: Fire = {
        id: ++fireIdRef.current,
        x: 8 + Math.random() * 84,
        y: 12 + Math.random() * 72,
        size: 0.85 + Math.random() * 0.4,
      };
      return [...prev, newFire];
    });
  }, []);

  // Vaqt va olov paydo bo'lish taymerlari
  useEffect(() => {
    if (!started || done) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          if (spawnRef.current) clearInterval(spawnRef.current);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    spawnRef.current = setInterval(() => {
      spawnFire();
    }, 700);

    // Boshlanishida darhol bir nechta paydo bo'lsin
    spawnFire();
    setTimeout(spawnFire, 200);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (spawnRef.current) clearInterval(spawnRef.current);
    };
  }, [started, done, spawnFire]);

  // O'yin tugashi shartlari
  useEffect(() => {
    if (!started || done) return;
    if (score >= TARGET_SCORE) {
      setDone("win");
      speak("Yashasin! Sen botir o't o'chiruvchisan!");
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (spawnRef.current) clearInterval(spawnRef.current);
    } else if (timeLeft === 0) {
      setDone("lose");
      speak("Vaqt tugadi! Yana urinib ko'r.");
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (spawnRef.current) clearInterval(spawnRef.current);
    }
  }, [score, timeLeft, started, done]);

  const extinguish = (id: number) => {
    setFires((prev) => prev.filter((f) => f.id !== id));
    setScore((s) => s + 1);
  };

  // Boshlash sahifasi
  if (!started) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center shadow-md ring-1 ring-black/5 sm:p-12">
        <motion.div
          animate={{ rotate: [0, -5, 5, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-7xl sm:text-8xl"
        >
          🚒
        </motion.div>
        <h3
          className="mt-4 text-2xl font-extrabold text-firefighter-700 sm:text-3xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Tayyormisan?
        </h3>
        <p className="mx-auto mt-2 max-w-md text-slate-600">
          {GAME_DURATION} soniya ichida {TARGET_SCORE} ta olovni bos va o'chir.
        </p>
        <button
          onClick={start}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-firefighter-500 px-7 py-3.5 text-lg font-extrabold text-white shadow-lg hover:bg-firefighter-600 active:scale-95"
        >
          <span>🔥</span>
          <span>Boshla!</span>
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white p-4 shadow-md ring-1 ring-black/5 sm:p-6">
      {/* Holat panel */}
      <div className="mb-3 flex items-center justify-between">
        <div className="rounded-full bg-firefighter-100 px-4 py-2 text-sm font-bold text-firefighter-700">
          🔥 {score}/{TARGET_SCORE}
        </div>
        <div
          className={`rounded-full px-4 py-2 text-sm font-bold ${
            timeLeft <= 5
              ? "bg-red-100 text-red-700 animate-pulse"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          ⏱ {timeLeft}s
        </div>
      </div>

      {/* O'yin maydoni */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-gradient-to-b from-slate-800 via-slate-700 to-amber-900 ring-2 ring-firefighter-200 sm:aspect-[3/2]">
        {/* Yulduzlar/uchqunlar dekori */}
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <div className="absolute left-[10%] top-[15%] text-2xl">✨</div>
          <div className="absolute right-[15%] top-[25%] text-xl">✨</div>
          <div className="absolute left-[40%] top-[8%] text-lg">✨</div>
          <div className="absolute right-[35%] bottom-[20%] text-xl">✨</div>
        </div>

        {/* Olovlar */}
        <AnimatePresence>
          {fires.map((fire) => (
            <motion.button
              key={fire.id}
              onClick={() => extinguish(fire.id)}
              initial={{ scale: 0, rotate: -30 }}
              animate={{
                scale: fire.size,
                rotate: [0, -3, 3, 0],
              }}
              exit={{ scale: 0, opacity: 0, rotate: 90 }}
              transition={{
                scale: { type: "spring", stiffness: 200, damping: 12 },
                rotate: { duration: 0.5, repeat: Infinity },
              }}
              style={{ left: `${fire.x}%`, top: `${fire.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer text-6xl drop-shadow-lg active:scale-90 sm:text-7xl"
              aria-label="Olovni o'chir"
            >
              🔥
            </motion.button>
          ))}
        </AnimatePresence>

        {/* Yo'riqnoma */}
        {fires.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-white/60">
            Olov chiqishini kut...
          </div>
        )}
      </div>

      {/* G'olib modal */}
      <AnimatePresence>
        {done && (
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
              <div className="mb-2 text-7xl">{done === "win" ? "🏆" : "⏰"}</div>
              <h3
                className="text-3xl font-extrabold text-firefighter-700"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {done === "win" ? "Botir!" : "Vaqt tugadi"}
              </h3>
              <p className="mt-2 text-slate-600">
                {done === "win"
                  ? `Sen ${score} ta olovni o'chirding!`
                  : `Sen ${score} ta olovni o'chirding. Yana urin!`}
              </p>
              <button
                onClick={reset}
                className="mt-5 w-full rounded-full bg-firefighter-500 px-6 py-3 font-bold text-white shadow-md hover:bg-firefighter-600 active:scale-95"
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
