# Kasblar — Bolalar uchun kasb o'rgatuvchi o'yin

Bog'cha yoshidagi bolalar (4–7 yosh) uchun kasblarni qiziqarli tarzda o'rgatuvchi Next.js ilovasi. Original [Kasblar Professions](https://apps.apple.com/us/app/kasblar-professions/id6584518159) ilovasi asosida yaratilgan.

## Tarkibi

4 ta kasb, har birida tanishtirish + 1 ta mini-o'yin:

| Kasb | Mini-o'yin |
|------|------------|
| 🌱 Bog'bon | **Gulga suv ber** — qarib qolgan gullarni topib suv quying |
| 🩺 Shifokor | **To'g'ri asbobni tanla** — bemorga mos asbobni toping |
| 🚒 O't o'chiruvchi | **Olovni o'chir** — 30 soniya ichida 12 ta olovni bosib o'chiring |
| 👮 Politsiyachi | **Svetofor o'yini** — faqat yashil chiroqda «Yur» tugmasini bosing |

## Texnologiyalar

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** — har bir kasbga alohida rang sxemasi
- **Framer Motion** — bolalarbop animatsiyalar
- **Web Speech API** — Uzbek tilida ovoz chiqarish (Nutqiy Olamdagi kabi, qo'shimcha xarajatsiz)
- **Next/Image** — Unsplash'dan real fotosuratlar

## Ishga tushirish

```bash
npm install
npm run dev
```

So'ngra brauzerda oching: [http://localhost:3000](http://localhost:3000)

Production uchun:

```bash
npm run build
npm start
```

## Tuzilishi

```
app/
├── layout.tsx              # Root layout, Google Fonts (Fredoka + Nunito)
├── page.tsx                # Bosh sahifa: 4 ta kasb kartasi
├── globals.css             # Global stillar
└── kasb/
    └── [slug]/
        └── page.tsx        # Har bir kasb sahifasi (tanishtirish + o'yin)

components/
├── ProfessionCard.tsx      # Bosh sahifadagi karta
└── games/
    ├── GardenerGame.tsx    # Gulga suv ber
    ├── DoctorGame.tsx      # To'g'ri asbobni tanla
    ├── FirefighterGame.tsx # Olovni o'chir
    └── PoliceGame.tsx      # Svetofor

lib/
├── data.ts                 # Kasblar haqida ma'lumot, rasm URL'lari
└── speech.ts               # Web Speech API yordamchisi
```

## Rasmlarni almashtirish

Real fotosuratlar `lib/data.ts` faylida `heroImage` maydonida saqlanadi. Ularni o'zingizning Unsplash, Pexels yoki boshqa manbangizdagi URL'lar bilan almashtirishingiz mumkin. Yangi domen qo'shsangiz, `next.config.ts` ichidagi `remotePatterns` ham yangilang:

```ts
images: {
  remotePatterns: [
    { protocol: "https", hostname: "images.unsplash.com" },
    { protocol: "https", hostname: "images.pexels.com" },
    // yangi domen shu yerga
  ],
},
```

## Audio (Uzbek tilida ovoz)

Web Speech API ishlatiladi. Brauzerda Uzbek (`uz-UZ`) ovozi bo'lmasa, eng yaqin variantga (rus, turk, ingliz) avtomatik o'tadi. iOS Safari'da yaxshi ishlaydi. Tashqi ovoz xizmatlariga (Google TTS, ElevenLabs) bog'lash uchun `lib/speech.ts` ichidagi `speak()` funksiyasini almashtirish kifoya.

## Yangi kasb qo'shish

1. `lib/data.ts` ichida `professions` massiviga yangi obyekt qo'shing.
2. `components/games/` ichida yangi o'yin komponentini yarating.
3. `app/kasb/[slug]/page.tsx` ichidagi `renderGame()` switch'ga yangi case qo'shing.

## Deploy

Vercel'ga deploy qilish eng oson:

```bash
npm i -g vercel
vercel
```

Yoki o'zingizning serveringizga `npm run build` natijasini joylang.
