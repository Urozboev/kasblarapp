"use client";

/**
 * Brauzerning ichki Web Speech API'si orqali matnni ovoz qilish.
 * Uzbek uchun tilda mos ovoz topilmasa, eng yaqin variantni tanlaydi (uz, ru, tr, en).
 */
export function speak(text: string, options?: { rate?: number; pitch?: number }) {
  if (typeof window === "undefined") return;
  if (!("speechSynthesis" in window)) return;

  // Avvalgi nutqlarni to'xtatish
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = options?.rate ?? 0.95;
  utterance.pitch = options?.pitch ?? 1.05;

  const voices = window.speechSynthesis.getVoices();

  // Tilga ustunlik berib ovoz tanlash
  const preferred = ["uz", "uz-UZ", "ru", "ru-RU", "tr", "tr-TR", "en"];
  let chosen: SpeechSynthesisVoice | undefined;
  for (const code of preferred) {
    chosen = voices.find((v) => v.lang.toLowerCase().startsWith(code));
    if (chosen) break;
  }
  if (chosen) utterance.voice = chosen;
  utterance.lang = chosen?.lang ?? "uz-UZ";

  window.speechSynthesis.speak(utterance);
}

/** Nutqni tezda to'xtatish */
export function stopSpeaking() {
  if (typeof window === "undefined") return;
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
}

/** Brauzer ovozlarini tayyor bo'lishi uchun kutish (ba'zi brauzerlarda kechikadi) */
export function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      resolve([]);
      return;
    }
    const existing = window.speechSynthesis.getVoices();
    if (existing.length > 0) {
      resolve(existing);
      return;
    }
    window.speechSynthesis.onvoiceschanged = () => {
      resolve(window.speechSynthesis.getVoices());
    };
  });
}
