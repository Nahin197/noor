import type {
  PrayerAdjustments,
  PrayerNotificationPreferences,
  SourceType,
} from "@/types/database";

export interface DefaultCategorySeed {
  name: string;
  description: string;
  icon: string;
}

export const DEFAULT_CATEGORIES: DefaultCategorySeed[] = [
  {
    name: "Morning & Evening",
    description: "Adhkar and supplications for dawn and dusk.",
    icon: "Sunrise",
  },
  {
    name: "Salah",
    description: "Duas recited before, during, and after daily prayers.",
    icon: "MoonStar",
  },
  {
    name: "Protection",
    description: "Seeking Allah's refuge from harm, fear, and hardship.",
    icon: "Shield",
  },
  {
    name: "Forgiveness",
    description: "Istighfar and heartfelt repentance.",
    icon: "HeartHandshake",
  },
  {
    name: "Gratitude",
    description: "Praising and thanking Allah for His countless blessings.",
    icon: "Sparkles",
  },
  {
    name: "Sleep",
    description: "Peaceful supplications before sleeping and upon waking.",
    icon: "BedDouble",
  },
  {
    name: "Study & Knowledge",
    description: "Duas for beneficial knowledge, focus, and wisdom.",
    icon: "BookOpen",
  },
  {
    name: "Travel",
    description: "Supplications for safe journeys and returning home.",
    icon: "Compass",
  },
  {
    name: "Daily Life",
    description: "Duas for eating, entering home, and everyday moments.",
    icon: "Home",
  },
  {
    name: "Personal Duas",
    description: "Your own heartfelt personal prayers and notes.",
    icon: "Heart",
  },
];

export interface DefaultTasbihPresetSeed {
  title: string;
  arabic_text: string;
  bangla_pronunciation: string;
  bangla_meaning: string;
  target_count: number;
}

export const DEFAULT_TASBIH_PRESETS: DefaultTasbihPresetSeed[] = [
  {
    title: "SubhanAllah",
    arabic_text: "سُبْحَانَ اللَّهِ",
    bangla_pronunciation: "সুবহানাল্লাহ",
    bangla_meaning: "আল্লাহ অতি পবিত্র ও মহান",
    target_count: 33,
  },
  {
    title: "Alhamdulillah",
    arabic_text: "الْحَمْدُ لِلَّهِ",
    bangla_pronunciation: "আলহামদুলিল্লাহ",
    bangla_meaning: "সকল প্রশংসা আল্লাহর জন্য",
    target_count: 33,
  },
  {
    title: "Allahu Akbar",
    arabic_text: "اللَّهُ أَكْبَرُ",
    bangla_pronunciation: "আল্লাহু আকবার",
    bangla_meaning: "আল্লাহ সর্বশ্রেষ্ঠ",
    target_count: 34,
  },
  {
    title: "Astaghfirullah",
    arabic_text: "أَسْتَغْفِرُ اللَّهَ",
    bangla_pronunciation: "আস্তাগফিরুল্লাহ",
    bangla_meaning: "আমি আল্লাহর কাছে ক্ষমা প্রার্থনা করছি",
    target_count: 100,
  },
  {
    title: "La ilaha illallah",
    arabic_text: "لَا إِلَهَ إِلَّا اللَّهُ",
    bangla_pronunciation: "লা ইলাহা ইল্লাল্লাহ",
    bangla_meaning: "আল্লাহ ছাড়া কোনো সত্য উপাস্য নেই",
    target_count: 100,
  },
];

export interface SampleDuaSeed {
  title: string;
  categoryName: string;
  arabic_text: string;
  bangla_pronunciation: string;
  bangla_meaning: string;
  english_translation: string;
  source_type: SourceType;
  source_reference: string;
  tags: string[];
  personal_notes: string;
}

