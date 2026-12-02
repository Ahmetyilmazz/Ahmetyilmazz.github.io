import { sameInAll, type Localized } from "@/i18n/config";
import { site } from "./site";

export type AppCategory = "game" | "education" | "family" | "tools" | "productivity";

/** Google Play'de yayında olan uygulamalar. Ad ve açıklamalar mağaza sayfasındaki resmi TR/EN metinlerdir. */
export interface PlayApp {
  packageId: string;
  name: Localized;
  tagline: Localized;
  category: AppCategory;
  icon: Localized;
  /** Bir şirket adına geliştirildiyse şirketin adı. */
  developedFor?: string;
}

export const playStoreUrl = (packageId: string) => `https://play.google.com/store/apps/details?id=${packageId}`;

export const oreltek = {
  name: "ORELTEK",
  playStore: "https://play.google.com/store/apps/dev?id=5885838324595841422",
} as const;

const personalApps: PlayApp[] = [
  {
    packageId: "app.ahmetylmzzz.words",
    name: { tr: "Kelengo: İngilizce Kelimeler", en: "Kelengo: English Vocabulary" },
    tagline: {
      tr: "İngilizce kelime ezberle: A1–C2 arası 6.000 kelime, telaffuz, test. İnternetsiz.",
      en: "Learn English words from A1 to C2: 6,000 words, audio, quizzes. Works offline.",
    },
    category: "education",
    icon: sameInAll("/images/apps/kelengo.webp"),
  },
  {
    packageId: "com.ahmetylmzzz.learnWord",
    name: { tr: "11 Dilde Kelime Öğren", en: "Learn Words in 11 Languages" },
    tagline: {
      tr: "Sesli telaffuz ve eşleştirme oyunlarıyla yabancı dil öğrenmek artık çok kolay.",
      en: "Learn a foreign language with audio pronunciation and matching games.",
    },
    category: "education",
    icon: sameInAll("/images/apps/learn-words.webp"),
  },
  {
    packageId: "app.ahmetylmzzz.matematik",
    name: { tr: "Temel Matematik", en: "Basic Math: Fun Adventure" },
    tagline: {
      tr: "Matematiği sevdiren eğlenceli macera! Topla, çıkar ve rekorlar kır.",
      en: "A fun math adventure that makes you love math! Add, subtract and break records.",
    },
    category: "education",
    icon: sameInAll("/images/apps/temel-matematik.webp"),
  },
  {
    packageId: "app.ahmetylmzzz.solo_test",
    name: sameInAll("Solo Test"),
    tagline: {
      tr: "Zekanı test etmeye hazır mısın? Stratejini kur, en az piyonu bırak.",
      en: "Test your intelligence. Plan your strategy and leave the fewest pegs.",
    },
    category: "game",
    icon: sameInAll("/images/apps/solo-test.webp"),
  },
];

const companyApps: PlayApp[] = [
  {
    packageId: "com.oreltek.gorevlerim",
    name: { tr: "Görevlerim: Çocuk Ödül Tablosu", en: "MyRoutines: Kids Reward Chart" },
    tagline: {
      tr: "Çocuklara rutin kazandıran görev ve ödül tablosu. Yıldız topla, ödülü kazan!",
      en: "Chore chart and reward app for kids. Build routines, earn stars, win rewards!",
    },
    category: "family",
    icon: { tr: "/images/apps/gorevlerim-tr.webp", en: "/images/apps/gorevlerim-en.webp" },
    developedFor: oreltek.name,
  },
  {
    packageId: "com.oreltek.tamga",
    name: sameInAll("ORELTEK Tamga"),
    tagline: {
      tr: "İnternetsiz çalışan, telefon kilidiyle korunan iki adımlı doğrulama kodları.",
      en: "Two-step verification codes that work offline, protected by your phone lock.",
    },
    category: "tools",
    icon: sameInAll("/images/apps/oreltek-tamga.webp"),
    developedFor: oreltek.name,
  },
  {
    packageId: "com.oreltek_solo_test",
    name: { tr: "Solo Test: Zeka Oyunu", en: "Peg Solitaire: Brain Puzzle" },
    tagline: {
      tr: "Klasik zeka oyunu Solo Test: 5 farklı tahta, 500 seviye ve günlük bulmaca.",
      en: "The classic peg solitaire brain game: 5 boards, 500 levels and a daily puzzle.",
    },
    category: "game",
    icon: sameInAll("/images/apps/oreltek-solo-test.webp"),
    developedFor: oreltek.name,
  },
  {
    packageId: "com.oreltek.bocekoyunu",
    name: { tr: "Cöcük Böcük: Hamam Böceği Avı", en: "Cöcük Böcük: Cockroach Smash" },
    tagline: {
      tr: "Taraftarı, uykucusu, fenomeniyle hamam böcekleri evi bastı! Terliği kap, vur!",
      en: "The fan, the sleepyhead, the influencer: roaches took the house. Grab a slipper!",
    },
    category: "game",
    icon: sameInAll("/images/apps/cocuk-bocuk.webp"),
    developedFor: oreltek.name,
  },
  {
    packageId: "com.oreltek.wordlume",
    name: { tr: "Wordlume: İngilizce Kelime", en: "Wordlume: English Vocabulary" },
    tagline: {
      tr: "İngilizce kelime öğren: 5.900+ kelime, sesli kartlar, akıllı tekrar. A1–C2",
      en: "Learn English vocabulary: 5,900+ words, audio flashcards, smart review. A1–C2",
    },
    category: "education",
    icon: sameInAll("/images/apps/wordlume.webp"),
    developedFor: oreltek.name,
  },
  {
    packageId: "com.oreltek.nusha",
    name: { tr: "ORELTEK Nüsha: Belge Tarayıcı", en: "ORELTEK Nusha: Document Scan" },
    tagline: {
      tr: "Belge, tahta ve ekran tara; temiz PDF yap. İnternetsiz, hesapsız, reklamsız.",
      en: "Snap any page, get a clean PDF in seconds. Works offline. No account, no ads.",
    },
    category: "productivity",
    icon: sameInAll("/images/apps/oreltek-nusha.webp"),
    developedFor: oreltek.name,
  },
];

export const appGroups = [
  { id: "personal", developer: null, storePage: site.socials.googlePlay, apps: personalApps },
  { id: "company", developer: oreltek.name, storePage: oreltek.playStore, apps: companyApps },
] as const;

export const playApps: PlayApp[] = [...personalApps, ...companyApps];
