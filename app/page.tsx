"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { professions } from "@/lib/data";
import { ProfessionCard } from "@/components/ProfessionCard";
import { useEffect } from "react";
import { loadVoices, speak } from "@/lib/speech";

export default function HomePage() {
  useEffect(() => {
    // Brauzer ovozlarini oldindan yuklash (ba'zi brauzerlarda kechikadi)
    loadVoices();
  }, []);

  return (
    <main className="min-h-screen bg-cloudy paper-texture">
      <div className="mx-auto max-w-5xl px-5 pb-16 pt-10 sm:pt-16">
        {/* Sarlavha */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10 text-center sm:mb-14"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-700 shadow-sm ring-1 ring-amber-200/60">
            <span>🎓</span>
            <span>Bolalar uchun ta'limiy o'yin</span>
          </div>
          <h1
            className="text-5xl font-extrabold tracking-tight text-slate-800 sm:text-7xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Kasblar
          </h1>
          <p className="mx-auto mt-3 max-w-md text-base text-slate-600 sm:mt-4 sm:text-lg">
            Bog'cha yoshidagi bolalar uchun kasb tanishtiruvchi qiziqarli o'yinlar.
          </p>

          <button
            onClick={() =>
              speak(
                "Salom! Bu yerda sen to'rt xil kasb bilan tanishasan. Birini tanla!"
              )
            }
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-amber-900 shadow-md transition hover:bg-amber-300 hover:shadow-lg active:scale-95"
          >
            <span className="text-base">🔊</span>
            <span>Ovoz bilan eshit</span>
          </button>
        </motion.header>

        {/* Kasblar gridi */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.1, delayChildren: 0.2 },
            },
          }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6"
        >
          {professions.map((p) => (
            <motion.div
              key={p.slug}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { type: "spring", stiffness: 80, damping: 14 },
                },
              }}
            >
              <Link href={`/kasb/${p.slug}`} aria-label={`${p.name} sahifasiga o'tish`}>
                <ProfessionCard profession={p} />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-12 text-center text-xs text-slate-400"
        >
          <p>Bolaning kelajagi — uning bilimida 💡</p>
        </motion.footer>
      </div>
    </main>
  );
}
