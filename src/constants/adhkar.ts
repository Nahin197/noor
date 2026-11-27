import type { AdhkarRoutine } from "@/types/database";

export interface AdhkarCatalogItem {
  key: string;
  routine: AdhkarRoutine;
  titleEn: string;
  titleBn: string;
  arabicText: string;
  banglaPronunciation: string;
  banglaMeaning: string;
  englishTranslation: string;
  targetCount: number;
  sourceReference: string;
}

export const ADHKAR_CATALOG: AdhkarCatalogItem[] = [
  // Morning Adhkar
  {
    key: "morning:ayat-al-kursi",
    routine: "morning",
    titleEn: "Ayat al-Kursi",
    titleBn: "আয়াতুল কুরসি",
    arabicText:
      "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ",
    banglaPronunciation:
      "আল্লাহু লা ইলাহা ইল্লা হুওয়াল হাইয়্যুল কাইয়্যূম, লা তা'খুযুহু সিনাতুওঁ ওয়া লা নাউম...",
    banglaMeaning:
      "আল্লাহ—তিনি ছাড়া কোনো সত্য উপাস্য নেই। তিনি চিরঞ্জীব ও সর্বসত্তার ধারক। তাঁকে তন্দ্রা বা নিদ্রা স্পর্শ করে না।",
    englishTranslation:
      "Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep.",
    targetCount: 1,
    sourceReference: "Surah Al-Baqarah (2:255)",
  },
  {
    key: "morning:three-quls",
    routine: "morning",
    titleEn: "Al-Ikhlas, Al-Falaq & An-Nas",
    titleBn: "সূরা ইখলাস, ফালাক ও নাস",
    arabicText:
      "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
    banglaPronunciation:
      "কুল হুওয়াল্লাহু আহাদ • কুল আউযু বিরাব্বিল ফালাক • কুল আউযু বিরাব্বিন্নাস (প্রতিটি ৩ বার)",
    banglaMeaning:
      "সকালে ৩ বার পাঠ করলে তা সারাদিনের সকল ক্ষতি থেকে নিরাপত্তার জন্য যথেষ্ট হয়।",
    englishTranslation:
      "Recite Surah Al-Ikhlas, Al-Falaq, and An-Nas three times in the morning for complete protection.",
    targetCount: 3,
    sourceReference: "Sunan Abi Dawud 5082",
  },
  {
    key: "morning:sayyidul-istighfar",
    routine: "morning",
    titleEn: "Sayyidul Istighfar",
    titleBn: "সাইয়্যেদুল ইস্তিগফার",
    arabicText:
      "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ",
    banglaPronunciation:
      "আল্লাহুম্মা আনতা রাব্বী লা ইলাহা ইল্লা আনতা, খালাকতানী ওয়া আনা আবদুকা ওয়া আনা আলা আহদিকা ওয়া ওয়া'দিকা মাসতাতা'তু",
    banglaMeaning:
      "হে আল্লাহ! আপনি আমার রব, আপনি ছাড়া কোনো ইলাহ নেই। আপনি আমাকে সৃষ্টি করেছেন এবং আমি আপনার বান্দা।",
    englishTranslation:
      "O Allah, You are my Lord; there is none worthy of worship except You. You created me and I am Your servant.",
    targetCount: 1,
    sourceReference: "Sahih al-Bukhari 6306",
  },
  {
    key: "morning:hasbiyallah",
    routine: "morning",
    titleEn: "HasbiyAllahu La Ilaha Illa Huwa",
    titleBn: "হাসবিয়াল্লাহু লা ইলাহা ইল্লা হুয়া",
    arabicText:
      "حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
    banglaPronunciation:
      "হাসবিয়াল্লাহু লা ইলাহা ইল্লা হুয়া আলাইহি তাওয়াক্কালতু ওয়া হুয়া রাব্বুল আরশিল আযীম",
    banglaMeaning:
      "আমার জন্য আল্লাহই যথেষ্ট; তিনি ছাড়া কোনো উপাস্য নেই। আমি তাঁরই ওপর ভরসা করি এবং তিনি মহান আরশের অধিপতি।",
    englishTranslation:
      "Sufficient for me is Allah; there is no deity except Him. On Him I rely, and He is the Lord of the Great Throne.",
    targetCount: 7,
    sourceReference: "Sunan Abi Dawud 5081",
  },
  {
    key: "morning:subhanallahi-wa-bihamdihi",
    routine: "morning",
    titleEn: "SubhanAllahi wa Bihamdihi",
    titleBn: "সুবহানাল্লাহি ওয়া বিহামদিহি",
    arabicText: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    banglaPronunciation: "সুবহানাল্লাহি ওয়া বিহামদিহি",
    banglaMeaning:
      "আমি আল্লাহর প্রশংসাসহ তাঁর পবিত্রতা ঘোষণা করছি। (সকালে ১০০ বার পাঠ করলে গুনাহসমূহ মাফ হয়)।",
    englishTranslation:
      "Glory and praise be to Allah. Whoever says this 100 times in the morning and evening will have their sins forgiven.",
    targetCount: 100,
    sourceReference: "Sahih Muslim 2692",
  },

  // Evening Adhkar
  {
    key: "evening:ayat-al-kursi",
    routine: "evening",
    titleEn: "Ayat al-Kursi",
    titleBn: "আয়াতুল কুরসি",
    arabicText:
      "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ",
    banglaPronunciation:
      "আল্লাহু লা ইলাহা ইল্লা হুওয়াল হাইয়্যুল কাইয়্যূম, লা তা'খুযুহু সিনাতুওঁ ওয়া লা নাউম...",
    banglaMeaning:
      "সন্ধ্যায় পাঠ করলে সকাল পর্যন্ত আল্লাহর পক্ষ থেকে হেফাজত লাভ হয়।",
    englishTranslation:
      "Whoever recites Ayat al-Kursi in the evening will be protected until morning.",
    targetCount: 1,
    sourceReference: "Al-Hakim 1/562",
  },
  {
    key: "evening:three-quls",
    routine: "evening",
    titleEn: "Al-Ikhlas, Al-Falaq & An-Nas",
    titleBn: "সূরা ইখলাস, ফালাক ও নাস",
    arabicText:
      "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
    banglaPronunciation:
      "কুল হুওয়াল্লাহু আহাদ • কুল আউযু বিরাব্বিল ফালাক • কুল আউযু বিরাব্বিন্নাস (প্রতিটি ৩ বার)",
    banglaMeaning:
      "সন্ধ্যায় ৩ বার পাঠ করলে সারারাত সব অনিষ্ট থেকে রক্ষার জন্য যথেষ্ট হয়।",
    englishTranslation:
      "Recite the three Quls three times in the evening for protection throughout the night.",
    targetCount: 3,
    sourceReference: "Sunan Abi Dawud 5082",
  },
  {
    key: "evening:bismillahilladhi",
    routine: "evening",
    titleEn: "Bismillahilladhi La Yadurru",
    titleBn: "বিসমিল্লাহিল্লাযী লা ইয়াদুররু",
    arabicText:
      "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    banglaPronunciation:
      "বিসমিল্লাহিল্লাযী লা ইয়াদুররু মা'আসমিহী শাইউন ফিল আরদি ওয়া লা ফিস সামা-ই ওয়া হুয়াস সামীউল আলীম",
    banglaMeaning:
      "আল্লাহর নামে—যাঁর নামের বরকতে আসমান ও জমিনের কোনো কিছুই ক্ষতি করতে পারে না; তিনি সর্বশ্রোতা, সর্বজ্ঞ।",
    englishTranslation:
      "In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, All-Knowing.",
    targetCount: 3,
    sourceReference: "Jami` at-Tirmidhi 3388",
  },
  {
    key: "evening:kalimatillahit-tammat",
    routine: "evening",
    titleEn: "A'udhu bi Kalimatillahit-Tammat",
    titleBn: "আউযু বিকালিমাতিল্লাহিত তাম্মাত",
    arabicText: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    banglaPronunciation: "আউযু বিকালিমাতিল্লাহিত তাম্মাতি মিন শাররি মা খালাক",
    banglaMeaning:
      "আল্লাহর পরিপূর্ণ বাণীসমূহের মাধ্যমে তাঁর সৃষ্ট সকল বস্তুর অনিষ্ট থেকে আশ্রয় প্রার্থনা করছি।",
    englishTranslation:
      "I seek refuge in the perfect words of Allah from the evil of what He has created.",
    targetCount: 3,
    sourceReference: "Sahih Muslim 2708",
  },
  {
    key: "evening:subhanallahi-wa-bihamdihi",
    routine: "evening",
    titleEn: "SubhanAllahi wa Bihamdihi",
    titleBn: "সুবহানাল্লাহি ওয়া বিহামদিহি",
    arabicText: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    banglaPronunciation: "সুবহানাল্লাহি ওয়া বিহামদিহি",
    banglaMeaning: "আমি আল্লাহর প্রশংসাসহ তাঁর পবিত্রতা ঘোষণা করছি।",
    englishTranslation: "Glory and praise be to Allah.",
    targetCount: 100,
    sourceReference: "Sahih Muslim 2692",
  },

  // After Salah Adhkar
  {
    key: "salah:astaghfirullah",
    routine: "after_salah",
    titleEn: "Astaghfirullah (3x)",
    titleBn: "আস্তাগফিরুল্লাহ (৩ বার)",
    arabicText: "أَسْتَغْفِرُ اللَّهَ",
    banglaPronunciation: "আস্তাগফিরুল্লাহ",
    banglaMeaning: "আমি আল্লাহর কাছে ক্ষমা প্রার্থনা করছি।",
    englishTranslation: "I seek the forgiveness of Allah.",
    targetCount: 3,
    sourceReference: "Sahih Muslim 591",
  },
  {
    key: "salah:antas-salam",
    routine: "after_salah",
    titleEn: "Allahumma Antas-Salam",
    titleBn: "আল্লাহুম্মা আনতাস সালাম",
    arabicText:
      "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
    banglaPronunciation:
      "আল্লাহুম্মা আনতাস সালামু ওয়া মিনকাস সালাম, তাবারাকতা ইয়া যাল জালালি ওয়াল ইকরাম",
    banglaMeaning:
      "হে আল্লাহ! আপনি শান্তিময় এবং আপনার পক্ষ থেকেই শান্তি আসে। হে মহিমাময় ও সম্মানিত, আপনি বরকতময়।",
    englishTranslation:
      "O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of Majesty and Honor.",
    targetCount: 1,
    sourceReference: "Sahih Muslim 591",
  },
  {
    key: "salah:subhanallah-33",
    routine: "after_salah",
    titleEn: "SubhanAllah (33x)",
    titleBn: "সুবহানাল্লাহ (৩৩ বার)",
    arabicText: "سُبْحَانَ اللَّهِ",
    banglaPronunciation: "সুবহানাল্লাহ",
    banglaMeaning: "আল্লাহ অতি পবিত্র ও মহান।",
    englishTranslation: "Glory be to Allah.",
    targetCount: 33,
    sourceReference: "Sahih Muslim 597",
  },
  {
    key: "salah:alhamdulillah-33",
    routine: "after_salah",
    titleEn: "Alhamdulillah (33x)",
    titleBn: "আলহামদুলিল্লাহ (৩৩ বার)",
    arabicText: "الْحَمْدُ لِلَّهِ",
    banglaPronunciation: "আলহামদুলিল্লাহ",
    banglaMeaning: "সকল প্রশংসা আল্লাহর জন্য।",
    englishTranslation: "All praise is due to Allah.",
    targetCount: 33,
    sourceReference: "Sahih Muslim 597",
  },
  {
    key: "salah:allahu-akbar-34",
    routine: "after_salah",
    titleEn: "Allahu Akbar (34x)",
    titleBn: "আল্লাহু আকবার (৩৪ বার)",
    arabicText: "اللَّهُ أَكْبَرُ",
    banglaPronunciation: "আল্লাহু আকবার",
    banglaMeaning: "আল্লাহ সর্বশ্রেষ্ঠ।",
    englishTranslation: "Allah is the Greatest.",
    targetCount: 34,
    sourceReference: "Sahih Muslim 597",
  },
];

export function getAdhkarItemsByRoutine(
  routine: AdhkarRoutine
): AdhkarCatalogItem[] {
  return ADHKAR_CATALOG.filter((item) => item.routine === routine);
}

export function getDefaultAdhkarRoutineByHour(hour24: number): AdhkarRoutine {
  if (hour24 >= 4 && hour24 < 12) return "morning";
  if (hour24 >= 15 && hour24 < 20) return "evening";
  return "after_salah";
}
