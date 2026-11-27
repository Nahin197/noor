import type { SampleDuaSeed } from "@/constants/defaults";

export type StarterPackId =
  | "rabbana"
  | "sunnah"
  | "ramadan"
  | "istikhara_guidance"
  | "healing_relief"
  | "rizq_barakah"
  | "salah_masjid";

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
];

export function getStarterPackById(id: string): StarterPackDefinition | null {
  return STARTER_PACKS.find((pack) => pack.id === id) ?? null;
}

export function getPackTag(packId: StarterPackId): string {
  return `pack:${packId}`;
}
