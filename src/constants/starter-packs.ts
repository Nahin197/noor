import type { SampleDuaSeed } from "@/constants/defaults";

export type StarterPackId =
  | "rabbana"
  | "sunnah"
  | "ramadan"
  | "istikhara_guidance"
  | "healing_relief"
  | "rizq_barakah"
  | "salah_masjid"
  | "daily_life"
  | "sleep_night"
  | "travel_weather"
  | "family_character"
  | "hajj_protection"
  | "evil_eye"
  | "ruqyah";

export interface StarterPackDefinition {
  id: StarterPackId;
  titleEn: string;
  titleBn: string;
  descriptionEn: string;
  descriptionBn: string;
  badgeEn: string;
  badgeBn: string;
  duas: SampleDuaSeed[];
}

export const STARTER_PACKS: StarterPackDefinition[] = [
  {
    id: "rabbana",
    titleEn: "15 Essential Quranic Rabbana Duas",
    titleBn: "কুরআনের নির্বাচিত ১৫টি রাব্বানা দোয়া",
    descriptionEn:
      "Authentic supplications from the Holy Quran beginning with Rabbana—complete with Arabic harakat, Bangla pronunciation, meanings, and studio recitation.",
    descriptionBn:
      "পবিত্র কুরআনের নির্বাচিত ১৫টি রাব্বানা দোয়া—আরবি হরকত, বাংলা উচ্চারণ, অর্থ এবং ক্বারীর কণ্ঠে তিলাওয়াতসহ।",
    badgeEn: "Quranic",
    badgeBn: "কুরআনিক",
    duas: [
      {
        title: "Rabbana Taqabbal Minna (Acceptance of Deeds)",
        categoryName: "Salah",
        arabic_text: "رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ",
        bangla_pronunciation:
          "রাব্বানা তাকাব্বাল মিন্না, ইন্নাকা আনতাস সামীউল আলীম।",
        bangla_meaning:
          "হে আমাদের প্রতিপালক! আমাদের পক্ষ থেকে কবুল করুন; নিশ্চয়ই আপনি সর্বশ্রোতা ও সর্বজ্ঞ।",
        english_translation:
          "Our Lord, accept this from us. Indeed You are the Hearing, the Knowing.",
        source_type: "Quran",
        source_reference: "Surah Al-Baqarah (2:127)",
        tags: ["rabbana", "quran", "acceptance"],
        personal_notes: "Supplication of Prophet Ibrahim and Ismail (AS).",
      },
      {
        title: "Rabbana Atina Fid-Dunya Hasanah",
        categoryName: "Daily Life",
        arabic_text:
          "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
        bangla_pronunciation:
          "রাব্বানা আতিনা ফিদ্দুনইয়া হাসানাতাঁও ওয়া ফিল আখিরাতি হাসানাতাঁও ওয়া কিনা আযাবান্নার।",
        bangla_meaning:
          "হে আমাদের প্রতিপালক! আমাদেরকে দুনিয়াতে কল্যাণ দান করুন এবং আখিরাতেও কল্যাণ দান করুন, আর আমাদেরকে জাহান্নামের শাস্তি থেকে রক্ষা করুন।",
        english_translation:
          "Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the punishment of the Fire.",
        source_type: "Quran",
        source_reference: "Surah Al-Baqarah (2:201)",
        tags: ["rabbana", "quran", "sunnah", "comprehensive"],
        personal_notes: "Most frequently recited dua of the Prophet (SAW).",
      },
      {
        title: "Rabbana Afrigh 'Alaina Sabran (Patience & Victory)",
        categoryName: "Protection",
        arabic_text:
          "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
        bangla_pronunciation:
          "রাব্বানা আফরিগ আলাইনা সাবরাঁও ওয়া সাব্বিত আকদামানা ওয়ানসুরনা আলাল কওমিল কাফিরীন।",
        bangla_meaning:
          "হে আমাদের প্রতিপালক! আমাদেরকে পূর্ণ ধৈর্য দান করুন, আমাদের পাগুলো দৃঢ় রাখুন এবং অবিশ্বাসী সম্প্রদায়ের বিরুদ্ধে আমাদের সাহায্য করুন।",
        english_translation:
          "Our Lord, pour upon us patience and plant firmly our feet and give us victory over the disbelieving people.",
        source_type: "Quran",
        source_reference: "Surah Al-Baqarah (2:250)",
        tags: ["rabbana", "patience", "strength"],
        personal_notes: "Recite during hardship and trials for steadfastness.",
      },
      {
        title: "Rabbana La Tu'akhidhna (End of Surah Al-Baqarah)",
        categoryName: "Forgiveness",
        arabic_text:
          "رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
        bangla_pronunciation:
          "রাব্বানা লা তুআখিযনা ইন নাসীনা আও আখতা'না; রাব্বানা ওয়া লা তাহমিল আলাইনা ইসরান কামা হামালতাহু আলাল্লাযীনা মিন কাবলিনা; রাব্বানা ওয়া লা তুহাম্মিলনা মা লা ত্বকাতা লানা বিহি; ওয়া'ফু আন্না ওয়াগফির লানা ওয়ারহামনা; আনতা মাওলানা ফানসুরনা আলাল কওমিল কাফিরীন।",
        bangla_meaning:
          "হে আমাদের প্রতিপালক! যদি আমরা ভুলে যাই বা ভুল করি, তবে আমাদের পাকড়াও করবেন না। আমাদের পূর্ববর্তীদের ওপর যে বোঝা চাপিয়েছিলেন, আমাদের ওপর তেমন বোঝা চাপাবেন না। আমাদের সাধ্যের অতীত কিছু আমাদের ওপর চাপাবেন না। আমাদের পাপ মোচন করুন, আমাদের ক্ষমা করুন এবং আমাদের প্রতি দয়া করুন।",
        english_translation:
          "Our Lord, do not impose blame upon us if we have forgotten or erred. Lay not upon us a burden like that which You laid upon those before us, nor burden us with that which we have no ability to bear. Pardon us, forgive us, and have mercy upon us.",
        source_type: "Quran",
        source_reference: "Surah Al-Baqarah (2:286)",
        tags: ["rabbana", "sleep", "protection", "forgiveness"],
        personal_notes: "Reciting the last two verses of Al-Baqarah at night suffices.",
      },
      {
        title: "Rabbana La Tuzigh Qulubana (Steadfast Heart)",
        categoryName: "Protection",
        arabic_text:
          "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً ۚ إِنَّكَ أَنْتَ الْوَهَّابُ",
        bangla_pronunciation:
          "রাব্বানা লা তুযিগ কুলূবানা বা'দা ইয হাদাইতানা ওয়া হাব লানা মিল্লাদুনকা রাহমাতান ইন্নাকা আনতাল ওয়াহ্হাব।",
        bangla_meaning:
          "হে আমাদের প্রতিপালক! সরল পথ প্রদর্শনের পর আমাদের অন্তরকে বাঁকা করে দেবেন না এবং আপনার পক্ষ থেকে আমাদেরকে রহমত দান করুন। নিশ্চয়ই আপনিই মহাদাতা।",
        english_translation:
          "Our Lord, let not our hearts deviate after You have guided us and grant us from Yourself mercy. Indeed, You are the Bestower.",
        source_type: "Quran",
        source_reference: "Surah Ali 'Imran (3:8)",
        tags: ["rabbana", "guidance", "heart"],
        personal_notes: "Keep asking Allah for steadfastness upon guidance.",
      },
      {
        title: "Rabbana-ghfir Lana Dhunubana (Pardon & Firmness)",
        categoryName: "Forgiveness",
        arabic_text:
          "رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
        bangla_pronunciation:
          "রাব্বানাগফির লানা যুনূবানা ওয়া ইসরাফানা ফী আমরিনা ওয়া সাব্বিত আকদামানা ওয়ানসুরনা আলাল কওমিল কাফিরীন।",
        bangla_meaning:
          "হে আমাদের প্রতিপালক! আমাদের গুনাহসমূহ ও আমাদের কাজে সীমালঙ্ঘন ক্ষমা করুন, আমাদের পা সুদৃঢ় রাখুন এবং কাফির সম্প্রদায়ের বিরুদ্ধে সাহায্য করুন।",
        english_translation:
          "Our Lord, forgive us our sins and the excess committed in our affairs, plant firmly our feet, and give us victory over the disbelieving people.",
        source_type: "Quran",
        source_reference: "Surah Ali 'Imran (3:147)",
        tags: ["rabbana", "forgiveness", "perseverance"],
        personal_notes: "",
      },
      {
        title: "Rabbana Innana Sami'na Munadiyan (Pardon & Righteous End)",
        categoryName: "Forgiveness",
        arabic_text:
          "رَبَّنَا إِنَّنَا سَمِعْنَا مُنَادِيًا يُنَادِي لِلْإِيمَانِ أَنْ آمِنُوا بِرَبِّكُمْ فَآمَنَّا ۚ رَبَّنَا فَاغْفِرْ لَنَا ذُنُوبَنَا وَكَفِّرْ عَنَّا سَيِّئَاتِنَا وَتَوَفَّنَا مَعَ الْأَبْرَارِ",
        bangla_pronunciation:
          "রাব্বানা ইন্নানা সামি'না মুনাদিয়াঁই ইউনাদী লিল-ঈমানি আন আমিনূ বিরাব্বিকুম ফা-আমান্না; রাব্বানা ফাগফির লানা যুনূবানা ওয়া কাফফির আন্না সাইয়িআতিনা ওয়া তাওয়াফ্ফানা মা'আল আবরার।",
        bangla_meaning:
          "হে আমাদের প্রতিপালক! আমরা এক আহ্বানকারীকে ঈমানের দিকে ডাকতে শুনে ঈমান এনেছি। অতএব আমাদের গুনাহ ক্ষমা করুন, আমাদের মন্দ কাজগুলো দূর করে দিন এবং নেককারদের সাথে আমাদের মৃত্যু দিন।",
        english_translation:
          "Our Lord, indeed we have heard a caller calling to faith, 'Believe in your Lord,' and we have believed. So forgive us our sins, remove from us our misdeeds, and cause us to die with the righteous.",
        source_type: "Quran",
        source_reference: "Surah Ali 'Imran (3:193)",
        tags: ["rabbana", "faith", "forgiveness"],
        personal_notes: "",
      },
      {
        title: "Rabbana Wa Atina Ma Wa'adtana (No Disgrace on Qiyamah)",
        categoryName: "Forgiveness",
        arabic_text:
          "رَبَّنَا وَآتِنَا مَا وَعَدْتَنَا عَلَىٰ رُسُلِكَ وَلَا تُخْزِنَا يَوْمَ الْقِيَامَةِ ۗ إِنَّكَ لَا تُخْلِفُ الْمِيعَادَ",
        bangla_pronunciation:
          "রাব্বানা ওয়া আতিনা মা ওয়া'আদতানা আলা রুসুলিকা ওয়া লা তুখযিনা ইয়াওমাল কিয়ামাতি ইন্নাকা লা তুখলিফুল মী'আদ।",
        bangla_meaning:
          "হে আমাদের প্রতিপালক! আপনার রাসূলগণের মাধ্যমে যে প্রতিশ্রুতি দিয়েছেন তা আমাদের দান করুন এবং কিয়ামতের দিন আমাদের লাঞ্ছিত করবেন না। নিশ্চয়ই আপনি প্রতিশ্রুতির ব্যতিক্রম করেন না।",
        english_translation:
          "Our Lord, and grant us what You promised us through Your messengers and do not disgrace us on the Day of Resurrection. Indeed, You do not fail in Your promise.",
        source_type: "Quran",
        source_reference: "Surah Ali 'Imran (3:194)",
        tags: ["rabbana", "hereafter", "quran"],
        personal_notes: "",
      },
      {
        title: "Rabbana Zalamna Anfusana (Dua of Prophet Adam AS)",
        categoryName: "Forgiveness",
        arabic_text:
          "رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
        bangla_pronunciation:
          "রাব্বানা যলামনা আনফুসানা ওয়া ইল্লাম তাগফির লানা ওয়া তারহামনা লানাকূনান্না মিনাল খাসিরীন।",
        bangla_meaning:
          "হে আমাদের প্রতিপালক! আমরা নিজেদের প্রতি জুলুম করেছি। যদি আপনি আমাদের ক্ষমা না করেন ও দয়া না করেন, তবে আমরা অবশ্যই ক্ষতিগ্রস্তদের অন্তর্ভুক্ত হব।",
        english_translation:
          "Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.",
        source_type: "Quran",
        source_reference: "Surah Al-A'raf (7:23)",
        tags: ["rabbana", "tawbah", "forgiveness"],
        personal_notes: "Sincere prayer of repentance from Adam & Hawwa (AS).",
      },
      {
        title: "Rabbi-j'alni Muqimas-Salah (Establishing Prayer)",
        categoryName: "Salah",
        arabic_text:
          "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ",
        bangla_pronunciation:
          "রাব্বিজ'আলনী মুকীমাস সালাতি ওয়া মিন যুররিয়্যাতী রাব্বানা ওয়া তাকাব্বাল দু'আ।",
        bangla_meaning:
          "হে আমার প্রতিপালক! আমাকে ও আমার বংশধরদের মধ্য থেকে নামাজ কায়েমকারী বানিয়ে দিন। হে আমাদের রব! আমার দোয়া কবুল করুন।",
        english_translation:
          "My Lord, make me an establisher of prayer, and from my descendants. Our Lord, and accept my supplication.",
        source_type: "Quran",
        source_reference: "Surah Ibrahim (14:40)",
        tags: ["rabbana", "salah", "family"],
        personal_notes: "Recite daily in tashahhud or after salah.",
      },
      {
        title: "Rabbana-ghfir Li Wa li-Walidayya (Parents & Believers)",
        categoryName: "Forgiveness",
        arabic_text:
          "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
        bangla_pronunciation:
          "রাব্বানাগফির লী ওয়া লিওয়ালিদাইয়া ওয়া লিলমু'মিনীনা ইয়াওমা ইয়াকূমুল হিসাব।",
        bangla_meaning:
          "হে আমাদের প্রতিপালক! হিসাব-নিকাশ কায়েম হওয়ার দিন আমাকে, আমার পিতা-মাতাকে এবং সকল মুমিনকে ক্ষমা করুন।",
        english_translation:
          "Our Lord, forgive me and my parents and the believers the Day the account is established.",
        source_type: "Quran",
        source_reference: "Surah Ibrahim (14:41)",
        tags: ["rabbana", "parents", "forgiveness"],
        personal_notes: "",
      },
      {
        title: "Rabbana Atina Min Ladunka Rahmah (Guidance in Affairs)",
        categoryName: "Study & Knowledge",
        arabic_text:
          "رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا",
        bangla_pronunciation:
          "রাব্বানা আতিনা মিল্লাদুনকা রাহমাতাঁও ওয়া হাইয়ি' লানা মিন আমরিনা রাশাদা।",
        bangla_meaning:
          "হে আমাদের প্রতিপালক! আপনার পক্ষ থেকে আমাদেরকে অনুগ্রহ দান করুন এবং আমাদের কাজের জন্য সঠিক পথ সুগম করে দিন।",
        english_translation:
          "Our Lord, grant us from Yourself mercy and prepare for us from our affair right guidance.",
        source_type: "Quran",
        source_reference: "Surah Al-Kahf (18:10)",
        tags: ["rabbana", "guidance", "wisdom"],
        personal_notes: "Dua of the Companions of the Cave (Ashab al-Kahf).",
      },
      {
        title: "Rabbana Amanna Faghfir Lana Wa-rhamna",
        categoryName: "Forgiveness",
        arabic_text:
          "رَبَّنَا آمَنَّا فَاغْفِرْ لَنَا وَارْحَمْنَا وَأَنْتَ خَيْرُ الرَّاحِمِينَ",
        bangla_pronunciation:
          "রাব্বানা আমান্না ফাগফির লানা ওয়ারহামনা ওয়া আনতা খাইরুর রাহিমীন।",
        bangla_meaning:
          "হে আমাদের প্রতিপালক! আমরা ঈমান এনেছি, অতএব আমাদের ক্ষমা করুন এবং আমাদের প্রতি দয়া করুন; আপনিই সর্বশ্রেষ্ঠ দয়ালু।",
        english_translation:
          "Our Lord, we have believed, so forgive us and have mercy upon us, and You are the best of the merciful.",
        source_type: "Quran",
        source_reference: "Surah Al-Mu'minun (23:109)",
        tags: ["rabbana", "mercy", "forgiveness"],
        personal_notes: "",
      },
      {
        title: "Rabbana-srif 'Anna Adhaba Jahannam",
        categoryName: "Protection",
        arabic_text:
          "رَبَّنَا اصْرِفْ عَنَّا عَذَابَ جَهَنَّمَ ۖ إِنَّ عَذَابَهَا كَانَ غَرَامًا",
        bangla_pronunciation:
          "রাব্বানাসরিফ আন্না আযাবা জাহান্নামা ইন্না আযাবাহা কানা গারামা।",
        bangla_meaning:
          "হে আমাদের প্রতিপালক! আমাদের থেকে জাহান্নামের শাস্তি দূরে সরিয়ে দিন; নিশ্চয়ই তার শাস্তি ভীষণ ও অবিচ্ছেদ্য।",
        english_translation:
          "Our Lord, avert from us the punishment of Hell. Indeed, its punishment is ever adhering.",
        source_type: "Quran",
        source_reference: "Surah Al-Furqan (25:65)",
        tags: ["rabbana", "protection", "hereafter"],
        personal_notes: "",
      },
      {
        title: "Rabbana Hab Lana Min Azwajina (Blessed Family)",
        categoryName: "Daily Life",
        arabic_text:
          "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
        bangla_pronunciation:
          "রাব্বানা হাব লানা মিন আযওয়াজিনা ওয়া যুররিয়্যাতিনা কুররাতা আ'ইউনিওঁ ওয়াজ'আলনা লিলমুত্তাকীনা ইমামা।",
        bangla_meaning:
          "হে আমাদের প্রতিপালক! আমাদের স্ত্রী ও সন্তান-সন্ততির পক্ষ থেকে আমাদেরকে নয়নপ্রীতি দান করুন এবং আমাদেরকে মুত্তাকীদের আদর্শ বানিয়ে দিন।",
        english_translation:
          "Our Lord, grant us from among our wives and offspring comfort to our eyes and make us an example for the righteous.",
        source_type: "Quran",
        source_reference: "Surah Al-Furqan (25:74)",
        tags: ["rabbana", "family", "quran"],
        personal_notes: "",
      },
    ],
  },
  {
    id: "sunnah",
    titleEn: "Prophetic Sunnah Essentials",
    titleBn: "নববী সুন্নাহ দোয়া সংকলন",
    descriptionEn:
      "Daily authentic supplications for parents, anxiety relief, safe travel, beneficial knowledge, and Allah's protection.",
    descriptionBn:
      "পিতা-মাতা, দুশ্চিন্তা থেকে মুক্তি, নিরাপদ ভ্রমণ, উপকারী জ্ঞান ও সার্বিক সুরক্ষার নির্ভরযোগ্য সুন্নাহ দোয়া।",
    badgeEn: "Sunnah & Quran",
    badgeBn: "সুন্নাহ ও কুরআন",
    duas: [
      {
        title: "Dua for Parents (Rabbi-rhamhuma)",
        categoryName: "Gratitude",
        arabic_text: "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
        bangla_pronunciation: "রাব্বির হামহুমা কামা রাব্বাইয়ানী সাগীরা।",
        bangla_meaning:
          "হে আমার প্রতিপালক! তাঁদের (পিতা-মাতার) প্রতি দয়া করুন, যেমন শৈশবে তাঁরা আমাকে স্নেহ-মমতা দিয়ে লালন-পালন করেছেন।",
        english_translation:
          "My Lord, have mercy upon them as they brought me up when I was small.",
        source_type: "Quran",
        source_reference: "Surah Al-Isra (17:24)",
        tags: ["parents", "gratitude", "sunnah"],
        personal_notes: "Remember parents in every prayer.",
      },
      {
        title: "Ayat al-Kursi (Verse of Protection)",
        categoryName: "Protection",
        arabic_text:
          "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
        bangla_pronunciation:
          "আল্লাহু লা ইলাহা ইল্লা হুওয়াল হাইয়্যুল কাইয়্যূম; লা তা'খুযুহু সিনাতুওঁ ওয়া লা নাউম...",
        bangla_meaning:
          "আল্লাহ—তিনি ছাড়া কোনো সত্য উপাস্য নেই। তিনি চিরঞ্জীব ও সর্বসত্তার ধারক। আসমান ও জমিনের সবকিছু তাঁরই; তাঁর কুরসি আসমান-জমিনকে পরিবেষ্টন করে আছে।",
        english_translation:
          "Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep. His Kursi extends over the heavens and the earth, and their preservation tires Him not.",
        source_type: "Quran",
        source_reference: "Surah Al-Baqarah (2:255)",
        tags: ["protection", "salah", "sleep", "morning", "evening"],
        personal_notes: "Recite after every obligatory prayer and before sleep.",
      },
      {
        title: "Dua for Anxiety, Debt & Hardship",
        categoryName: "Protection",
        arabic_text:
          "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",
        bangla_pronunciation:
          "আল্লাহুম্মা ইন্নী আউযু বিকা মিনাল হাম্মি ওয়াল হাযান, ওয়াল আজযি ওয়াল কাসাল, ওয়াল বুখলি ওয়াল জুবন, ওয়া দালা'ইদ দাইনি ওয়া গালাবাতির রিজাল।",
        bangla_meaning:
          "হে আল্লাহ! আমি আপনার কাছে দুশ্চিন্তা, দুঃখ, অক্ষমতা, অলসতা, কৃপণতা, ভীরুতা, ঋণের বোঝা এবং মানুষের অত্যাচার থেকে আশ্রয় প্রার্থনা করছি।",
        english_translation:
          "O Allah, I seek refuge in You from anxiety and sorrow, weakness and laziness, miserliness and cowardice, the burden of debts and overpowering of men.",
        source_type: "Hadith",
        source_reference: "Sahih al-Bukhari 6369",
        tags: ["anxiety", "debt", "sunnah", "relief"],
        personal_notes: "Recite morning and evening for peace of mind.",
      },
      {
        title: "Dua for Steadfastness of the Heart",
        categoryName: "Personal Duas",
        arabic_text:
          "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ",
        bangla_pronunciation:
          "ইয়া মুকাল্লিবাল কুলূব, সাব্বিত কালবী আলা দীনিক।",
        bangla_meaning:
          "হে অন্তরসমূহের পরিবর্তনকারী! আমার অন্তরকে আপনার দ্বীনের ওপর অবিচল রাখুন।",
        english_translation:
          "O Turner of hearts, keep my heart firm upon Your religion.",
        source_type: "Hadith",
        source_reference: "Jami` at-Tirmidhi 2140",
        tags: ["heart", "faith", "sunnah"],
        personal_notes: "Frequently recited by Prophet Muhammad (SAW).",
      },
      {
        title: "Dua for Travel & Boarding Transport",
        categoryName: "Travel",
        arabic_text:
          "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ",
        bangla_pronunciation:
          "সুবহানাল্লাযী সাখ্খারা লানা হাযা ওয়া মা কুন্না লাহু মুকরিনীন, ওয়া ইন্না ইলা রাব্বিনা লামুনকালিবূন।",
        bangla_meaning:
          "পবিত্র মহান তিনি, যিনি এ বাহনকে আমাদের অধীন করে দিয়েছেন, নতুবা আমরা একে বশীভূত করতে সক্ষম ছিলাম না। আর নিশ্চয়ই আমরা আমাদের প্রতিপালকের দিকেই প্রত্যাবর্তন করব।",
        english_translation:
          "Glory be to Him who has subjected this to us, and we could never have had it by our efforts. Surely, to our Lord we shall return.",
        source_type: "Quran",
        source_reference: "Surah Az-Zukhruf (43:13-14)",
        tags: ["travel", "journey", "protection"],
        personal_notes: "Recite upon starting any trip or boarding a vehicle.",
      },
      {
        title: "Dua for Beneficial Knowledge & Pure Provision",
        categoryName: "Study & Knowledge",
        arabic_text:
          "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
        bangla_pronunciation:
          "আল্লাহুম্মা ইন্নী আসআলুকা ইলমান নাফিআঁ, ওয়া রিযকান তায়্যিবান, ওয়া আমালাম মুতাকাব্বালা।",
        bangla_meaning:
          "হে আল্লাহ! আমি আপনার কাছে উপকারী জ্ঞান, পবিত্র-হালাল রিজিক এবং কবুলযোগ্য আমল প্রার্থনা করছি।",
        english_translation:
          "O Allah, indeed I ask You for beneficial knowledge, goodly provision, and acceptable deeds.",
        source_type: "Hadith",
        source_reference: "Sunan Ibn Majah 925",
        tags: ["morning", "knowledge", "rizq", "fajr"],
        personal_notes: "Sunnah to recite right after Fajr prayer salam.",
      },
      {
        title: "HasbiyAllahu La Ilaha Illa Huwa (Total Reliance)",
        categoryName: "Protection",
        arabic_text:
          "حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
        bangla_pronunciation:
          "হাসবিয়াল্লাহু লা ইলাহা ইল্লা হুয়া আলাইহি তাওয়াক্কালতু ওয়া হুয়া রাব্বুল আরশিল আযীম।",
        bangla_meaning:
          "আমার জন্য আল্লাহই যথেষ্ট; তিনি ছাড়া কোনো সত্য উপাস্য নেই। আমি তাঁরই ওপর ভরসা করি এবং তিনি মহান আরশের অধিপতি।",
        english_translation:
          "Sufficient for me is Allah; there is no deity except Him. On Him I rely, and He is the Lord of the Great Throne.",
        source_type: "Quran",
        source_reference: "Surah At-Tawbah (9:129)",
        tags: ["tawakkul", "morning", "evening", "protection"],
        personal_notes: "Recite 7 times morning and evening.",
      },
      {
        title: "Dua Entering Home",
        categoryName: "Daily Life",
        arabic_text:
          "بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
        bangla_pronunciation:
          "বিসমিল্লাহি ওয়ালাজনা, ওয়া বিসমিল্লাহি খারাজনা, ওয়া আলাল্লাহি রাব্বিনা তাওয়াক্কালনা।",
        bangla_meaning:
          "আল্লাহর নামে আমরা প্রবেশ করলাম, আল্লাহর নামেই আমরা বের হয়েছিলাম এবং আমাদের প্রতিপালক আল্লাহর ওপরই ভরসা করলাম।",
        english_translation:
          "In the name of Allah we enter, and in the name of Allah we leave, and upon our Lord we place our trust.",
        source_type: "Hadith",
        source_reference: "Sunan Abi Dawud 5096",
        tags: ["home", "daily", "sunnah"],
        personal_notes: "Say before greeting family upon entering home.",
      },
    ],
  },
  {
    id: "ramadan",
    titleEn: "Ramadan, Fasting & Laylatul Qadr",
    titleBn: "রমজান, রোজা ও লাইলাতুল কদর প্যাক",
    descriptionEn:
      "Heartfelt supplications for crescent sighting, breaking the fast (Iftar), Laylatul Qadr, Qiyam, and sincere tawbah.",
    descriptionBn:
      "নতুন চাঁদ দেখা, ইফতার, লাইলাতুল কদর, কিয়ামুল লাইল ও মাগফিরাত কামনার নির্বাচিত দোয়াসমূহ।",
    badgeEn: "Ramadan",
    badgeBn: "রমজান",
    duas: [
      {
        title: "Dua for Laylatul Qadr (Night of Decree)",
        categoryName: "Forgiveness",
        arabic_text:
          "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
        bangla_pronunciation:
          "আল্লাহুম্মা ইন্নাকা আফুউউন তুহিব্বুল আফওয়া ফা'ফু আন্নী।",
        bangla_meaning:
          "হে আল্লাহ! নিশ্চয়ই আপনি পরম ক্ষমাশীল, ক্ষমা করতে ভালোবাসেন; অতএব আমাকে ক্ষমা করে দিন।",
        english_translation:
          "O Allah, You are Most Pardoning and love to pardon, so pardon me.",
        source_type: "Hadith",
        source_reference: "Jami` at-Tirmidhi 3513",
        tags: ["ramadan", "laylatul-qadr", "forgiveness"],
        personal_notes: "Taught to Aishah (RA) specifically for Laylatul Qadr.",
      },
      {
        title: "Dua When Breaking the Fast (Iftar)",
        categoryName: "Gratitude",
        arabic_text:
          "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ",
        bangla_pronunciation:
          "যাহাবায যামাউ ওয়াবতাল্লাতিল উরূকু ওয়া সাবাতাল আজরু ইনশাআল্লাহ।",
        bangla_meaning:
          "তৃষ্ণা দূর হয়েছে, শিরা-উপশিরা সিক্ত হয়েছে এবং ইনশাআল্লাহ সওয়াব নির্ধারিত হয়েছে।",
        english_translation:
          "The thirst has gone, the veins are moistened, and the reward is confirmed, if Allah wills.",
        source_type: "Hadith",
        source_reference: "Sunan Abi Dawud 2357",
        tags: ["ramadan", "iftar", "fasting", "sunnah"],
        personal_notes: "Recite right as you break your fast.",
      },
      {
        title: "Dua Upon Sighting the New Moon (Hilal)",
        categoryName: "Gratitude",
        arabic_text:
          "اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْيُمْنِ وَالْإِيمَانِ، وَالسَّلَامَةِ وَالْإِسْلَامِ، رَبِّي وَرَبُّكَ اللَّهُ",
        bangla_pronunciation:
          "আল্লাহুম্মা আহিল্লাহু আলাইনা বিল-ইউমনি ওয়াল-ঈমান, ওয়াস সালামাতি ওয়াল ইসলাম; রাব্বী ওয়া রাব্বুকাল্লাহ।",
        bangla_meaning:
          "হে আল্লাহ! এ নতুন চাঁদকে আমাদের জন্য কল্যাণ, ঈমান, নিরাপত্তা ও ইসলামের সাথে উদিত করুন। হে চাঁদ, আমার ও তোমার প্রতিপালক আল্লাহ।",
        english_translation:
          "O Allah, bring this crescent upon us with security, faith, peace, and Islam. My Lord and your Lord is Allah.",
        source_type: "Hadith",
        source_reference: "Jami` at-Tirmidhi 3451",
        tags: ["ramadan", "hilal", "moon"],
        personal_notes: "Recite at the start of Ramadan and each Hijri month.",
      },
      {
        title: "Dua of Prophet Yunus (AS) in Distress",
        categoryName: "Forgiveness",
        arabic_text:
          "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
        bangla_pronunciation:
          "লা ইলাহা ইল্লা আনতা সুবহানাকা ইন্নী কুনতু মিনায যালিমীন।",
        bangla_meaning:
          "আপনি ছাড়া কোনো সত্য উপাস্য নেই, আপনি অতি পবিত্র; নিশ্চয়ই আমি সীমালঙ্ঘনকারীদের অন্তর্ভুক্ত ছিলাম।",
        english_translation:
          "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.",
        source_type: "Quran",
        source_reference: "Surah Al-Anbiya (21:87)",
        tags: ["ramadan", "tawbah", "relief", "quran"],
        personal_notes: "No Muslim supplicates with these words except Allah responds.",
      },
      {
        title: "Dua for Help in Worship & Gratitude",
        categoryName: "Salah",
        arabic_text:
          "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
        bangla_pronunciation:
          "আল্লাহুম্মা আ-ইন্নী আলা যিকরিকা ওয়া শুকরিকা ওয়া হুসনি ইবাদাতিক।",
        bangla_meaning:
          "হে আল্লাহ! আপনাকে স্মরণ করতে, আপনার কৃতজ্ঞতা প্রকাশ করতে এবং সুন্দরভাবে আপনার ইবাদত করতে আমাকে সাহায্য করুন।",
        english_translation:
          "O Allah, help me to remember You, to thank You, and to worship You in the best of manners.",
        source_type: "Hadith",
        source_reference: "Sunan Abi Dawud 1522",
        tags: ["ramadan", "salah", "worship"],
        personal_notes: "Taught to Mu'adh ibn Jabal (RA) to recite after every salah.",
      },
      {
        title: "Rabbi-ghfir Warham (Best of the Merciful)",
        categoryName: "Forgiveness",
        arabic_text:
          "رَبِّ اغْفِرْ وَارْحَمْ وَأَنْتَ خَيْرُ الرَّاحِمِينَ",
        bangla_pronunciation:
          "রাব্বিগফির ওয়ারহাম ওয়া আনতা খাইরুর রাহিমীন।",
        bangla_meaning:
          "হে আমার প্রতিপালক! ক্ষমা করুন ও দয়া করুন; আপনিই তো সর্বশ্রেষ্ঠ দয়ালু।",
        english_translation:
          "My Lord, forgive and have mercy, and You are the best of the merciful.",
        source_type: "Quran",
        source_reference: "Surah Al-Mu'minun (23:118)",
        tags: ["ramadan", "mercy", "qiyam"],
        personal_notes: "",
      },
    ],
  },
  {
    id: "istikhara_guidance",
    titleEn: "Istikhara, Clarity & Study",
    titleBn: "ইস্তিখারা, জ্ঞান ও সঠিক সিদ্ধান্ত",
    descriptionEn:
      "Duas for major life decisions, exams, ease in complex affairs, clarity of speech, and Allah's help in every matter.",
    descriptionBn:
      "গুরুত্বপূর্ণ সিদ্ধান্ত (ইস্তিখারা), পরীক্ষা ও পড়াশোনা, কাজে সহজতা এবং আল্লাহর সাহায্য কামনার নির্বাচিত দোয়া।",
    badgeEn: "Guidance",
    badgeBn: "দিকনির্দেশনা",
    duas: [
      {
        title: "Dua of Istikhara (Seeking Allah's Best Choice)",
        categoryName: "Personal Duas",
        arabic_text:
          "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ",
        bangla_pronunciation:
          "আল্লাহুম্মা ইন্নী আসতাখীরুকা বি-ইলমিকা, ওয়া আসতাকদিরুকা বিকুদরাতিকা, ওয়া আসআলুকা মিন ফাদলিকাল আযীম; ফাইন্নাকা তাকদিরু ওয়া লা আকদিরু, ওয়া তা'লামু ওয়া লা আ'লামু, ওয়া আনতা আল্লামুল গুয়ূব।",
        bangla_meaning:
          "হে আল্লাহ! আপনার জ্ঞানের মাধ্যমে আমি আপনার কাছে কল্যাণ কামনা করছি এবং আপনার শক্তির মাধ্যমে সামর্থ্য প্রার্থনা করছি; আপনার মহান অনুগ্রহ কামনা করছি। নিশ্চয়ই আপনি সক্ষম ও আমি অক্ষম, আপনি সব জানেন ও আমি কিছুই জানি না; আর আপনিই অদৃশ্য বিষয়ের পূর্ণ জ্ঞানী।",
        english_translation:
          "O Allah, I seek Your counsel by Your knowledge and seek strength by Your power and ask You from Your immense bounty. For indeed You have power and I do not, and You know and I do not, and You are the Knower of the unseen.",
        source_type: "Hadith",
        source_reference: "Sahih al-Bukhari 1162",
        tags: ["istikhara", "guidance", "decision"],
        personal_notes: "Pray two voluntary rak'ahs before reciting and mention your need.",
      },
      {
        title: "Dua of Prophet Musa (AS) for Clarity & Ease (Rabbi-shrah Li)",
        categoryName: "Study & Knowledge",
        arabic_text:
          "رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي ۝ يَفْقَهُوا قَوْلِي",
        bangla_pronunciation:
          "রাব্বিশরাহ্ লী সদরীয়, ওয়া ইয়াস্সির লী আমরীয়, ওয়াহলুল উকদাতাম মিল-লিসানী, ইয়াফকাহূ কাওলী।",
        bangla_meaning:
          "হে আমার প্রতিপালক! আমার বক্ষ প্রশস্ত করে দিন, আমার কাজ সহজ করে দিন এবং আমার জিহ্বার জড়তা দূর করে দিন, যাতে মানুষ আমার কথা বুঝতে পারে।",
        english_translation:
          "My Lord, expand for me my breast, ease for me my task, and untie the knot from my tongue that they may understand my speech.",
        source_type: "Quran",
        source_reference: "Surah Taha (20:25-28)",
        tags: ["study", "clarity", "interviews", "quran"],
        personal_notes: "Recite before exams, presentations, or difficult conversations.",
      },
      {
        title: "Dua for Making Difficult Tasks Easy",
        categoryName: "Study & Knowledge",
        arabic_text:
          "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا",
        bangla_pronunciation:
          "আল্লাহুম্মা লা সাহ্লা ইল্লা মা জা'আলতাহু সাহলা, ওয়া আনতা তাজ'আলুল হাযনা ইযা শি'তা সাহলা।",
        bangla_meaning:
          "হে আল্লাহ! আপনি যা সহজ করে দেন তা ছাড়া কোনো কিছুই সহজ নয়; আর আপনি চাইলে কঠিন কাজকেও সহজ করে দেন।",
        english_translation:
          "O Allah, there is no ease except in that which You have made easy, and You make the difficulty, if You wish, easy.",
        source_type: "Hadith",
        source_reference: "Sahih Ibn Hibban 2427",
        tags: ["ease", "study", "work"],
        personal_notes: "Wonderful dua before starting any challenging task.",
      },
      {
        title: "Dua for Wisdom & Company of the Righteous",
        categoryName: "Study & Knowledge",
        arabic_text: "رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ",
        bangla_pronunciation: "রাব্বি হাব লী হুকমাঁও ওয়া আলহিকনী বিস-সালিহীন।",
        bangla_meaning:
          "হে আমার প্রতিপালক! আমাকে প্রজ্ঞা দান করুন এবং আমাকে সৎকর্মশীলদের অন্তর্ভুক্ত করুন।",
        english_translation:
          "My Lord, grant me wisdom and join me with the righteous.",
        source_type: "Quran",
        source_reference: "Surah Ash-Shu'ara (26:83)",
        tags: ["wisdom", "righteous", "quran"],
        personal_notes: "Dua of Prophet Ibrahim (AS).",
      },
      {
        title: "Dua for Urgent Relief & Help (Ya Hayyu Ya Qayyum)",
        categoryName: "Protection",
        arabic_text:
          "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",
        bangla_pronunciation:
          "ইয়া হাইয়্যু ইয়া কাইয়্যূমু বিরাহমাতিকা আসতাগীস, আসলিহ লী শা'নী কুল্লাহু ওয়া লা তাকিলনী ইলা নাফসী তারফাতা আইন।",
        bangla_meaning:
          "হে চিরঞ্জীব, হে সর্বসত্তার ধারক! আপনার রহমতের উসিলায় সাহায্য প্রার্থনা করছি। আমার সমস্ত বিষয় সুন্দরভাবে সংশোধন করে দিন এবং চোখের পলকের জন্যও আমাকে আমার নিজের ওপর ছেড়ে দেবেন না।",
        english_translation:
          "O Ever-Living, O Sustainer, in Your mercy I seek relief. Rectify all of my affairs and do not leave me to myself even for the blink of an eye.",
        source_type: "Hadith",
        source_reference: "Sunan al-Kubra an-Nasa'i 10330",
        tags: ["morning", "evening", "help", "sunnah"],
        personal_notes: "Recommended morning and evening by the Prophet (SAW).",
      },
      {
        title: "Dua of Need & Hope (Rabbi Inni Lima Anzalta)",
        categoryName: "Personal Duas",
        arabic_text: "رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",
        bangla_pronunciation:
          "রাব্বি ইন্নী লিমা আনযালতা ইলাইয়া মিন খাইরিন ফাকীর।",
        bangla_meaning:
          "হে আমার প্রতিপালক! আপনি আমার প্রতি যে কল্যাণই অবতীর্ণ করবেন, আমি তার প্রতিই মুখাপেক্ষী।",
        english_translation:
          "My Lord, indeed I am, for whatever good You would send down to me, in need.",
        source_type: "Quran",
        source_reference: "Surah Al-Qasas (28:24)",
        tags: ["rizq", "hope", "marriage", "quran"],
        personal_notes: "Dua of Prophet Musa (AS) before Allah blessed him with shelter & family.",
      },
    ],
  },
  {
    id: "healing_relief",
    titleEn: "Healing, Shifa & Tranquility",
    titleBn: "রোগমুক্তি, শিফা ও মানসিক প্রশান্তি",
    descriptionEn:
      "Authentic Ruqyah & Shifa supplications for health, visiting the sick, patience in trials, and inner peace.",
    descriptionBn:
      "অসুস্থতা থেকে আরোগ্য, রুকইয়াহ, বিপদে ধৈর্য ও হৃদয়ের প্রশান্তির নির্ভরযোগ্য দোয়া।",
    badgeEn: "Healing & Peace",
    badgeBn: "শিফা ও প্রশান্তি",
    duas: [
      {
        title: "Prophetic Ruqyah for Complete Healing (Adhhibil-Ba's)",
        categoryName: "Protection",
        arabic_text:
          "اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا",
        bangla_pronunciation:
          "আল্লাহুম্মা রাব্বান-নাসি আযহিবিল বা'স, ইশফিহি ওয়া আনতাশ-শাফী, লা শিফাআ ইল্লা শিফাউকা, শিফাআল লা ইউগাদিরু সাকামা।",
        bangla_meaning:
          "হে মানুষের প্রতিপালক আল্লাহ! কষ্ট দূর করে দিন এবং আরোগ্য দান করুন। আপনিই আরোগ্যদাতা; আপনার আরোগ্য ছাড়া কোনো আরোগ্য নেই—এমন আরোগ্য দিন যা কোনো রোগ বাকি না রাখে।",
        english_translation:
          "O Allah, Lord of mankind, remove the harm and heal, for You are the Healer. There is no healing except Your healing, a healing that leaves behind no illness.",
        source_type: "Hadith",
        source_reference: "Sahih al-Bukhari 5743",
        tags: ["shifa", "healing", "ruqyah", "sick"],
        personal_notes: "Recite while placing hand gently on the area of pain or visiting someone ill.",
      },
      {
        title: "Dua When Visiting a Sick Person (7 Times)",
        categoryName: "Protection",
        arabic_text:
          "أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ",
        bangla_pronunciation:
          "আসআলুল্লাহাল আযীমা রাব্বাল আরশিল আযীমি আইঁ ইয়াশফিয়াক।",
        bangla_meaning:
          "মহান আরশের অধিপতি মহান আল্লাহর কাছে প্রার্থনা করছি—তিনি যেন আপনাকে সুস্থতা দান করেন।",
        english_translation:
          "I ask Allah the Almighty, Lord of the Mighty Throne, to heal you.",
        source_type: "Hadith",
        source_reference: "Jami` at-Tirmidhi 2083",
        tags: ["healing", "visiting-sick", "sunnah"],
        personal_notes: "Recite seven times when visiting an unwell believer.",
      },
      {
        title: "Dua of Prophet Ayyub (AS) for Mercy in Illness",
        categoryName: "Protection",
        arabic_text: "أَنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ",
        bangla_pronunciation:
          "আন্নী মাস্সানিয়াদ দুররু ওয়া আনতা আরহামুর রাহিমীন।",
        bangla_meaning:
          "নিশ্চয়ই আমাকে রোগ-দুঃখ স্পর্শ করেছে, আর আপনি তো সর্বশ্রেষ্ঠ দয়ালু।",
        english_translation:
          "Indeed, adversity has touched me, and You are the Most Merciful of the merciful.",
        source_type: "Quran",
        source_reference: "Surah Al-Anbiya (21:83)",
        tags: ["patience", "healing", "trials", "quran"],
        personal_notes: "Humble prayer of Prophet Ayyub (AS).",
      },
      {
        title: "HasbunAllahu Wa Ni'mal Wakil (Complete Trust in Trials)",
        categoryName: "Protection",
        arabic_text: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
        bangla_pronunciation: "হাসবুনাল্লাহু ওয়া নি'মাল ওয়াকীল।",
        bangla_meaning:
          "আমাদের জন্য আল্লাহই যথেষ্ট এবং তিনিই সর্বোত্তম কর্মবিধায়ক।",
        english_translation:
          "Sufficient for us is Allah, and He is the best Disposer of affairs.",
        source_type: "Quran",
        source_reference: "Surah Ali 'Imran (3:173)",
        tags: ["tawakkul", "peace", "protection", "quran"],
        personal_notes: "Recited by Ibrahim (AS) and Prophet Muhammad (SAW) during fear.",
      },
      {
        title: "Dua in Grief, Loss or Sudden Calamity",
        categoryName: "Protection",
        arabic_text:
          "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي، وَأَخْلِفْ لِي خَيْرًا مِنْهَا",
        bangla_pronunciation:
          "ইন্না লিল্লাহি ওয়া ইন্না ইলাইহি রাজিঊন; আল্লাহুম্মা'জুরনী ফী মুসীবাতী ওয়া আখলিফ লী খাইরাম মিনহা।",
        bangla_meaning:
          "নিশ্চয়ই আমরা আল্লাহরই জন্য এবং নিশ্চয়ই তাঁরই দিকে ফিরে যাব। হে আল্লাহ! আমার এই বিপদে আমাকে প্রতিদান দিন এবং এর পরিবর্তে আরও উত্তম কিছু দান করুন।",
        english_translation:
          "To Allah we belong and to Him we return. O Allah, reward me in my affliction and replace it for me with something better.",
        source_type: "Hadith",
        source_reference: "Sahih Muslim 918",
        tags: ["patience", "calamity", "grief"],
        personal_notes: "Promise of Allah's replacement with something better.",
      },
      {
        title: "Seeking Refuge from Loss of Blessings",
        categoryName: "Protection",
        arabic_text:
          "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ",
        bangla_pronunciation:
          "আল্লাহুম্মা ইন্নী আউযু বিকা মিন যাওয়ালি নি'মাতিকা, ওয়া তাহাওউলি আফিয়াতিকা, ওয়া ফুজাআতি নিকমাতিকা, ওয়া জামী'ই সাখাতিক।",
        bangla_meaning:
          "হে আল্লাহ! আমি আপনার নিকট আপনার অনুগ্রহ বিলুপ্ত হওয়া, আপনার প্রদত্ত সুস্থতা-নিরাপত্তা পরিবর্তিত হওয়া, আকস্মিক শাস্তি এবং আপনার সকল অসন্তুষ্টি থেকে আশ্রয় প্রার্থনা করছি।",
        english_translation:
          "O Allah, I seek refuge in You from the decline of Your blessings, the turning away of Your well-being, Your sudden wrath, and all of Your displeasure.",
        source_type: "Hadith",
        source_reference: "Sahih Muslim 2739",
        tags: ["protection", "health", "blessings"],
        personal_notes: "",
      },
    ],
  },
  {
    id: "rizq_barakah",
    titleEn: "Halal Rizq, Gratitude & Barakah",
    titleBn: "হালাল রিজিক, শুকরিয়া ও বরকত",
    descriptionEn:
      "Supplications for halal sustenance, debt relief, blessing in home & work, and a grateful heart.",
    descriptionBn:
      "হালাল রিজিক, ঋণমুক্তি, পরিবার ও কাজে বরকত এবং কৃতজ্ঞ হৃদয়ের জন্য নির্বাচিত দোয়া।",
    badgeEn: "Rizq & Barakah",
    badgeBn: "রিজিক ও বরকত",
    duas: [
      {
        title: "Dua for Debt Freedom & Halal Sufficiency",
        categoryName: "Daily Life",
        arabic_text:
          "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
        bangla_pronunciation:
          "আল্লাহুম্মাকফিনী বিহালালিকা আন হারামিকা, ওয়া আগনিনী বিফাদলিকা আম্মান সিওয়াক।",
        bangla_meaning:
          "হে আল্লাহ! আপনার হালাল রিজিক দ্বারা আমাকে হারাম থেকে যথেষ্ট করে দিন এবং আপনার অনুগ্রহে অন্য সকলের মুখাপেক্ষিতা থেকে অমুখাপেক্ষী করে দিন।",
        english_translation:
          "O Allah, suffice me with Your lawful sustenance against Your unlawful, and enrich me by Your bounty so that I need none besides You.",
        source_type: "Hadith",
        source_reference: "Jami` at-Tirmidhi 3563",
        tags: ["rizq", "debt", "halal"],
        personal_notes: "Taught by Prophet (SAW) to relieve even mountain-sized debt.",
      },
      {
        title: "Dua of Prophet Sulaiman (AS) for Gratitude & Righteousness",
        categoryName: "Gratitude",
        arabic_text:
          "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ",
        bangla_pronunciation:
          "রাব্বি আওযি'নী আন আশকুরা নি'মাতাকাল্লাতী আন'আমতা আলাইয়া ওয়া আলা ওয়ালিদাইয়া ওয়া আন আ'মালা সালিহান তারদাহু ওয়া আদখিলনী বিরাহমাতিকা ফী ইবাদিকাস সালিহীন।",
        bangla_meaning:
          "হে আমার প্রতিপালক! আমাকে সামর্থ্য দিন যেন আমি আপনার সেই অনুগ্রহের কৃতজ্ঞতা প্রকাশ করতে পারি, যা আপনি আমাকে ও আমার মাতা-পিতাকে দান করেছেন; আর যেন এমন সৎকর্ম করতে পারি যা আপনি পছন্দ করেন এবং আপনার অনুগ্রহে আমাকে আপনার নেক বান্দাদের অন্তর্ভুক্ত করুন।",
        english_translation:
          "My Lord, enable me to be grateful for Your favor which You have bestowed upon me and upon my parents and to do righteousness of which You approve. And admit me by Your mercy into the ranks of Your righteous servants.",
        source_type: "Quran",
        source_reference: "Surah An-Naml (27:19)",
        tags: ["gratitude", "parents", "barakah", "quran"],
        personal_notes: "",
      },
      {
        title: "Dua Seeking Provision from the Best of Providers",
        categoryName: "Gratitude",
        arabic_text:
          "اللَّهُمَّ رَبَّنَا أَنْزِلْ عَلَيْنَا مَائِدَةً مِنَ السَّمَاءِ... وَارْزُقْنَا وَأَنْتَ خَيْرُ الرَّازِقِينَ",
        bangla_pronunciation:
          "আল্লাহুম্মা রাব্বানা আনযিল আলাইনা মা-ইদাতাম মিনাস সামা-ই... ওয়ারযুকনা ওয়া আনতা খাইরুর রাযিকীন।",
        bangla_meaning:
          "হে আমাদের প্রতিপালক আল্লাহ! আমাদেরকে রিজিক দান করুন; নিশ্চয়ই আপনি সর্বোত্তম রিজিকদাতা।",
        english_translation:
          "O Allah, our Lord, provide for us, and You are the best of providers.",
        source_type: "Quran",
        source_reference: "Surah Al-Ma'idah (5:114)",
        tags: ["rizq", "sustenance", "quran"],
        personal_notes: "",
      },
      {
        title: "Dua for Guidance, Piety & Inner Wealth",
        categoryName: "Personal Duas",
        arabic_text:
          "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى، وَالتُّقَى، وَالْعَفَافَ، وَالْغِنَى",
        bangla_pronunciation:
          "আল্লাহুম্মা ইন্নী আসআলুকাল হুদা, ওয়াত-তুকা, ওয়াল-আফাফা, ওয়াল-গিনা।",
        bangla_meaning:
          "হে আল্লাহ! আমি আপনার কাছে হেদায়েত, তাকওয়া (পরহেজগারী), চারিত্রিক পবিত্রতা এবং অন্তরের সচ্ছলতা প্রার্থনা করছি।",
        english_translation:
          "O Allah, indeed I ask You for guidance, piety, chastity, and contentment/self-sufficiency.",
        source_type: "Hadith",
        source_reference: "Sahih Muslim 2721",
        tags: ["guidance", "piety", "rizq"],
        personal_notes: "",
      },
      {
        title: "Dua Leaving Home for Work & Provision",
        categoryName: "Daily Life",
        arabic_text:
          "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
        bangla_pronunciation:
          "বিসমিল্লাহি তাওয়াক্কালতু আলাল্লাহ, লা হাওলা ওয়া লা কুওয়াতা ইল্লা বিল্লাহ।",
        bangla_meaning:
          "আল্লাহর নামে (বের হলাম), আল্লাহর ওপর ভরসা করলাম; আল্লাহর সাহায্য ছাড়া কোনো ক্ষমতা ও শক্তি নেই।",
        english_translation:
          "In the name of Allah, I place my trust in Allah; there is no might nor power except through Allah.",
        source_type: "Hadith",
        source_reference: "Sunan Abi Dawud 5095",
        tags: ["daily", "work", "protection", "sunnah"],
        personal_notes: "Whoever says this when leaving home is guided, sufficed, and protected.",
      },
      {
        title: "Prophetic Dua for Barakah (for Wealth & Family)",
        categoryName: "Gratitude",
        arabic_text:
          "اللَّهُمَّ أَكْثِرْ مَالِي وَوَلَدِي، وَبَارِكْ لِي فِيمَا أَعْطَيْتَنِي",
        bangla_pronunciation:
          "আল্লাহুম্মা আকসির মালী ওয়া ওয়ালাদী, ওয়া বারিক লী ফীমা আ'তাইতানী।",
        bangla_meaning:
          "হে আল্লাহ! আমার সম্পদ ও সন্তান-সন্ততি বৃদ্ধি করুন এবং আপনি আমাকে যা দান করেছেন তাতে বরকত দিন।",
        english_translation:
          "O Allah, increase my wealth and children, and bless me in what You have granted me.",
        source_type: "Hadith",
        source_reference: "Sahih al-Bukhari 6334",
        tags: ["barakah", "family", "wealth"],
        personal_notes: "Prophet Muhammad's (SAW) famous dua for Anas ibn Malik (RA).",
      },
    ],
  },
  {
    id: "salah_masjid",
    titleEn: "Salah, Adhan & Masjid Duas",
    titleBn: "সালাত, আজান ও মসজিদের দোয়া",
    descriptionEn:
      "Essential sunnah prayers after Adhan, entering/leaving the Masjid, during Salah, and gathering completion.",
    descriptionBn:
      "আজানের পর, মসজিদে প্রবেশ ও বের হওয়ার সময়, সালাতের ভেতর ও মজলিস শেষের সুন্নাহ দোয়া।",
    badgeEn: "Salah & Masjid",
    badgeBn: "সালাত ও মসজিদ",
    duas: [
      {
        title: "Dua After Hearing the Adhan",
        categoryName: "Salah",
        arabic_text:
          "اللَّهُمَّ رَبَّ هَٰذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ",
        bangla_pronunciation:
          "আল্লাহুম্মা রাব্বা হাযিহিদ দা'ওয়াতিত তাম্মাহ, ওয়াস-সালাতিল কা-ইমাহ, আতি মুহাম্মাদানিল ওয়াসীলাতা ওয়াল ফাদীলাহ, ওয়াব'আসহু মাকামাম মাহমূদানিল্লাযী ওয়া'আদতাহ।",
        bangla_meaning:
          "হে আল্লাহ! এই পরিপূর্ণ আহ্বান ও প্রতিষ্ঠিতব্য নামাজের প্রতিপালক, মুহাম্মাদ (সা.)-কে ওয়াসীলা ও মর্যাদা দান করুন এবং তাঁকে সেই প্রশংসিত স্থান (মাকামে মাহমুদ)-এ অধিষ্ঠিত করুন, যার প্রতিশ্রুতি আপনি তাঁকে দিয়েছেন।",
        english_translation:
          "O Allah, Lord of this perfect call and established prayer, grant Muhammad Al-Wasilah and excellence, and raise him to the praiseworthy station that You have promised him.",
        source_type: "Hadith",
        source_reference: "Sahih al-Bukhari 614",
        tags: ["adhan", "salah", "sunnah"],
        personal_notes: "Intercession of the Prophet (SAW) becomes lawful for whoever recites this after Adhan.",
      },
      {
        title: "Dua Upon Entering the Masjid",
        categoryName: "Salah",
        arabic_text: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
        bangla_pronunciation: "আল্লাহুম্মাফতাহ্ লী আবওয়াবা রাহমাতিক।",
        bangla_meaning:
          "হে আল্লাহ! আমার জন্য আপনার রহমতের দরজাসমূহ খুলে দিন।",
        english_translation: "O Allah, open for me the gates of Your mercy.",
        source_type: "Hadith",
        source_reference: "Sahih Muslim 713",
        tags: ["masjid", "salah", "sunnah"],
        personal_notes: "Enter with right foot while reciting salawat and this dua.",
      },
      {
        title: "Dua Upon Leaving the Masjid",
        categoryName: "Salah",
        arabic_text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
        bangla_pronunciation: "আল্লাহুম্মা ইন্নী আসআলুকা মিন ফাদলিক।",
        bangla_meaning: "হে আল্লাহ! আমি আপনার অনুগ্রহ প্রার্থনা করছি।",
        english_translation: "O Allah, indeed I ask You of Your bounty.",
        source_type: "Hadith",
        source_reference: "Sahih Muslim 713",
        tags: ["masjid", "rizq", "sunnah"],
        personal_notes: "Step out with left foot calmly.",
      },
      {
        title: "Dua Between the Two Sujood (Prostrations)",
        categoryName: "Salah",
        arabic_text: "رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي",
        bangla_pronunciation: "রাব্বিগফির লী, রাব্বিগফির লী।",
        bangla_meaning: "হে আমার প্রতিপালক! আমাকে ক্ষমা করুন, আমাকে ক্ষমা করুন।",
        english_translation: "My Lord, forgive me. My Lord, forgive me.",
        source_type: "Hadith",
        source_reference: "Sunan Abi Dawud 874",
        tags: ["salah", "sujood", "forgiveness"],
        personal_notes: "Recite while sitting calmly between the two sajdahs.",
      },
      {
        title: "Dua Before Final Salam in Salah (Refuge from 4 Trials)",
        categoryName: "Salah",
        arabic_text:
          "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ",
        bangla_pronunciation:
          "আল্লাহুম্মা ইন্নী আউযু বিকা মিন আযাবি জাহান্নাম, ওয়া মিন আযাবিল কাবর, ওয়া মিন ফিতনাতিল মাহইয়া ওয়াল মামাত, ওয়া মিন শাররি ফিতনাতিল মাসীহিদ দাজ্জাল।",
        bangla_meaning:
          "হে আল্লাহ! আমি আপনার কাছে জাহান্নামের শাস্তি, কবরের শাস্তি, জীবন ও মৃত্যুর ফিতনা এবং মাসীহ দাজ্জালের অনিষ্ট থেকে আশ্রয় প্রার্থনা করছি।",
        english_translation:
          "O Allah, I seek refuge in You from the punishment of Hellfire, from the punishment of the grave, from the trials of life and death, and from the evil trial of the False Messiah (Dajjal).",
        source_type: "Hadith",
        source_reference: "Sahih Muslim 588",
        tags: ["salah", "tashahhud", "protection"],
        personal_notes: "Recite right after Durood in the final Tashahhud before Salam.",
      },
      {
        title: "Kaffaratul Majlis (Dua at End of Gathering or Study)",
        categoryName: "Forgiveness",
        arabic_text:
          "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ",
        bangla_pronunciation:
          "সুবহানাকাল্লাহুম্মা ওয়া বিহামদিকা, আশহাদু আল্লা ইলাহা ইল্লা আনতা, আসতাগফিরুকা ওয়া আতূবু ইলাইক।",
        bangla_meaning:
          "হে আল্লাহ! আপনার প্রশংসাসহ আপনার পবিত্রতা ঘোষণা করছি। আমি সাক্ষ্য দিচ্ছি যে আপনি ছাড়া কোনো সত্য উপাস্য নেই; আমি আপনার কাছে ক্ষমা চাই ও তাওবা করছি।",
        english_translation:
          "Glory be to You, O Allah, and praise. I bear witness that there is no deity except You. I seek Your forgiveness and repent to You.",
        source_type: "Hadith",
        source_reference: "Jami` at-Tirmidhi 3433",
        tags: ["gathering", "forgiveness", "sunnah"],
        personal_notes: "Expiates mistakes spoken unintentionally in a meeting or study session.",
      },
    ],
  },
  {
    id: "daily_life",
    titleEn: "Daily Living, Meals & Etiquette",
    titleBn: "দৈনন্দিন জীবন, পানাহার ও আদব",
    descriptionEn:
      "Essential everyday Sunnah duas for meals, clothing, washroom etiquette, and personal conduct with full Bangla & English guidance.",
    descriptionBn:
      "পানাহার, পোশাক, পবিত্রতা ও দৈনন্দিন জীবনের প্রয়োজনীয় সুন্নাহ দোয়াসমূহ।",
    badgeEn: "Daily Life",
    badgeBn: "দৈনন্দিন",
    duas: [
      {
        title: "Bismillah Before Eating",
        categoryName: "Daily Life",
        arabic_text: "بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ",
        bangla_pronunciation: "বিসমিল্লাহি ওয়া আলা বারাকাতিল্লাহ।",
        bangla_meaning: "আল্লাহর নামে এবং আল্লাহর বরকতে খাওয়া শুরু করছি।",
        english_translation: "In the name of Allah and upon the blessings of Allah.",
        source_type: "Hadith",
        source_reference: "Sunan Abi Dawud 3767 / Sahih al-Bukhari 5376",
        tags: ["eating", "daily", "sunnah", "barakah"],
        personal_notes:
          "If one forgets at the start, say: Bismillahi fi awwalihi wa akhirihi.",
      },
      {
        title: "Dua After Finishing a Meal",
        categoryName: "Gratitude",
        arabic_text:
          "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
        bangla_pronunciation:
          "আলহামদুলিল্লাহিল্লাযী আতআমানী হাযা ওয়া রাযাকানীহি মিন গাইরি হাওলিম মিন্নী ওয়া লা কুওয়্যাহ।",
        bangla_meaning:
          "সকল প্রশংসা সেই আল্লাহর জন্য, যিনি আমাকে আমার কোনো ক্ষমতা ও শক্তি ছাড়াই এ খাবার খাইয়েছেন ও রিজিক দিয়েছেন।",
        english_translation:
          "All praise is for Allah who fed me this and provided it for me without any might or power from myself.",
        source_type: "Hadith",
        source_reference: "Sunan Abi Dawud 4023",
        tags: ["eating", "gratitude", "forgiveness"],
        personal_notes:
          "Whoever recites this after eating will have their previous minor sins forgiven.",
      },
      {
        title: "Dua When Wearing New Clothes",
        categoryName: "Gratitude",
        arabic_text:
          "اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ كَسَوْتَنِيهِ، أَسْأَلُكَ مِنْ خَيْرِهِ وَخَيْرِ مَا صُنِعَ لَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّهِ وَشَرِّ مَا صُنِعَ لَهُ",
        bangla_pronunciation:
          "আল্লাহুম্মা লাকাল হামদু আনতা কাসাওতানীহ; আসআলুকা মিন খাইরিহি ওয়া খাইরি মা সুনিআ লাহু, ওয়া আউযু বিকা মিন শাররিহি ওয়া শাররি মা সুনিআ লাহু।",
        bangla_meaning:
          "হে আল্লাহ! আপনারই প্রশংসা, আপনিই আমাকে এ পোশাক পরিয়েছেন। আমি আপনার কাছে এর কল্যাণ ও এটি যে উদ্দেশ্যে তৈরি তার কল্যাণ চাই এবং এর অনিষ্ট থেকে আশ্রয় চাই।",
        english_translation:
          "O Allah, all praise is for You; You have clothed me with it. I ask You for its goodness and the goodness of what it was made for, and I seek refuge in You from its evil.",
        source_type: "Hadith",
        source_reference: "Sunan Abi Dawud 4020",
        tags: ["clothes", "gratitude", "daily"],
        personal_notes: "Recite with thankfulness whenever putting on a new garment.",
      },
      {
        title: "Dua Before Entering the Washroom",
        categoryName: "Protection",
        arabic_text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
        bangla_pronunciation:
          "আল্লাহুম্মা ইন্নী আউযু বিকা মিনাল খুবুসি ওয়াল খাবাইস।",
        bangla_meaning:
          "হে আল্লাহ! আমি আপনার কাছে দুষ্ট পুরুষ জিন ও দুষ্ট নারী জিনদের অনিষ্ট থেকে আশ্রয় প্রার্থনা করছি।",
        english_translation:
          "O Allah, indeed I seek refuge in You from the male and female evil spirits.",
        source_type: "Hadith",
        source_reference: "Sahih al-Bukhari 142",
        tags: ["protection", "daily", "purity"],
        personal_notes: "Recite silently before stepping inside with the left foot.",
      },
      {
        title: "Dua After Leaving the Washroom",
        categoryName: "Forgiveness",
        arabic_text: "غُفْرَانَكَ",
        bangla_pronunciation: "গুফরানাক।",
        bangla_meaning: "হে আল্লাহ! আমি আপনার ক্ষমা প্রার্থনা করছি।",
        english_translation: "I seek Your forgiveness.",
        source_type: "Hadith",
        source_reference: "Sunan Abi Dawud 30",
        tags: ["purity", "daily", "forgiveness"],
        personal_notes: "Say upon stepping out with the right foot.",
      },
      {
        title: "Dua When Looking in the Mirror",
        categoryName: "Daily Life",
        arabic_text: "اللَّهُمَّ أَحْسَنْتَ خَلْقِي فَأَحْسِنْ خُلُقِي",
        bangla_pronunciation: "আল্লাহুম্মা আহসানতা খালকী ফাআহসিন খুলুকী।",
        bangla_meaning:
          "হে আল্লাহ! আপনি যেমন আমার বাহ্যিক আকৃতি সুন্দর করেছেন, তেমনি আমার চরিত্রও সুন্দর করে দিন।",
        english_translation:
          "O Allah, just as You have made my outward form beautiful, make my character beautiful as well.",
        source_type: "Hadith",
        source_reference: "Musnad Ahmad 24392",
        tags: ["character", "daily", "sunnah"],
        personal_notes: "A gentle reminder that inner character matters even more than appearance.",
      },
    ],
  },
  {
    id: "sleep_night",
    titleEn: "Sleep, Waking & Night Protection",
    titleBn: "ঘুম, তাহাজ্জুদ ও রাতের সুরক্ষা",
    descriptionEn:
      "Prophetic bedtime supplications, Tasbih Fatimah, refuge from restless sleep, and the night waking dua of guaranteed acceptance.",
    descriptionBn:
      "ঘুমানোর আগের সুন্নাহ দোয়া, তাসবিহে ফাতিমী, দুশ্চিন্তামুক্ত ঘুম ও রাতে ঘুম ভাঙলে পাঠের দোয়া।",
    badgeEn: "Sleep & Night",
    badgeBn: "রাতের আমল",
    duas: [
      {
        title: "Dua When Turning Over During Sleep",
        categoryName: "Sleep",
        arabic_text:
          "لَا إِلَهَ إِلَّا اللَّهُ الْوَاحِدُ الْقَهَّارُ، رَبُّ السَّمَاوَاتِ وَالْأَرْضِ وَمَا بَيْنَهُمَا الْعَزِيزُ الْغَفَّارُ",
        bangla_pronunciation:
          "লা ইলাহা ইল্লাল্লাহুল ওয়াহিদুল কাহহার, রাব্বুস সামাওয়াতি ওয়াল আরদি ওয়া মা বাইনাহুমাল আযীযুল গাফফার।",
        bangla_meaning:
          "এক ও মহাপরাক্রমশালী আল্লাহ ছাড়া কোনো উপাস্য নেই; তিনি আসমানসমূহ, জমিন এবং উভয়ের মধ্যবর্তী সবকিছুর প্রতিপালক, পরাক্রমশালী ও পরম ক্ষমাশীল।",
        english_translation:
          "There is no deity except Allah, the One, the Prevailing, Lord of the heavens and the earth and whatever is between them, the Exalted in Might, the Perpetual Forgiver.",
        source_type: "Hadith",
        source_reference: "An-Nasa'i, Amal al-Yawm wal-Laylah 202",
        tags: ["sleep", "night", "dhikr"],
        personal_notes: "Recite softly whenever turning from side to side in sleep.",
      },
      {
        title: "Dua of Surrender Before Sleep (Aslamtu Nafsi)",
        categoryName: "Sleep",
        arabic_text:
          "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ",
        bangla_pronunciation:
          "আল্লাহুম্মা আসলামতু নাফসী ইলাইকা, ওয়া ফাওওয়াদতু আমরী ইলাইকা, ওয়া আলজা'তু যাহরী ইলাইকা, রাগবাতাওঁ ওয়া রাহবাতান ইলাইকা; লা মালজাআ ওয়া লা মানজা মিনকা ইল্লা ইলাইকা; আমানতু বিকিতাবিকাল্লাযী আনযালতা ওয়া বিনাবিইয়্যিকাল্লাযী আরসালতা।",
        bangla_meaning:
          "হে আল্লাহ! আমি নিজেকে আপনার কাছে সঁপে দিলাম, আমার সব বিষয় আপনার ওপর ন্যস্ত করলাম এবং আশা ও ভয় নিয়ে আপনার আশ্রয় নিলাম। আপনার থেকে পালানোর ও মুক্তির কোনো জায়গা আপনার কাছে ছাড়া নেই। আপনি যে কিতাব অবতীর্ণ করেছেন এবং যে নবী প্রেরণ করেছেন তাঁর প্রতি আমি ঈমান আনলাম।",
        english_translation:
          "O Allah, I submit my soul to You, entrust my affair to You, and rely upon You out of hope and fear of You. There is no refuge or escape from You except in You. I believe in Your Book which You revealed and Your Prophet whom You sent.",
        source_type: "Hadith",
        source_reference: "Sahih al-Bukhari 6311",
        tags: ["sleep", "protection", "faith"],
        personal_notes: "Recite on your right side as the last words before sleeping.",
      },
      {
        title: "Tasbih Fatimah Before Sleeping (33-33-34)",
        categoryName: "Sleep",
        arabic_text: "سُبْحَانَ اللَّهِ (٣٣) • الْحَمْدُ لِلَّهِ (٣٣) • اللَّهُ أَكْبَرُ (٣٤)",
        bangla_pronunciation:
          "সুবহানাল্লাহ (৩৩ বার) • আলহামদুলিল্লাহ (৩৩ বার) • আল্লাহু আকবার (৩৪ বার)।",
        bangla_meaning:
          "আল্লাহ অতি পবিত্র (৩৩ বার), সকল প্রশংসা আল্লাহর (৩৩ বার), এবং আল্লাহ সর্বশ্রেষ্ঠ (৩৪ বার)।",
        english_translation:
          "SubhanAllah (33 times), Alhamdulillah (33 times), and Allahu Akbar (34 times) before going to sleep.",
        source_type: "Hadith",
        source_reference: "Sahih al-Bukhari 6318",
        tags: ["sleep", "tasbih", "strength"],
        personal_notes: "Taught by the Prophet (SAW) to Fatimah and Ali (RA) for strength and barakah.",
      },
      {
        title: "Seeking Refuge from Anxiety or Fear in Sleep",
        categoryName: "Protection",
        arabic_text:
          "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ غَضَبِهِ وَعِقَابِهِ وَشَرِّ عِبَادِهِ، وَمِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَنْ يَحْضُرُونِ",
        bangla_pronunciation:
          "আউযু বিকালিমাতিল্লাহিত তাম্মাতি মিন গাদাবিহী ওয়া ইকাবিহী ওয়া শাররি ইবাদিহী, ওয়া মিন হামাযাতিশ শায়াত্বীনি ওয়া আঁই ইয়াহদুরূন।",
        bangla_meaning:
          "আমি আল্লাহর পরিপূর্ণ বাণীসমূহের মাধ্যমে তাঁর ক্রোধ ও শাস্তি, তাঁর বান্দাদের অনিষ্ট এবং শয়তানদের প্ররোচনা ও উপস্থিতি থেকে আশ্রয় প্রার্থনা করছি।",
        english_translation:
          "I seek refuge in the perfect words of Allah from His anger and punishment, from the evil of His servants, and from the whisperings of devils and their presence.",
        source_type: "Hadith",
        source_reference: "Jami` at-Tirmidhi 3528",
        tags: ["sleep", "fear", "protection"],
        personal_notes: "Beneficial when feeling startled, anxious, or unsettled at night.",
      },
      {
        title: "Dua Upon Waking Up at Night (Guaranteed Acceptance)",
        categoryName: "Sleep",
        arabic_text:
          "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
        bangla_pronunciation:
          "লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু লা শারীকা লাহু, লাহুল মুলকু ওয়া লাহুল হামদু ওয়া হুয়া আলা কুল্লি শাইয়িন কাদীর; আলহামদুলিল্লাহি ওয়া সুবহানাল্লাহি ওয়া লা ইলাহা ইল্লাল্লাহু ওয়াল্লাহু আকবারু ওয়া লা হাওলা ওয়া লা কুওয়্যাতা ইল্লা বিল্লাহ।",
        bangla_meaning:
          "এক আল্লাহ ছাড়া কোনো উপাস্য নেই, তাঁর কোনো শরিক নেই; রাজত্ব ও প্রশংসা তাঁরই এবং তিনি সর্ববিষয়ে ক্ষমতাবান। সকল প্রশংসা আল্লাহর, আল্লাহ পবিত্র, আল্লাহ ছাড়া উপাস্য নেই, আল্লাহ সর্বশ্রেষ্ঠ এবং আল্লাহর সাহায্য ছাড়া কোনো শক্তি ও সামর্থ্য নেই।",
        english_translation:
          "There is no deity except Allah alone without partner; to Him belongs dominion and praise, and He is over all things competent. Praise be to Allah, glory be to Allah, there is no deity except Allah, Allah is Greatest, and there is no power or might except through Allah.",
        source_type: "Hadith",
        source_reference: "Sahih al-Bukhari 1154",
        tags: ["tahajjud", "night", "acceptance"],
        personal_notes:
          "Followed by 'Allahummaghfir li' or any sincere dua—or praying two rak'ahs—it is accepted.",
      },
      {
        title: "Dhikr Upon Finishing Witr Prayer",
        categoryName: "Salah",
        arabic_text: "سُبْحَانَ الْمَلِكِ الْقُدُّوسِ",
        bangla_pronunciation: "সুবহানাল মালিকিল কুদ্দূস (৩ বার)।",
        bangla_meaning: "মহাপবিত্র ও সার্বভৌম বাদশাহর পবিত্রতা ঘোষণা করছি।",
        english_translation: "Glory be to the Sovereign, the Most Holy (three times).",
        source_type: "Hadith",
        source_reference: "Sunan Abi Dawud 1430",
        tags: ["witr", "salah", "night"],
        personal_notes: "Repeat three times after the Salam of Witr, lengthening the voice on the third.",
      },
    ],
  },
  {
    id: "travel_weather",
    titleEn: "Travel, Rain & Nature Signs",
    titleBn: "সফর, বৃষ্টি ও প্রাকৃতিক নিদর্শনের দোয়া",
    descriptionEn:
      "Sunnah supplications for travelers, staying in new places, farewells, blessed rain, thunder, and strong winds.",
    descriptionBn:
      "সফর থেকে প্রত্যাবর্তন, বিদায়, নতুন স্থানে অবস্থান এবং বৃষ্টি, বজ্রপাত ও ঝড়ের সময়ের দোয়া।",
    badgeEn: "Travel & Rain",
    badgeBn: "সফর ও প্রকৃতি",
    duas: [
      {
        title: "Dua Upon Returning from a Journey",
        categoryName: "Travel",
        arabic_text: "آيِبُونَ تَائِبُونَ عَابِدُونَ لِرَبِّنَا حَامِدُونَ",
        bangla_pronunciation:
          "আয়িবূনা তায়িবূনা আবিদূনা লিরাব্বিনা হামিদূন।",
        bangla_meaning:
          "আমরা প্রত্যাবর্তনকারী, তাওবাকারী, ইবাদতকারী এবং আমাদের প্রতিপালকের প্রশংসাকারী হিসেবে ফিরে আসছি।",
        english_translation:
          "We are returning, repenting, worshipping, and praising our Lord.",
        source_type: "Hadith",
        source_reference: "Sahih Muslim 1344",
        tags: ["travel", "return", "gratitude"],
        personal_notes: "Recite when returning home safely from a journey.",
      },
      {
        title: "Dua for a Traveler Bidding Farewell",
        categoryName: "Travel",
        arabic_text: "أَسْتَوْدِعُ اللَّهَ دِينَكَ وَأَمَانَتَكَ وَخَوَاتِيمَ عَمَلِكَ",
        bangla_pronunciation:
          "আসতাওদিউল্লাহা দীনাকা ওয়া আমানাতাকা ওয়া খাওয়াতীমা আমালিকা।",
        bangla_meaning:
          "আমি তোমার দ্বীন, তোমার আমানত এবং তোমার সর্বশেষ আমলসমূহকে আল্লাহর হেফাজতে সোপর্দ করছি।",
        english_translation:
          "I entrust your religion, your trust, and the final outcomes of your deeds to Allah.",
        source_type: "Hadith",
        source_reference: "Jami` at-Tirmidhi 3443",
        tags: ["travel", "farewell", "family"],
        personal_notes: "Say to loved ones when they set out on a trip.",
      },
      {
        title: "Dua When Stopping at a New Place",
        categoryName: "Protection",
        arabic_text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
        bangla_pronunciation:
          "আউযু বিকালিমাতিল্লাহিত তাম্মাতি মিন শাররি মা খালাক।",
        bangla_meaning:
          "আমি আল্লাহর পরিপূর্ণ বাণীসমূহের মাধ্যমে তাঁর সৃষ্ট সকল কিছুর অনিষ্ট থেকে আশ্রয় প্রার্থনা করছি।",
        english_translation:
          "I seek refuge in the perfect words of Allah from the evil of what He has created.",
        source_type: "Hadith",
        source_reference: "Sahih Muslim 2708",
        tags: ["travel", "protection", "evening"],
        personal_notes: "Whoever says this when arriving at a place is protected until leaving.",
      },
      {
        title: "Dua When It Rains (Allahumma Sayyiban Nafi'an)",
        categoryName: "Daily Life",
        arabic_text: "اللَّهُمَّ صَيِّبًا نَافِعًا",
        bangla_pronunciation: "আল্লাহুম্মা সাইয়্যিবান নাফিআ।",
        bangla_meaning: "হে আল্লাহ! এ বৃষ্টিকে উপকারী ও কল্যাণকর করুন।",
        english_translation: "O Allah, make it a beneficial rain.",
        source_type: "Hadith",
        source_reference: "Sahih al-Bukhari 1032",
        tags: ["rain", "barakah", "acceptance"],
        personal_notes: "Rain is a blessed time when duas are accepted—make heartfelt dua too.",
      },
      {
        title: "Dua When Hearing Thunder",
        categoryName: "Protection",
        arabic_text:
          "سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ",
        bangla_pronunciation:
          "সুবহানাল্লাযী ইউসাব্বিহুর রা'দু বিহামদিহী ওয়াল মালাইকাতু মিন খীফাতিহ।",
        bangla_meaning:
          "পবিত্র সেই সত্তা, যাঁর প্রশংসাসহ বজ্র তাসবিহ পাঠ করে এবং ফেরেশতারা যাঁর ভয়ে তাসবিহ পড়ে।",
        english_translation:
          "Glory be to Him whom the thunder praises with His gratitude and the angels in awe of Him.",
        source_type: "Hadith",
        source_reference: "Al-Muwatta 1811 / Al-Adab al-Mufrad 723",
        tags: ["thunder", "nature", "dhikr"],
        personal_notes: "Recite softly when hearing thunder instead of expressing panic.",
      },
      {
        title: "Dua During Strong Wind",
        categoryName: "Protection",
        arabic_text:
          "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا، وَخَيْرَ مَا فِيهَا، وَخَيْرَ مَا أُرْسِلَتْ بِهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا، وَشَرِّ مَا فِيهَا، وَشَرِّ مَا أُرْسِلَتْ بِهِ",
        bangla_pronunciation:
          "আল্লাহুম্মা ইন্নী আসআলুকা খাইরাহা ওয়া খাইরা মা ফীহা ওয়া খাইরা মা উরসিলাত বিহি; ওয়া আউযু বিকা মিন শাররিহা ওয়া শাররি মা ফীহা ওয়া শাররি মা উরসিলাত বিহি।",
        bangla_meaning:
          "হে আল্লাহ! আমি আপনার কাছে এ বাতাসের কল্যাণ, এর ভেতরের কল্যাণ এবং যে কল্যাণসহ এটি প্রেরিত হয়েছে তা চাই; আর এর অনিষ্ট, এর ভেতরের অনিষ্ট ও যে অনিষ্টসহ এটি প্রেরিত হয়েছে তা থেকে আপনার আশ্রয় চাই।",
        english_translation:
          "O Allah, I ask You for its good, the good within it, and the good with which it was sent; and I seek refuge in You from its evil, the evil within it, and the evil with which it was sent.",
        source_type: "Hadith",
        source_reference: "Sahih Muslim 899",
        tags: ["wind", "storm", "protection"],
        personal_notes: "Avoid cursing the wind; ask Allah for its mercy and safety.",
      },
    ],
  },
  {
    id: "family_character",
    titleEn: "Family, Parents & Noble Character",
    titleBn: "পরিবার, সন্তান ও উত্তম চরিত্র",
    descriptionEn:
      "Quranic and Prophetic supplications for righteous children, harmony in marriage, gratefulness for parents, and a pure heart.",
    descriptionBn:
      "নেক সন্তান, দাম্পত্য কল্যাণ, পিতা-মাতার প্রতি কৃতজ্ঞতা এবং হিংসামুক্ত ও সুন্দর চরিত্র গঠনের দোয়া।",
    badgeEn: "Family & Character",
    badgeBn: "পরিবার ও চরিত্র",
    duas: [
      {
        title: "Dua for Righteous Offspring (Rabbi Hab Li Min Ladunka)",
        categoryName: "Personal Duas",
        arabic_text: "رَبِّ هَبْ لِي مِنْ لَدُنْكَ ذُرِّيَّةً طَيِّبَةً ۖ إِنَّكَ سَمِيعُ الدُّعَاءِ",
        bangla_pronunciation:
          "রাব্বি হাব লী মিল্লাদুনকা যুররিয়্যাতান ত্বাইয়্যিবাতান ইন্নাকা সামীউদ দুআ।",
        bangla_meaning:
          "হে আমার প্রতিপালক! আপনার পক্ষ থেকে আমাকে পবিত্র ও নেক সন্তান দান করুন। নিশ্চয়ই আপনি দোয়া শ্রবণকারী।",
        english_translation:
          "My Lord, grant me from Yourself a good offspring. Indeed, You are the Hearer of supplication.",
        source_type: "Quran",
        source_reference: "Surah Ali 'Imran (3:38)",
        tags: ["family", "children", "quran"],
        personal_notes: "Heartfelt supplication of Prophet Zakariyya (AS).",
      },
      {
        title: "Dua for Gratitude, Parents & Righteous Children (Al-Ahqaf)",
        categoryName: "Gratitude",
        arabic_text:
          "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَصْلِحْ لِي فِي ذُرِّيَّتِي ۖ إِنِّي تُبْتُ إِلَيْكَ وَإِنِّي مِنَ الْمُسْلِمِينَ",
        bangla_pronunciation:
          "রাব্বি আওযি'নী আন আশকুরা নি'মাতাকাল্লাতী আনআমতা আলাইয়া ওয়া আলা ওয়ালিদাইয়া ওয়া আন আ'মালা সালিহান তারদাহু ওয়া আসলিহ লী ফী যুররিয়্যাতী; ইন্নী তুবতু ইলাইকা ওয়া ইন্নী মিনাল মুসলিমীন।",
        bangla_meaning:
          "হে আমার প্রতিপালক! আমাকে সামর্থ্য দিন যেন আমি আপনার সেই নেয়ামতের শুকরিয়া আদায় করতে পারি যা আপনি আমাকে ও আমার মাতা-পিতাকে দিয়েছেন, এবং এমন নেক আমল করতে পারি যা আপনি পছন্দ করেন। আমার সন্তান-সন্ততিকেও সৎকর্মশীল করে দিন। নিশ্চয়ই আমি আপনার দিকেই তাওবা করছি এবং আমি আত্মসমর্পণকারীদের অন্তর্ভুক্ত।",
        english_translation:
          "My Lord, enable me to be grateful for Your favor which You have bestowed upon me and upon my parents and to do righteousness of which You approve. And make righteous for me my offspring. Indeed, I have repented to You, and indeed, I am of the Muslims.",
        source_type: "Quran",
        source_reference: "Surah Al-Ahqaf (46:15)",
        tags: ["parents", "children", "gratitude", "quran"],
        personal_notes: "Especially recommended upon reaching maturity and throughout family life.",
      },
      {
        title: "Dua for Newlyweds (Barakallahu Laka)",
        categoryName: "Personal Duas",
        arabic_text: "بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
        bangla_pronunciation:
          "বারাকাল্লাহু লাকা ওয়া বারাকা আলাইকা ওয়া জামাআ বাইনাকুমা ফী খাইর।",
        bangla_meaning:
          "আল্লাহ তোমাকে বরকত দিন, তোমার ওপর বরকত নাযিল করুন এবং তোমাদের উভয়কে কল্যাণের ওপর একত্রিত রাখুন।",
        english_translation:
          "May Allah bless you, shower His blessings upon you, and join you both together in goodness.",
        source_type: "Hadith",
        source_reference: "Sunan Abi Dawud 2130",
        tags: ["marriage", "barakah", "family"],
        personal_notes: "Sunnah greeting and blessing for a newly married couple.",
      },
      {
        title: "Dua for Good Character & Protection from Evil Habits",
        categoryName: "Personal Duas",
        arabic_text:
          "اللَّهُمَّ اهْدِنِي لِأَحْسَنِ الْأَخْلَاقِ لَا يَهْدِي لِأَحْسَنِهَا إِلَّا أَنْتَ، وَاصْرِفْ عَنِّي سَيِّئَهَا لَا يَصْرِفُ عَنِّي سَيِّئَهَا إِلَّا أَنْتَ",
        bangla_pronunciation:
          "আল্লাহুম্মাহদিনী লিআহসানিল আখলাকি লা ইয়াহদী লিআহসানিহা ইল্লা আনতা, ওয়াসরিফ আন্নী সাইয়্যিআহা লা ইয়াসরিফু আন্নী সাইয়্যিআহা ইল্লা আনতা।",
        bangla_meaning:
          "হে আল্লাহ! আমাকে উত্তম চরিত্রের পথে পরিচালিত করুন; আপনি ছাড়া কেউ উত্তম চরিত্রের পথ দেখাতে পারে না। আর আমার থেকে মন্দ চরিত্র দূরে সরিয়ে দিন; আপনি ছাড়া কেউ তা দূরে সরাতে পারে না।",
        english_translation:
          "O Allah, guide me to the best of character, for none guides to the best of it except You; and turn away from me bad character, for none turns it away except You.",
        source_type: "Hadith",
        source_reference: "Sahih Muslim 771",
        tags: ["character", "salah", "guidance"],
        personal_notes: "Recited by the Prophet (SAW) in the opening supplication of Salah.",
      },
      {
        title: "Dua Removing Hatred & Envy from the Heart",
        categoryName: "Forgiveness",
        arabic_text:
          "رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِلَّذِينَ آمَنُوا رَبَّنَا إِنَّكَ رَءُوفٌ رَحِيمٌ",
        bangla_pronunciation:
          "রাব্বানাগফির লানা ওয়া লিইখওয়ানিনাল্লাযীনা সাবাকূনা বিল ঈমানি ওয়া লা তাজআল ফী কুলূবিনা গিল্লাল লিল্লাযীনা আমানূ; রাব্বানা ইন্নাকা রাঊফুর রাহীম।",
        bangla_meaning:
          "হে আমাদের প্রতিপালক! আমাদেরকে এবং ঈমানে অগ্রণী আমাদের ভাইদেরকে ক্ষমা করুন এবং মুমিনদের প্রতি আমাদের অন্তরে কোনো বিদ্বেষ রাখবেন না। হে আমাদের রব! নিশ্চয়ই আপনি অত্যন্ত স্নেহশীল ও পরম দয়ালু।",
        english_translation:
          "Our Lord, forgive us and our brothers who preceded us in faith and put not in our hearts any resentment toward those who have believed. Our Lord, indeed You are Kind and Merciful.",
        source_type: "Quran",
        source_reference: "Surah Al-Hashr (59:10)",
        tags: ["heart", "brotherhood", "quran"],
        personal_notes: "Purifies the heart toward family, friends, and the wider Ummah.",
      },
      {
        title: "Seeking Refuge from Ignoble Character & Desires",
        categoryName: "Protection",
        arabic_text:
          "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ مُنْكَرَاتِ الْأَخْلَاقِ وَالْأَعْمَالِ وَالْأَهْوَاءِ",
        bangla_pronunciation:
          "আল্লাহুম্মা ইন্নী আউযু বিকা মিন মুনকারাতিল আখলাকি ওয়াল আ'মালি ওয়াল আহওয়া।",
        bangla_meaning:
          "হে আল্লাহ! আমি আপনার কাছে নিন্দনীয় চরিত্র, অসৎ কাজ এবং কুপ্রবৃত্তি থেকে আশ্রয় প্রার্থনা করছি।",
        english_translation:
          "O Allah, I seek refuge in You from reprehensible manners, deeds, and desires.",
        source_type: "Hadith",
        source_reference: "Jami` at-Tirmidhi 3591",
        tags: ["character", "protection", "self-control"],
        personal_notes: "Guards against anger, arrogance, and harmful impulses.",
      },
    ],
  },
  {
    id: "hajj_protection",
    titleEn: "Hajj, Umrah & Comprehensive Protection",
    titleBn: "হজ, উমরাহ ও সার্বিক সুরক্ষার দোয়া",
    descriptionEn:
      "Sacred Talbiyah, Safa & Marwah, Day of Arafah, daily morning-evening shields, protection of children, and comprehensive well-being (Afiyah).",
    descriptionBn:
      "তালবিয়াহ, সাফা-মারওয়া ও আরাফার দোয়া, সন্তানদের সুরক্ষা এবং সকাল-সন্ধ্যার পূর্ণাঙ্গ নিরাপত্তা ও আফিয়াহ লাভের দোয়া।",
    badgeEn: "Hajj & Shield",
    badgeBn: "হজ ও সুরক্ষা",
    duas: [
      {
        title: "Talbiyah of Hajj & Umrah",
        categoryName: "Travel",
        arabic_text:
          "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ",
        bangla_pronunciation:
          "লাব্বাইক আল্লাহুম্মা লাব্বাইক, লাব্বাইকা লা শারীকা লাকা লাব্বাইক, ইন্নাল হামদা ওয়ান নি'মাতা লাকা ওয়াল মুলক, লা শারীকা লাক।",
        bangla_meaning:
          "আমি হাজির হে আল্লাহ, আমি হাজির! আমি হাজির, আপনার কোনো শরিক নেই, আমি হাজির! নিশ্চয়ই সকল প্রশংসা, নেয়ামত এবং রাজত্ব আপনারই; আপনার কোনো শরিক নেই।",
        english_translation:
          "Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Surely all praise, grace, and dominion belong to You. You have no partner.",
        source_type: "Hadith",
        source_reference: "Sahih al-Bukhari 1549",
        tags: ["hajj", "umrah", "talbiyah"],
        personal_notes: "Chanted with humility and devotion upon entering Ihram.",
      },
      {
        title: "Dua on Mount Safa & Marwah",
        categoryName: "Gratitude",
        arabic_text:
          "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ",
        bangla_pronunciation:
          "লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু লা শারীকা লাহু, লাহুল মুলকু ওয়া লাহুল হামদু, ইউহয়ী ওয়া ইউমীতু ওয়া হুয়া আলা কুল্লি শাইয়িন কাদীর; লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু আনজাযা ওয়া'দাহু, ওয়া নাসারা আবদাহু, ওয়া হাযামাল আহযাবা ওয়াহদাহ।",
        bangla_meaning:
          "এক আল্লাহ ছাড়া কোনো উপাস্য নেই, তাঁর কোনো শরিক নেই; রাজত্ব ও প্রশংসা তাঁরই, তিনি জীবন ও মৃত্যু দেন এবং তিনি সর্ববিষয়ে ক্ষমতাবান। এক আল্লাহ ছাড়া উপাস্য নেই; তিনি তাঁর প্রতিশ্রুতি পূরণ করেছেন, তাঁর বান্দাকে সাহায্য করেছেন এবং একাই শত্রুদলকে পরাজিত করেছেন।",
        english_translation:
          "There is no deity except Allah alone without partner; to Him belongs dominion and praise; He gives life and causes death and is over all things competent. He fulfilled His promise, aided His servant, and defeated the confederates alone.",
        source_type: "Hadith",
        source_reference: "Sahih Muslim 1218",
        tags: ["umrah", "hajj", "tawhid"],
        personal_notes: "Face the Qiblah on Safa and Marwah, repeat 3 times, and make personal dua between.",
      },
      {
        title: "Best Dua for the Day of Arafah",
        categoryName: "Gratitude",
        arabic_text:
          "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
        bangla_pronunciation:
          "লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু লা শারীকা লাহু, লাহুল মুলকু ওয়া লাহুল হামদু ওয়া হুয়া আলা কুল্লি শাইয়িন কাদীর।",
        bangla_meaning:
          "এক আল্লাহ ছাড়া কোনো উপাস্য নেই, তাঁর কোনো শরিক নেই। রাজত্ব তাঁরই এবং সকল প্রশংসা তাঁরই; আর তিনি সব কিছুর ওপর সর্বশক্তিমান।",
        english_translation:
          "None has the right to be worshipped but Allah alone, without partner; to Him belongs all sovereignty and praise, and He is Omnipotent over all things.",
        source_type: "Hadith",
        source_reference: "Jami` at-Tirmidhi 3585",
        tags: ["arafah", "hajj", "dhikr"],
        personal_notes: "Described by the Prophet (SAW) as the best remembrance on the Day of Arafah.",
      },
      {
        title: "Dua Protecting Children (U'idhukuma bi-Kalimatillah)",
        categoryName: "Protection",
        arabic_text:
          "أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
        bangla_pronunciation:
          "উঈযুকুমা বিকালিমাতিল্লাহিত তাম্মাতি মিন কুল্লি শাইতানিওঁ ওয়া হাম্মাহ, ওয়া মিন কুল্লি আইনিন লাম্মাহ।",
        bangla_meaning:
          "আমি তোমাদের উভয়কে আল্লাহর পরিপূর্ণ বাণীসমূহের আশ্রয়ে দিচ্ছি—প্রত্যেক শয়তান, বিষধর প্রাণী ও প্রতিটি ক্ষতিকর বদনজর থেকে।",
        english_translation:
          "I seek protection for you both in the perfect words of Allah from every devil and every poisonous creature and from every envious evil eye.",
        source_type: "Hadith",
        source_reference: "Sahih al-Bukhari 3371",
        tags: ["children", "protection", "evil-eye"],
        personal_notes: "Prophet (SAW) recited this over Hasan and Husain; adapt pronoun for one child (U'idhuka/U'idhuki).",
      },
      {
        title: "Dua for Morning & Evening Safety (Bismillahilladhi)",
        categoryName: "Morning & Evening",
        arabic_text:
          "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
        bangla_pronunciation:
          "বিসমিল্লাহিল্লাযী লা ইয়াদুররু মা'আসমিহী শাইউন ফিল আরদি ওয়া লা ফিস সামা-ই ওয়া হুয়াস সামীউল আলীম।",
        bangla_meaning:
          "সেই আল্লাহর নামে (আশ্রয় নিচ্ছি), যাঁর নামের বরকতে আসমান ও জমিনের কোনো কিছুই ক্ষতি করতে পারে না; আর তিনি সর্বশ্রোতা ও সর্বজ্ঞ।",
        english_translation:
          "In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, All-Knowing.",
        source_type: "Hadith",
        source_reference: "Sunan Abi Dawud 5088",
        tags: ["morning", "evening", "protection"],
        personal_notes: "Recite 3 times in the morning and 3 times in the evening for protection against sudden harm.",
      },
      {
        title: "Comprehensive Dua for Pardon & Well-Being in Both Worlds",
        categoryName: "Protection",
        arabic_text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ",
        bangla_pronunciation:
          "আল্লাহুম্মা ইন্নী আসআলুকাল আফওয়া ওয়াল আফিয়াতা ফিদ্দুনইয়া ওয়াল আখিরাহ।",
        bangla_meaning:
          "হে আল্লাহ! আমি আপনার কাছে দুনিয়া ও আখিরাতে ক্ষমা এবং সার্বিক সুস্থতা ও নিরাপত্তা (আফিয়াহ) প্রার্থনা করছি।",
        english_translation:
          "O Allah, I ask You for pardon and well-being in this world and in the Hereafter.",
        source_type: "Hadith",
        source_reference: "Sunan Ibn Majah 3871",
        tags: ["afiyah", "morning", "evening", "forgiveness"],
        personal_notes: "The Prophet (SAW) advised asking Allah for Afiyah constantly.",
      },
      {
        title: "Dua Against Laziness, Old Age & Trials",
        categoryName: "Protection",
        arabic_text:
          "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَالْهَرَمِ، وَعَذَابِ الْقَبْرِ",
        bangla_pronunciation:
          "আল্লাহুম্মা ইন্নী আউযু বিকা মিনাল আজযি ওয়াল কাসালি, ওয়াল জুবনি ওয়াল বুখলি, ওয়াল হারামি ওয়া আযাবিল কাবর।",
        bangla_meaning:
          "হে আল্লাহ! আমি আপনার কাছে অক্ষমতা, অলসতা, ভীরুতা, কৃপণতা, জরাজীর্ণ বার্ধক্য এবং কবরের শাস্তি থেকে আশ্রয় প্রার্থনা করছি।",
        english_translation:
          "O Allah, I seek refuge in You from incapacity, laziness, cowardice, miserliness, decrepit old age, and the punishment of the grave.",
        source_type: "Hadith",
        source_reference: "Sahih Muslim 2722",
        tags: ["productivity", "protection", "sunnah"],
        personal_notes: "Ask Allah for active energy, generosity, and courage every morning.",
      },
      {
        title: "Dua Seeking Allah's Love & Pleasure",
        categoryName: "Personal Duas",
        arabic_text:
          "اللَّهُمَّ إِنِّي أَسْأَلُكَ حُبَّكَ وَحُبَّ مَنْ يُحِبُّكَ وَالْعَمَلَ الَّذِي يُبَلِّغُنِي حُبَّكَ",
        bangla_pronunciation:
          "আল্লাহুম্মা ইন্নী আসআলুকা হুব্বাকা ওয়া হুব্বা মাই ইউহিব্বুকা ওয়াল আমালাল্লাযী ইউবাল্লিগুনী হুব্বাক।",
        bangla_meaning:
          "হে আল্লাহ! আমি আপনার ভালোবাসা চাই, যে আপনাকে ভালোবাসে তার ভালোবাসা চাই এবং এমন আমলের তৌফিক চাই যা আমাকে আপনার ভালোবাসার নিকটবর্তী করে দেয়।",
        english_translation:
          "O Allah, I ask You for Your love, the love of those who love You, and the deeds that will bring me to Your love.",
        source_type: "Hadith",
        source_reference: "Jami` at-Tirmidhi 3490",
        tags: ["love", "faith", "sincerity"],
        personal_notes: "Known as the heartfelt dua of Prophet Dawud (AS) shared by the Prophet (SAW).",
      },
    ],
  },
  {
    id: "evil_eye",
    titleEn: "Protection from Evil Eye (Bad Nazar)",
    titleBn: "বদনজর ও হিংসা থেকে সুরক্ষার দোয়া",
    descriptionEn:
      "Authentic Quranic Mu'awwidhat (3 Quls), blessing others with Allahumma Barik, and Prophetic shields against envy and the evil eye.",
    descriptionBn:
      "বদনজর, হিংসা ও কুদৃষ্টি থেকে আত্মরক্ষার জন্য সূরা ইখলাস, ফালাক, নাস এবং কুরআন-সুন্নাহর নির্বাচিত দোয়াসমূহ।",
    badgeEn: "Evil Eye Shield",
    badgeBn: "বদনজর সুরক্ষা",
    duas: [
      {
        title: "Surah Al-Falaq (Refuge from Envy & Evil Eye)",
        categoryName: "Protection",
        arabic_text:
          "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ",
        bangla_pronunciation:
          "কুল আউযু বিরাব্বিল ফালাক, মিন শাররি মা খালাক, ওয়া মিন শাররি গাসিকিন ইযা ওয়াকাব, ওয়া মিন শাররিন নাফফাসাতি ফিল উকাদ, ওয়া মিন শাররি হাসিদিন ইযা হাসাদ।",
        bangla_meaning:
          "বলুন, আমি ভোরের প্রতিপালকের কাছে আশ্রয় চাই—তাঁর সৃষ্ট সকল কিছুর অনিষ্ট থেকে, রাতের অন্ধকারের অনিষ্ট থেকে যখন তা গভীর হয়, গ্রন্থিতে ফুঁকদানকারী জাদুকরদের অনিষ্ট থেকে এবং হিংসুকের হিংসার অনিষ্ট থেকে যখন সে হিংসা করে।",
        english_translation:
          "Say: I seek refuge in the Lord of daybreak, from the evil of that which He created, and from the evil of darkness when it settles, and from the evil of the blowers in knots, and from the evil of an envier when he envies.",
        source_type: "Quran",
        source_reference: "Surah Al-Falaq (113:1-5)",
        tags: ["evil-eye", "envy", "protection", "quran"],
        personal_notes: "Recite 3 times morning, evening, and before sleep; blow gently into palms and wipe over body.",
      },
      {
        title: "Surah An-Nas (Refuge from Waswas & Harm)",
        categoryName: "Protection",
        arabic_text:
          "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ",
        bangla_pronunciation:
          "কুল আউযু বিরাব্বিন্নাস, মালিকিন্নাস, ইলাহিন্নাস, মিন শাররিল ওয়াসওয়াসিল খান্নাস, আল্লাযী ইউওয়াসউইসু ফী সুদূরিন্নাস, মিনাল জিন্নাতি ওয়ান্নাস।",
        bangla_meaning:
          "বলুন, আমি মানুষের প্রতিপালক, মানুষের অধিপতি এবং মানুষের ইলাহের কাছে আশ্রয় চাই—আত্মগোপনকারী কুমন্ত্রণাদাতার অনিষ্ট থেকে, যে মানুষের অন্তরে কুমন্ত্রণা দেয়, জিন ও মানুষের মধ্য থেকে।",
        english_translation:
          "Say: I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the evil of the retreating whisperer who whispers into the breasts of mankind, from among the jinn and mankind.",
        source_type: "Quran",
        source_reference: "Surah An-Nas (114:1-6)",
        tags: ["evil-eye", "waswas", "protection", "quran"],
        personal_notes: "Paired with Al-Falaq as Al-Mu'awwidhatayn—the unmatched Prophetic protection.",
      },
      {
        title: "Surah Al-Ikhlas (Shield of Pure Tawhid)",
        categoryName: "Protection",
        arabic_text:
          "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
        bangla_pronunciation:
          "কুল হুওয়াল্লাহু আহাদ, আল্লাহুস সামাদ, লাম ইয়ালিদ ওয়া লাম ইঊলাদ, ওয়া লাম ইয়াকুল্লাহু কুফুওয়ান আহাদ।",
        bangla_meaning:
          "বলুন, তিনি আল্লাহ এক ও অদ্বিতীয়; আল্লাহ অমুখাপেক্ষী; তিনি কাউকে জন্ম দেননি এবং তাঁকেও জন্ম দেওয়া হয়নি; এবং তাঁর সমকক্ষ কেউ নেই।",
        english_translation:
          "Say: He is Allah, Who is One. Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.",
        source_type: "Quran",
        source_reference: "Surah Al-Ikhlas (112:1-4)",
        tags: ["tawhid", "protection", "three-quls", "quran"],
        personal_notes: "Recite along with Al-Falaq and An-Nas three times every morning and evening.",
      },
      {
        title: "Saying MashaAllah & Allahumma Barik Against Evil Eye",
        categoryName: "Daily Life",
        arabic_text: "مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ ۚ اللَّهُمَّ بَارِكْ عَلَيْهِ",
        bangla_pronunciation:
          "মাশাআল্লাহু লা কুওয়্যাতা ইল্লা বিল্লাহ; আল্লাহুম্মা বারিক আলাইহ।",
        bangla_meaning:
          "আল্লাহ যা চেয়েছেন তাই হয়েছে; আল্লাহর সাহায্য ছাড়া কোনো শক্তি নেই। হে আল্লাহ! এতে বরকত দান করুন।",
        english_translation:
          "What Allah has willed! There is no power except through Allah. O Allah, bless them.",
        source_type: "Hadith",
        source_reference: "Surah Al-Kahf (18:39) & Sunan Ibn Majah 3509",
        tags: ["evil-eye", "barakah", "daily"],
        personal_notes:
          "Whenever admiring something in yourself, your family, or others, say Allahumma Barik so evil eye does not harm.",
      },
      {
        title: "Protection from the Envious Gaze (Surah Al-Qalam)",
        categoryName: "Protection",
        arabic_text:
          "وَإِنْ يَكَادُ الَّذِينَ كَفَرُوا لَيُزْلِقُونَكَ بِأَبْصَارِهِمْ لَمَّا سَمِعُوا الذِّكْرَ وَيَقُولُونَ إِنَّهُ لَمَجْنُونٌ ۝ وَمَا هُوَ إِلَّا ذِكْرٌ لِلْعَالَمِينَ",
        bangla_pronunciation:
          "ওয়া ইঁয় ইয়াকাদুল্লাযীনা কাফারূ লাইউযলিকূনাকা বিআবসারিহিম লাম্মা সামিঊয যিকরা ওয়া ইয়াকূলূনা ইন্নাহু লামাজনূন; ওয়া মা হুয়া ইল্লা যিকরুল লিলআলামীন।",
        bangla_meaning:
          "কাফেররা যখন কুরআন শোনে তখন তারা যেন তাদের দৃষ্টি দ্বারা আপনাকে আছড়ে ফেলতে চায় এবং বলে, সে তো নিশ্চয়ই পাগল। অথচ এটি তো বিশ্বজগতের জন্য উপদেশ ছাড়া আর কিছুই নয়।",
        english_translation:
          "And indeed, those who disbelieve would almost make you slip with their eyes when they hear the message, and they say, 'Indeed, he is mad.' But it is not except a reminder to the worlds.",
        source_type: "Quran",
        source_reference: "Surah Al-Qalam (68:51-52)",
        tags: ["evil-eye", "protection", "quran"],
        personal_notes: "Widely recited alongside Mu'awwidhat when seeking protection from harsh gazes.",
      },
      {
        title: "Complete Night & Day Shield Against Sihr & Harm",
        categoryName: "Protection",
        arabic_text:
          "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ الَّتِي لَا يُجَاوِزُهُنَّ بَرٌّ وَلَا فَاجِرٌ مِنْ شَرِّ مَا خَلَقَ وَذَرَأَ وَبَرَأَ، وَمِنْ شَرِّ مَا يَنْزِلُ مِنَ السَّمَاءِ وَمِنْ شَرِّ مَا يَعْرُجُ فِيهَا، وَمِنْ شَرِّ طَوَارِقِ اللَّيْلِ وَالنَّهَارِ إِلَّا طَارِقًا يَطْرُقُ بِخَيْرٍ يَا رَحْمَنُ",
        bangla_pronunciation:
          "আউযু বিকালিমাতিল্লাহিত তাম্মাতিল্লাতী লা ইউজাউইযুহুন্না বাররুওঁ ওয়া লা ফাজিরুন মিন শাররি মা খালাকা ওয়া দ্বারাআ ওয়া বারাআ, ওয়া মিন শাররি মা ইয়ানযিলু মিনাস সামা-ই ওয়া মিন শাররি মা ইয়া'রুজু ফীহা, ওয়া মিন শাররি তাওয়ারিকিল লাইলি ওয়ান্নাহারি ইল্লা তারিকান ইয়াতরুকু বিখাইরিন ইয়া রাহমান।",
        bangla_meaning:
          "আমি আল্লাহর সেই পরিপূর্ণ বাণীসমূহের আশ্রয় নিচ্ছি, যা কোনো নেককার বা পাপাচারী অতিক্রম করতে পারে না—তাঁর সৃষ্ট সবকিছুর অনিষ্ট থেকে, আসমান থেকে যা অবতীর্ণ হয় ও আসমানে যা ওঠে তার অনিষ্ট থেকে এবং রাত ও দিনের আকস্মিক বিপদ থেকে, তবে যা কল্যাণ নিয়ে আসে তা ব্যতীত, হে পরম করুণাময়।",
        english_translation:
          "I seek refuge in the perfect words of Allah, which neither the righteous nor the wicked can surpass, from the evil of what He created and brought into existence, from the evil that descends from the sky and ascends into it, and from the evil of night and day visitors except one who comes with good, O Most Merciful.",
        source_type: "Hadith",
        source_reference: "Musnad Ahmad 15460 / Sahih al-Jami 74",
        tags: ["evil-eye", "sihr", "protection", "ruqyah"],
        personal_notes: "Taught to the Prophet (SAW) by Jibril (AS) for protection against Shayatin and unseen harm.",
      },
    ],
  },
  {
    id: "ruqyah",
    titleEn: "Ruqyah Shariah & Spiritual Cure",
    titleBn: "রুকইয়াহ শারইয়াহ ও আধ্যাত্মিক আরোগ্য",
    descriptionEn:
      "Authentic Quranic and Sunnah Ruqyah—including Al-Fatihah, Jibril's Ruqyah, pain relief formula (Bismillah 3x, A'udhu 7x), and inner peace.",
    descriptionBn:
      "কুরআন ও সহীহ সুন্নাহ ভিত্তিক রুকইয়াহ—সূরা ফাতিহা, জিবরীল (আ.)-এর রুকইয়াহ, শরীরের ব্যথার আমল ও আত্মিক শিফার দোয়া।",
    badgeEn: "Ruqyah Shariah",
    badgeBn: "রুকইয়াহ",
    duas: [
      {
        title: "Ruqyah of Angel Jibril (AS) for Every Illness & Envy",
        categoryName: "Protection",
        arabic_text:
          "بِسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِسْمِ اللَّهِ أَرْقِيكَ",
        bangla_pronunciation:
          "বিসমিল্লাহি আরকীকা মিন কুল্লি শাইয়িন ইউ'যীকা, মিন শাররি কুল্লি নাফসিন আও আইনি হাসিদিন, আল্লাহু ইয়াশফীকা, বিসমিল্লাহি আরকীক।",
        bangla_meaning:
          "আল্লাহর নামে আমি আপনাকে ঝাড়ফুঁক করছি—যেকোনো কষ্টদায়ক বস্তু থেকে এবং প্রত্যেক ব্যক্তির বা হিংসুকের বদনজরের অনিষ্ট থেকে। আল্লাহ আপনাকে আরোগ্য দান করুন। আল্লাহর নামে আমি আপনাকে রুকইয়াহ করছি।",
        english_translation:
          "In the name of Allah I perform Ruqyah for you, from everything that harms you, from the evil of every soul or envious eye. May Allah heal you; in the name of Allah I perform Ruqyah for you.",
        source_type: "Hadith",
        source_reference: "Sahih Muslim 2186",
        tags: ["ruqyah", "evil-eye", "healing"],
        personal_notes:
          "Recite over yourself (replacing -ka with -ni) or over a loved one/child seeking Allah's cure.",
      },
      {
        title: "Ruqyah for Pain in the Body (Bismillah 3x, A'udhu 7x)",
        categoryName: "Protection",
        arabic_text:
          "بِسْمِ اللَّهِ (ثَلَاثًا) • أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ (سَبْعًا)",
        bangla_pronunciation:
          "বিসমিল্লাহ (৩ বার) • আউযু বিল্লাহি ওয়া কুদরাতিহী মিন শাররি মা আজিদু ওয়া উহাযিরু (৭ বার)।",
        bangla_meaning:
          "আল্লাহর নামে (৩ বার)। আমি যে ব্যথা অনুভব করছি এবং যার আশঙ্কা করছি, তার অনিষ্ট থেকে আমি আল্লাহ ও তাঁর কুদরতের আশ্রয় নিচ্ছি (৭ বার)।",
        english_translation:
          "In the name of Allah (three times). I seek refuge in Allah and His power from the evil of what I feel and fear (seven times).",
        source_type: "Hadith",
        source_reference: "Sahih Muslim 2202",
        tags: ["ruqyah", "pain", "healing"],
        personal_notes: "Place your right hand directly on the area of pain while reciting.",
      },
      {
        title: "Surah Al-Fatihah (The Greatest Ruqyah & Cure)",
        categoryName: "Salah",
        arabic_text:
          "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
        bangla_pronunciation:
          "বিসমিল্লাহির রাহমানির রাহীম। আলহামদু লিল্লাহি রাব্বিল আলামীন। আর রাহমানির রাহীম। মালিকি ইয়াওমিদ্দীন। ইয়্যাকা না'বুদু ওয়া ইয়্যাকা নাসতাঈন। ইহদিনাস সিরাতাল মুস্তাকীম। সিরাতাল্লাযীনা আনআমতা আলাইহিম, গাইরিল মাগদূবি আলাইহিম ওয়া লাদ দোয়াল্লীন।",
        bangla_meaning:
          "পরম করুণাময় ও অসীম দয়ালু আল্লাহর নামে। সকল প্রশংসা জগতসমূহের প্রতিপালক আল্লাহর জন্য। যিনি পরম করুণাময়, অতি দয়ালু। প্রতিদান দিবসের মালিক। আমরা কেবল আপনারই ইবাদত করি এবং কেবল আপনারই সাহায্য চাই। আমাদেরকে সরল পথ দেখান—তাদের পথ, যাদেরকে আপনি অনুগ্রহ করেছেন; তাদের পথ নয় যারা ক্রোধের শিকার ও পথভ্রষ্ট।",
        english_translation:
          "In the name of Allah, the Entirely Merciful, the Especially Merciful. All praise is due to Allah, Lord of the worlds... Guide us to the straight path.",
        source_type: "Quran",
        source_reference: "Surah Al-Fatihah (1:1-7) / Sahih al-Bukhari 5736",
        tags: ["ruqyah", "fatihah", "healing", "quran"],
        personal_notes: "Confirmed by the Prophet (SAW) as the greatest Ruqyah of the Quran (recite 7 times with conviction).",
      },
      {
        title: "Seeking Refuge from Shaytan's Whispers in Salah & Heart",
        categoryName: "Protection",
        arabic_text:
          "أَعُوذُ بِاللَّهِ السَّمِيعِ الْعَلِيمِ مِنَ الشَّيْطَانِ الرَّجِيمِ، مِنْ هَمْزِهِ وَنَفْخِهِ وَنَفْثِهِ",
        bangla_pronunciation:
          "আউযু বিল্লাহিস সামীইল আলীমি মিনাশ শাইতানির রাজীম, মিন হামযিহী ওয়া নাফখিহী ওয়া নাফসিহ।",
        bangla_meaning:
          "আমি সর্বশ্রোতা ও সর্বজ্ঞ আল্লাহর কাছে বিতাড়িত শয়তানের প্ররোচনা, অহংকার ও কুমন্ত্রণা থেকে আশ্রয় প্রার্থনা করছি।",
        english_translation:
          "I seek refuge in Allah, the All-Hearing, the All-Knowing, from the accursed devil, from his madness, his arrogance, and his harmful whispers.",
        source_type: "Hadith",
        source_reference: "Sunan Abi Dawud 775",
        tags: ["ruqyah", "waswas", "salah", "protection"],
        personal_notes: "Recite before reading Quran or whenever intrusive thoughts try to distract the heart.",
      },
      {
        title: "Prophetic Ruqyah for Wounds, Fever & Illness",
        categoryName: "Protection",
        arabic_text:
          "بِسْمِ اللَّهِ، تُرْبَةُ أَرْضِنَا، بِرِيقَةِ بَعْضِنَا، يُشْفَى سَقِيمُنَا، بِإِذْنِ رَبِّنَا",
        bangla_pronunciation:
          "বিসমিল্লাহি তুরবাতু আরদিনা বিরীকাতি বা'দিনা ইউশফা সাকীমুনা বিইযনি রাব্বিনা।",
        bangla_meaning:
          "আল্লাহর নামে—আমাদের জমিনের মাটি ও আমাদের কারও লালার বরকতে, আমাদের প্রতিপালকের অনুমতিক্রমে আমাদের অসুস্থ ব্যক্তি সুস্থ হয়ে উঠুক।",
        english_translation:
          "In the name of Allah, the dust of our earth with the saliva of one of us—our sick one will be cured by the permission of our Lord.",
        source_type: "Hadith",
        source_reference: "Sahih al-Bukhari 5745",
        tags: ["ruqyah", "healing", "sunnah"],
        personal_notes: "Authentic Sunnah supplication reminding us that cure (Shifa) is solely by Allah's permission.",
      },
      {
        title: "Quranic Verse of Spiritual Healing (Wa Nunazzilu Minal-Quran)",
        categoryName: "Personal Duas",
        arabic_text:
          "وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِلْمُؤْمِنِينَ",
        bangla_pronunciation:
          "ওয়া নুনাযযিলু মিনাল কুরআনি মা হুয়া শিফাউওঁ ওয়া রাহমাতুল লিলমু'মিনীন।",
        bangla_meaning:
          "আর আমি কুরআন থেকে এমন কিছু নাযিল করি, যা মুমিনদের জন্য শিফা (আরোগ্য) এবং রহমত।",
        english_translation:
          "And We send down of the Quran that which is healing and mercy for the believers.",
        source_type: "Quran",
        source_reference: "Surah Al-Isra (17:82)",
        tags: ["ruqyah", "shifa", "quran"],
        personal_notes: "Reflect on this verse during Ruqyah sessions to strengthen yaqin (certainty) in the Quran.",
      },
    ],
  },
];

export function getStarterPackById(id: string): StarterPackDefinition | null {
  return STARTER_PACKS.find((pack) => pack.id === id) ?? null;
}

export function getPackTag(packId: StarterPackId): string {
  return `pack:${packId}`;
}
