import type { SampleDuaSeed } from "@/constants/defaults";

export type StarterPackId = "rabbana" | "sunnah" | "ramadan";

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
];

export function getStarterPackById(id: string): StarterPackDefinition | null {
  return STARTER_PACKS.find((pack) => pack.id === id) ?? null;
}

export function getPackTag(packId: StarterPackId): string {
  return `pack:${packId}`;
}
