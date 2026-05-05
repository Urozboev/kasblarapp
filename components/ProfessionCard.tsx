"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Profession } from "@/lib/data";

export function ProfessionCard({ profession }: { profession: Profession }) {
  return (
    <motion.div
      whileHover={{ y: -6, rotate: -0.5 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`group relative overflow-hidden rounded-3xl ${profession.themeClasses.cardBg} shadow-lg ring-1 ring-black/5 transition-shadow hover:shadow-2xl`}
    >
      {/* Rasm qismi */}
      <div className="relative h-44 w-full overflow-hidden sm:h-52">
        <Image
          src={profession.heroImage}
          alt={profession.name}
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority
        />
        {/* Qoraytirish gradienti */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        {/* Emoji belgi */}
        <div className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-2xl shadow-md backdrop-blur">
          {profession.emoji}
        </div>
      </div>

      {/* Matn qismi */}
      <div className="relative p-5">
        <h2
          className="text-2xl font-bold text-slate-800 sm:text-3xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {profession.name}
        </h2>
        <p className="mt-1.5 line-clamp-2 text-sm text-slate-600 sm:text-base">
          {profession.intro}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex -space-x-1">
            {profession.tools.slice(0, 4).map((t, i) => (
              <span
                key={i}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-base shadow-sm ring-2 ring-white"
                title={t.name}
              >
                {t.emoji}
              </span>
            ))}
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold text-white shadow-md ${profession.themeClasses.accent}`}
          >
            <span>O'yna</span>
            <span aria-hidden>→</span>
          </span>
        </div>
      </div>
    </motion.div>
  );
}
