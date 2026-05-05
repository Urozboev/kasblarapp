"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { speak } from "@/lib/speech";

type Light = "red" | "yellow" | "green";

const TOTAL_ROUNDS = 8;

function nextLight(current: Light): Light {
  if (current === "red") return "green";
  if (current === "green") return "yellow";
  return "red";
}

export function PoliceGame() {
  const [light, setLight] = useState<Light>("red");
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [lastResult, setLastResult] = useState<"good" | "bad" | null>(null);
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);
  const advanceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Chiroqlarni almashtirish
  useEffect(() => {
    if (!started || done || lastResult !== null) return;
    const duration =
      light === "yellow" ? 800 : 1500 + Math.random() * 1500;
    advanceRef.current = setTimeout(() => {
      setLight((l) => nextLight(l));
    }, duration);
    return () => {
      if (advanceRef.current) clearTimeout(advanceRef.current);
    };
  }, [light, started, done, lastResult]);

  const handleGo = () => {
    if (done || lastResult) return;
    if (light === "green") {
      setLastResult("good");
      setScore((s) => s + 1);
      speak("Yashasin! To'g'ri!");
    } else {
      setLastResult("bad");
      speak("Xato! Faqat yashilda yur!");
    }

    setTimeout(() => {
      const nextRound = round + 1;
      if (nextRound >= TOTAL_ROUNDS) {
        setDone(true);
      } else {
        setRound(nextRound);
        setLastResult(null);
        // tasodifiy boshlanish chirog'i
        const lights: Light[] = ["red", "yellow", "green"];
        setLight(lights[Math.floor(Math.random() * 3)]);
      }
    }, 1100);
  };

  const start = () => {
    setStarted(true);
    setRound(0);
    setScore(0);
    setLastResult(null);
    setDone(false);
    setLight("red");
  };

  const reset = () => {
    setStarted(false);
    setRound(0);
    setScore(0);
    setLastResult(null);
    setDone(false);
    setLight("red");
  };

  if (!started) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center shadow-md ring-1 ring-black/5 sm:p-12">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-7xl sm:text-8xl"
        >
          🚦
        </motion.div>
        <h3
          className="mt-4 text-2xl font-extrabold text-police-700 sm:text-3xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Svetofor qoidalari
        </h3>
        <ul className="mx-auto mt-4 max-w-sm space-y-2 text-left text-slate-700">
          <li className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full bg-red-500" />
            <span><b>Qizil</b> — to'xta!</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full bg-yellow-400" />
            <span><b>Sariq</b> — kut, tayyor bo'l.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full bg-green-500" />
            <span><b>Yashil</b> — yur!</span>
          </li>
        </ul>
        <p className="mt-4 text-sm text-slate-600">
          {TOTAL_ROUNDS} marta to'g'ri javob ber.
        </p>
        <button
          onClick={start}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-police-500 px-7 py-3.5 text-lg font-extrabold text-white shadow-lg hover:bg-police-600 active:scale-95"
        >
          <span>🚓</span>
          <span>Boshla!</span>
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white p-5 shadow-md ring-1 ring-black/5 sm:p-8">
      {/* Holat */}
      <div className="mb-5 flex items-center justify-between">
        <div className="rounded-full bg-police-100 px-4 py-2 text-sm font-bold text-police-700">
          {round + 1} / {TOTAL_ROUNDS}
        </div>
        <div className="rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-800">
          ⭐ {score}
        </div>
      </div>

      {/* Svetofor */}
      <div className="mb-6 flex justify-center">
        <div className="relative flex flex-col items-center gap-3 rounded-3xl bg-slate-800 p-5 ring-4 ring-slate-700 shadow-2xl">
          {/* Tepa qoplama */}
          <div className="absolute -top-3 h-3 w-20 rounded-t-xl bg-slate-700" />
          {(["red", "yellow", "green"] as Light[]).map((color) => {
            const active = light === color;
            const colorClass = {
              red: active ? "bg-red-500 shadow-[0_0_30px_rgba(239,68,68,0.85)]" : "bg-red-900/50",
              yellow: active
                ? "bg-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.85)]"
                : "bg-yellow-900/40",
              green: active
                ? "bg-green-500 shadow-[0_0_30px_rgba(34,197,94,0.85)]"
                : "bg-green-900/50",
            }[color];
            return (
              <motion.div
                key={color}
                animate={active ? { scale: [1, 1.07, 1] } : {}}
                transition={{ duration: 0.7, repeat: Infinity }}
                className={`h-20 w-20 rounded-full border-2 border-black/30 ${colorClass} sm:h-24 sm:w-24`}
              />
            );
          })}
        </div>
      </div>

      {/* Yur tugmasi */}
      <div className="flex justify-center">
        <motion.button
          onClick={handleGo}
          whileTap={{ scale: 0.93 }}
          className="rounded-full bg-gradient-to-b from-police-400 to-police-600 px-12 py-5 text-2xl font-extrabold text-white shadow-xl ring-4 ring-police-200 transition active:shadow-md sm:px-16 sm:py-6 sm:text-3xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          🚶 YUR!
        </motion.button>
      </div>

      {/* Natija fidbeki */}
      <AnimatePresence>
        {lastResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`mt-5 rounded-2xl p-4 text-center text-base font-bold ${
              lastResult === "good"
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {lastResult === "good"
              ? "✅ To'g'ri! Yashilda yurish mumkin."
              : `❌ Xato! ${
                  light === "red"
                    ? "Qizilda to'xtash kerak."
                    : "Sariqda hali yurmaslik kerak."
                }`}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tugagandagi modal */}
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
              <div className="mb-2 text-7xl">
                {score >= TOTAL_ROUNDS - 1 ? "🏆" : score >= 5 ? "🎉" : "👍"}
              </div>
              <h3
                className="text-3xl font-extrabold text-police-700"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {score >= TOTAL_ROUNDS - 1
                  ? "A'lo!"
                  : score >= 5
                    ? "Yaxshi!"
                    : "Yana mashq qil!"}
              </h3>
              <p className="mt-2 text-slate-600">
                Natija: ⭐ {score}/{TOTAL_ROUNDS}
              </p>
              <button
                onClick={reset}
                className="mt-5 w-full rounded-full bg-police-500 px-6 py-3 font-bold text-white shadow-md hover:bg-police-600 active:scale-95"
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
