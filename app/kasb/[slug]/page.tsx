"use client";

import { useRouter } from "next/navigation";
import { notFound } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { getProfession } from "@/lib/data";
import { speak, stopSpeaking } from "@/lib/speech";
import { GardenerGame } from "@/components/games/GardenerGame";
import { DoctorGame } from "@/components/games/DoctorGame";
import { FirefighterGame } from "@/components/games/FirefighterGame";
import { PoliceGame } from "@/components/games/PoliceGame";

export default function ProfessionPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const profession = getProfession(slug);
  const router = useRouter();
  const [playing, setPlaying] = useState(false);

  if (!profession) {
    notFound();
  }

  const renderGame = () => {
    switch (profession.slug) {
      case "bog-bon":
        return <GardenerGame />;
      case "shifokor":
        return <DoctorGame />;
      case "ot-ochiruvchi":
        return <FirefighterGame />;
      case "politsiyachi":
        return <PoliceGame />;
    }
  };

  return (
    <main className={`min-h-screen ${profession.themeClasses.bg} pb-16`}>
      {/* Yuqori navigatsiya */}
      <nav className="sticky top-0 z-30 border-b border-black/5 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <button
            onClick={() => {
              stopSpeaking();
              router.push("/");
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm ring-1 ring-black/5 transition hover:bg-slate-50 active:scale-95"
          >
            <span aria-hidden>←</span>
            <span>Orqaga</span>
          </button>
          <span className="text-2xl">{profession.emoji}</span>
        </div>
      </nav>

      <div className="mx-auto max-w-5xl px-4 pt-6 sm:pt-10">
        <AnimatePresence mode="wait">
          {!playing ? (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              {/* Qahramon rasm */}
              <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5 sm:aspect-[16/8]">
                <Image
                  src={profession.heroImage}
                  alt={profession.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                  <h1
                    className="text-4xl font-extrabold text-white drop-shadow-lg sm:text-6xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {profession.name}
                  </h1>
                </div>
              </div>

              {/* Tanishtirish */}
              <section className="mb-8 rounded-3xl bg-white p-6 shadow-md ring-1 ring-black/5 sm:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <span className="text-3xl">{profession.emoji}</span>
                  <h2
                    className="text-xl font-bold text-slate-800 sm:text-2xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Bu kim?
                  </h2>
                </div>
                <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
                  {profession.intro}
                </p>
                <button
                  onClick={() => speak(profession.intro)}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-200 active:scale-95"
                >
                  <span>🔊</span>
                  <span>Ovoz bilan eshit</span>
                </button>
              </section>

              {/* Asboblar */}
              <section className="mb-8 rounded-3xl bg-white p-6 shadow-md ring-1 ring-black/5 sm:p-8">
                <h2
                  className="mb-4 text-xl font-bold text-slate-800 sm:text-2xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Asboblari
                </h2>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {profession.tools.map((tool, i) => (
                    <motion.button
                      key={tool.name}
                      onClick={() => speak(tool.name)}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.96 }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * i }}
                      className={`flex flex-col items-center gap-2 rounded-2xl p-4 ${profession.themeClasses.cardBg} ring-1 ring-black/5 transition`}
                    >
                      <span className="text-4xl">{tool.emoji}</span>
                      <span className="text-sm font-bold text-slate-700">
                        {tool.name}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </section>

              {/* O'yin tugmasi */}
              <section className="rounded-3xl bg-white p-6 shadow-md ring-1 ring-black/5 sm:p-8">
                <div className="flex flex-col items-center text-center">
                  <span className="mb-2 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
                    Mini o'yin
                  </span>
                  <h2
                    className="text-2xl font-bold text-slate-800 sm:text-3xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {profession.game.title}
                  </h2>
                  <p className="mt-2 max-w-md text-sm text-slate-600 sm:text-base">
                    {profession.game.description}
                  </p>
                  <button
                    onClick={() => {
                      stopSpeaking();
                      setPlaying(true);
                    }}
                    className={`mt-5 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-extrabold text-white shadow-lg transition hover:shadow-xl active:scale-95 sm:text-lg ${profession.themeClasses.accent}`}
                  >
                    <span>🎮</span>
                    <span>O'yinni boshla</span>
                  </button>
                </div>
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="game"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
            >
              <div className="mb-4 flex items-center justify-between">
                <h2
                  className="text-2xl font-bold text-slate-800 sm:text-3xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {profession.game.title}
                </h2>
                <button
                  onClick={() => setPlaying(false)}
                  className="rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm ring-1 ring-black/5 hover:bg-slate-50 active:scale-95"
                >
                  ✕ Yopish
                </button>
              </div>
              {renderGame()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