export const AUTHENTIC_SAMPLE_DUAS: SampleDuaSeed[] = [
  {
    title: "Dua Before Sleeping",
    categoryName: "Sleep",
    arabic_text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    bangla_pronunciation: "বিসমিকা আল্লাহুম্মা আমূতু ওয়া আহ্ইয়া",
    bangla_meaning:
      "হে আল্লাহ! আপনারই নামে আমি মৃত্যুবরণ করি (ঘুমাই) এবং আপনারই নামে জীবিত হই (জাগ্রত হই)।",
    english_translation: "In Your name, O Allah, I die and I live.",
    source_type: "Hadith",
    source_reference: "Sahih al-Bukhari 6324",
    tags: ["sleep", "night", "sunnah"],
    personal_notes: "Recite calmly before going to sleep.",
  },
  {
    title: "Dua After Waking Up",
    categoryName: "Morning & Evening",
    arabic_text:
      "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    bangla_pronunciation:
      "আলহামদুলিল্লাহিল্লাযী আহ্ইয়ানা বা'দা মা আমাতানা ওয়া ইলাইহিন নুশূর",
    bangla_meaning:
      "সকল প্রশংসা সেই আল্লাহর জন্য, যিনি আমাদেরকে মৃত্যুর (ঘুমের) পর পুনরায় জীবন দান করেছেন এবং তাঁরই দিকে আমাদের প্রত্যাবর্তন।",
    english_translation:
      "All praise is for Allah who gave us life after having taken it from us, and unto Him is the resurrection.",
    source_type: "Hadith",
    source_reference: "Sahih al-Bukhari 6312",
    tags: ["morning", "gratitude", "waking"],
    personal_notes: "Start the day with gratitude upon waking.",
  },
  {
    title: "Dua for Knowledge (Rabbi Zidni Ilma)",
    categoryName: "Study & Knowledge",
    arabic_text: "رَبِّ زِدْنِي عِلْمًا",
    bangla_pronunciation: "রাব্বি যিদনী ইলমা",
    bangla_meaning: "হে আমার প্রতিপালক! আমার জ্ঞান বৃদ্ধি করে দিন।",
    english_translation: "My Lord, increase me in knowledge.",
    source_type: "Quran",
    source_reference: "Surah Taha (20:114)",
    tags: ["knowledge", "study", "quran"],
    personal_notes: "Recite before studying or starting meaningful work.",
  },
  {
    title: "Sayyidul Istighfar (Master Supplication for Forgiveness)",
    categoryName: "Forgiveness",
    arabic_text:
      "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    bangla_pronunciation:
      "আল্লাহুম্মা আনতা রাব্বী লা ইলাহা ইল্লা আনতা, খালাকতানী ওয়া আনা আবদুকা, ওয়া আনা আলা আহদিকা ওয়া ওয়া'দিকা মাসতাতা'তু, আউযু বিকা মিন শাররি মা সানা'তু, আবূউ লাকা বিনি'মাতিকা আলাইয়া ওয়া আবূউ লাকা বিযাম্বী, ফাগফিরলী, ফাইন্নাহু লা ইয়াগফিরুয যুনূবা ইল্লা আনতা।",
    bangla_meaning:
      "হে আল্লাহ! আপনি আমার প্রতিপালক, আপনি ছাড়া কোনো সত্য উপাস্য নেই। আপনি আমাকে সৃষ্টি করেছেন এবং আমি আপনার বান্দা। আমি আমার সাধ্যানুযায়ী আপনার অঙ্গীকার ও প্রতিশ্রুতির ওপর অটল রয়েছি। আমি যা করেছি তার অনিষ্ট থেকে আপনার কাছে আশ্রয় প্রার্থনা করছি। আমার প্রতি আপনার অনুগ্রহ স্বীকার করছি এবং আমার গুনাহও স্বীকার করছি। অতএব আপনি আমাকে ক্ষমা করুন; নিশ্চয়ই আপনি ছাড়া গুনাহ ক্ষমা করার আর কেউ নেই।",
    english_translation:
      "O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your servant, and I abide to Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favor upon me and I acknowledge my sin, so forgive me, for verily none can forgive sins except You.",
    source_type: "Hadith",
    source_reference: "Sahih al-Bukhari 6306",
    tags: ["istighfar", "forgiveness", "morning", "evening"],
    personal_notes: "Recite with presence of heart in the morning and evening.",
  },
];

export const DEFAULT_USER_SETTINGS = {
  language: "bn" as const,
  theme: "system" as const,
  arabic_font: "amiri" as const,
  arabic_font_size: 32,
  bangla_font_size: 18,
  english_font_size: 16,
  show_arabic: true,
  show_bangla_pronunciation: true,
  show_bangla_meaning: true,
  show_english_translation: true,
  reminder_enabled: false,
  reminder_time: "06:30",
  reminder_message: "Time for your daily duas and remembrance of Allah.",
  timezone: "Asia/Dhaka",
};

export const DEFAULT_PRAYER_ADJUSTMENTS: PrayerAdjustments = {
  Fajr: 0,
  Sunrise: 0,
  Dhuhr: 0,
  Asr: 0,
  Maghrib: 0,
  Isha: 0,
};

export const DEFAULT_PRAYER_NOTIFICATIONS: PrayerNotificationPreferences = {
  Fajr: true,
  Dhuhr: true,
  Asr: true,
  Maghrib: true,
  Isha: true,
};

export const DEFAULT_PRAYER_SETTINGS = {
  country: "Bangladesh",
  city: "Dhaka",
  latitude: 23.8103,
  longitude: 90.4125,
  timezone: "Asia/Dhaka",
  calculation_method: 1, // University of Islamic Sciences, Karachi
  asr_madhhab: 1 as 0 | 1, // Hanafi default for Bangladesh, switchable to Shafi'i
  high_latitude_method: 0 as 0 | 1 | 2 | 3,
  adjustments: DEFAULT_PRAYER_ADJUSTMENTS,
  clock_format: "12h" as const,
  notifications_enabled: false,
  prayer_notifications: DEFAULT_PRAYER_NOTIFICATIONS,
  notification_lead_minutes: 10,
};

export const CALCULATION_METHODS = [
  { id: 1, name: "University of Islamic Sciences, Karachi" },
  { id: 2, name: "Islamic Society of North America (ISNA)" },
  { id: 3, name: "Muslim World League (MWL)" },
  { id: 4, name: "Umm Al-Qura University, Makkah" },
  { id: 5, name: "Egyptian General Authority of Survey" },
  { id: 7, name: "Institute of Geophysics, University of Tehran" },
  { id: 8, name: "Gulf Region" },
  { id: 9, name: "Kuwait" },
  { id: 10, name: "Qatar" },
  { id: 11, name: "Majlis Ugama Islam Singapura, Singapore" },
  { id: 12, name: "Union Organization Islamic de France" },
  { id: 13, name: "Diyanet İşleri Başkanlığı, Turkey" },
  { id: 14, name: "Spiritual Administration of Muslims of Russia" },
  { id: 15, name: "Moonsighting Committee Worldwide" },
  { id: 16, name: "Dubai" },
] as const;

export const HIGH_LATITUDE_METHODS = [
  { id: 0, name: "None (Standard)" },
  { id: 1, name: "Middle of the Night" },
  { id: 2, name: "One Seventh of the Night" },
  { id: 3, name: "Angle Based" },
] as const;
