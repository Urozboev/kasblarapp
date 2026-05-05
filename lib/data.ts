export type ProfessionSlug = "bog-bon" | "shifokor" | "ot-ochiruvchi" | "politsiyachi";

export type Profession = {
  slug: ProfessionSlug;
  name: string;
  emoji: string;
  /** Bolaga aytiladigan qisqacha tanishtirish */
  intro: string;
  /** Asboblari/buyumlari (matn + emoji) */
  tools: { emoji: string; name: string }[];
  /** Asosiy rasm (real foto) */
  heroImage: string;
  /** Yangi orqa fon rangi varianti */
  themeClasses: {
    /** Sahifaning umumiy fonida ishlatiladi */
    bg: string;
    /** Tugma va aksent ranglari */
    accent: string;
    /** Karta orqa fon */
    cardBg: string;
    /** Hex code, JS uchun (masalan, framer animatsiyasi) */
    primaryHex: string;
  };
  /** Mini-o'yin nomi va izohi */
  game: {
    title: string;
    description: string;
  };
};

export const professions: Profession[] = [
  {
    slug: "bog-bon",
    name: "Bog'bon",
    emoji: "🌱",
    intro:
      "Bog'bon — gullarni va daraxtlarni parvarish qiladigan kishi. U yer chopadi, urug' ekadi va o'simliklarga suv beradi.",
    tools: [
      { emoji: "💧", name: "Suvbidon" },
      { emoji: "🪴", name: "Tuvak" },
      { emoji: "🌻", name: "Gul" },
      { emoji: "🥕", name: "Sabzi" },
    ],
    heroImage:
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=1200&q=80&auto=format&fit=crop",
    themeClasses: {
      bg: "bg-gardener-50",
      accent: "bg-gardener-500 hover:bg-gardener-600",
      cardBg: "bg-gardener-100",
      primaryHex: "#22c55e",
    },
    game: {
      title: "Gulga suv ber",
      description:
        "Qarib qolgan gullarni topib suv quyib chiq. Hammasi gullasa — yutasan!",
    },
  },
  {
    slug: "shifokor",
    name: "Shifokor",
    emoji: "🩺",
    intro:
      "Shifokor — kasal odamlarni davolaydigan kishi. U bemorni tinglaydi, tashxis qo'yadi va dori beradi.",
    tools: [
      { emoji: "🩺", name: "Stetoskop" },
      { emoji: "💊", name: "Dori" },
      { emoji: "🌡️", name: "Termometr" },
      { emoji: "🩹", name: "Bog'lov" },
    ],
    heroImage:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80&auto=format&fit=crop",
    themeClasses: {
      bg: "bg-doctor-50",
      accent: "bg-doctor-500 hover:bg-doctor-600",
      cardBg: "bg-doctor-100",
      primaryHex: "#ef4444",
    },
    game: {
      title: "To'g'ri asbobni tanla",
      description:
        "Bemorga qaysi asbob kerakligini topib bos. Hammasini to'g'ri tanlasang — yutasan!",
    },
  },
  {
    slug: "ot-ochiruvchi",
    name: "O't o'chiruvchi",
    emoji: "🚒",
    intro:
      "O't o'chiruvchi — yong'inni o'chiradigan jasur kishi. U maxsus libos kiyadi va o't o'chirish mashinasi bilan keladi.",
    tools: [
      { emoji: "🚒", name: "Mashina" },
      { emoji: "💧", name: "Suv shlangi" },
      { emoji: "⛑️", name: "Dubulg'a" },
      { emoji: "🔥", name: "Olov" },
    ],
    heroImage:
      "https://images.unsplash.com/photo-1599793981445-fb20a2e1a48f?w=1200&q=80&auto=format&fit=crop",
    themeClasses: {
      bg: "bg-firefighter-50",
      accent: "bg-firefighter-500 hover:bg-firefighter-600",
      cardBg: "bg-firefighter-100",
      primaryHex: "#f97316",
    },
    game: {
      title: "Olovni o'chir",
      description:
        "Ekrandagi olovlarni tezroq bosib o'chir. 30 soniya ichida 12 ta olovni o'chirsang — yutasan!",
    },
  },
  {
    slug: "politsiyachi",
    name: "Politsiyachi",
    emoji: "👮",
    intro:
      "Politsiyachi — odamlarning xavfsizligini saqlaydigan kishi. U tartibni nazorat qiladi va yo'l harakatini boshqaradi.",
    tools: [
      { emoji: "🚓", name: "Mashina" },
      { emoji: "🚦", name: "Svetofor" },
      { emoji: "📣", name: "Hushtak" },
      { emoji: "🎩", name: "Telpak" },
    ],
    heroImage:
      "https://images.unsplash.com/photo-1453873531674-2151bcd01707?w=1200&q=80&auto=format&fit=crop",
    themeClasses: {
      bg: "bg-police-50",
      accent: "bg-police-500 hover:bg-police-600",
      cardBg: "bg-police-100",
      primaryHex: "#3b82f6",
    },
    game: {
      title: "Svetofor o'yini",
      description:
        "Faqat yashil chiroq yonganda «Yur!» tugmasini bos. Qizil chiroqda bossang — xato!",
    },
  },
];

export function getProfession(slug: string): Profession | undefined {
  return professions.find((p) => p.slug === slug);
}
