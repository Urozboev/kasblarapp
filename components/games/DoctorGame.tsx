"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { speak } from "@/lib/speech";

type Case = {
  patient: string; // emoji
  symptom: string;
  correctTool: string; // tool emoji
};

type Tool = {
  emoji: string;
  name: string;
};

const TOOLS: Tool[] = [
  { emoji: "🌡️", name: "Termometr" },
  { emoji: "🩹", name: "Bog'lov" },
  { emoji: "💊", name: "Dori" },
  { emoji: "🩺", name: "Stetoskop" },
];

const CASES: Case[] = [
  { patient: "🤒", symptom: "Bemorda isitma bor.", correctTool: "🌡️" },
  { patient: "🤕", symptom: "Bemor jarohatlangan.", correctTool: "🩹" },
  { patient: "🤧", symptom: "Bemor shamollab qolgan.", correctTool: "💊" },
  { patient: "😷", symptom: "Bemorni tekshirish kerak.", correctTool: "🩺" },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function DoctorGame() {
  const [cases, setCases] = useState<Case[]>(() => shuffle(CASES));
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<"right" | "wrong" | null>(null);
  const [done, setDone] = useState(false);

  const current = cases[index];
  const shuffledTools = useMemo(() => shuffle(TOOLS), [index]);

  const handlePick = (toolEmoji: string) => {
    if (feedback) return;
    if (toolEmoji === current.correctTool) {
      setFeedback("right");
      setScore((s) => s + 1);
      speak("To'g'ri!");
    } else {
      setFeedback("wrong");
      speak("Xato. Yana urinib ko'r.");
    }
    setTimeout(() => {
      setFeedback(null);
      if (toolEmoji === current.correctTool) {
        if (index + 1 < cases.length) {
          setIndex((i) => i + 1);
        } else {
          setDone(true);
          speak("Yashasin! Sen yaxshi shifokor bo'lasan!");
        }
      }
    }, 900);
  };

  const reset = () => {
    setCases(shuffle(CASES));
    setIndex(0);
    setScore(0);
    setFeedback(null);
    setDone(false);
  };

  return (
    <div className="rounded-3xl bg-white p-5 shadow-md ring-1 ring-black/5 sm:p-8">
      {/* Holat */}
      <div className="mb-5 flex items-center justify-between">
        <div className="rounded-full bg-doctor-100 px-4 py-2 text-sm font-bold text-doctor-700">
          {index + 1} / {cases.length}
        </div>
        <div className="rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-800">
          ⭐ {score}
        </div>
      </div>

      {/* Bemor kartasi */}
      <div className="relative mb-6 overflow-hidden rounded-3xl bg-gradient-to-br from-doctor-50 to-doctor-100 p-8 text-center ring-1 ring-doctor-200/60 sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.patient + index}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <div className="text-7xl drop-shadow sm:text-8xl">
              {current.patient}
            </div>
            <p
              className="mt-4 text-lg font-bold text-slate-800 sm:text-xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {current.symptom}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Qaysi asbob kerak?
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Asboblar tanlovi */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {shuffledTools.map((tool) => {
          const isRight = feedback === "right" && tool.emoji === current.correctTool;
          const isWrong =
            feedback === "wrong" && tool.emoji !== current.correctTool;
          return (
            <motion.button
              key={tool.emoji}
              onClick={() => handlePick(tool.emoji)}
              whileTap={{ scale: 0.95 }}
              animate={
                isRight
                  ? { scale: [1, 1.2, 1], rotate: [0, -10, 10, 0] }
                  : isWrong
                    ? { x: [0, -8, 8, -8, 8, 0] }
                    : {}
              }
              transition={{ duration: 0.45 }}
              className={`group flex flex-col items-center gap-2 rounded-2xl bg-doctor-50 p-5 ring-2 transition no-select ${
                isRight
                  ? "ring-green-400 bg-green-50"
                  : "ring-doctor-200/60 hover:ring-doctor-400"
              }`}
            >
              <span className="text-5xl drop-shadow sm:text-6xl">
                {tool.emoji}
              </span>
              <span className="text-sm font-bold text-slate-700">
                {tool.name}
              </span>
            </motion.button>
          );
        })}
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
              <div className="mb-2 text-7xl">🎉</div>
              <h3
                className="text-3xl font-extrabold text-doctor-700"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Yashasin!
              </h3>
              <p className="mt-2 text-slate-600">
                Sen yaxshi shifokor bo'ldin! Natija: ⭐ {score}/{cases.length}
              </p>
              <button
                onClick={reset}
                className="mt-5 w-full rounded-full bg-doctor-500 px-6 py-3 font-bold text-white shadow-md hover:bg-doctor-600 active:scale-95"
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
