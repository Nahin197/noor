export type AppLanguage = "en" | "bn";

export const CATEGORY_BN_MAP: Record<string, string> = {
  "Morning & Evening": "সকাল ও সন্ধ্যা",
  Salah: "সালাত (নামাজ)",
  Protection: "সুরক্ষা ও আশ্রয়",
  Forgiveness: "ক্ষমা ও তাওবা",
  Gratitude: "কৃতজ্ঞতা",
  Sleep: "ঘুম ও জাগরণ",
  "Study & Knowledge": "জ্ঞান ও পড়াশোনা",
  Travel: "ভ্রমণ",
  "Daily Life": "দৈনন্দিন জীবন",
  "Personal Duas": "ব্যক্তিগত দোয়া",
};

export const PRAYER_BN_MAP: Record<string, string> = {
  Fajr: "ফজর",
  Sunrise: "সূর্যোদয়",
  "Sunrise (Shuruq)": "সূর্যোদয় (শুরুক)",
  Dhuhr: "যোহর",
  Asr: "আসর",
  Maghrib: "মাগরিব",
  Isha: "ইশা",
};

export const SOURCE_TYPE_BN_MAP: Record<string, string> = {
  Quran: "কুরআন",
  Hadith: "হাদিস",
  Other: "অন্যান্য",
  Personal: "ব্যক্তিগত",
};

export const DUA_TITLE_BN_MAP: Record<string, string> = {
  // Sample Duas
  "Dua Before Sleeping": "ঘুমানোর আগে দোয়া",
  "Dua After Waking Up": "ঘুম থেকে জাগ্রত হওয়ার দোয়া",
  "Dua for Knowledge (Rabbi Zidni Ilma)": "জ্ঞান বৃদ্ধির দোয়া (রাব্বি যিদনী ইলমা)",
  "Sayyidul Istighfar (Master Supplication for Forgiveness)":
    "সাইয়্যেদুল ইস্তিগফার (ক্ষমা প্রার্থনার শ্রেষ্ঠ দোয়া)",

  // 15 Essential Quranic Rabbana Duas
  "Rabbana Taqabbal Minna (Acceptance of Deeds)":
    "রাব্বানা তাকাব্বাল মিন্না (আমল কবুলের দোয়া)",
  "Rabbana Atina Fid-Dunya Hasanah":
    "রাব্বানা আতিনা ফিদ্দুনইয়া হাসানাহ (দুনিয়া ও আখিরাতের কল্যাণ)",
  "Rabbana Afrigh 'Alaina Sabran (Patience & Victory)":
    "রাব্বানা আফরিগ আলাইনা সাবরা (ধৈর্য ও দৃঢ়তার দোয়া)",
  "Rabbana La Tu'akhidhna (End of Surah Al-Baqarah)":
    "রাব্বানা লা তুআখিযনা (সূরা বাকারার শেষ দোয়া)",
  "Rabbana La Tuzigh Qulubana (Steadfast Heart)":
    "রাব্বানা লা তুযিগ কুলূবানা (অন্তর অবিচল রাখার দোয়া)",
  "Rabbana-ghfir Lana Dhunubana (Pardon & Firmness)":
    "রাব্বানাগফির লানা যুনূবানা (ক্ষমা ও দৃঢ়তার দোয়া)",
  "Rabbana Innana Sami'na Munadiyan (Pardon & Righteous End)":
    "রাব্বানা ইন্নানা সামি'না মুনাদিয়া (মাগফিরাত ও নেক মৃত্যুর দোয়া)",
  "Rabbana Wa Atina Ma Wa'adtana (No Disgrace on Qiyamah)":
    "রাব্বানা ওয়া আতিনা মা ওয়া'আদতানা (কিয়ামতের লাঞ্ছনা থেকে মুক্তি)",
  "Rabbana Zalamna Anfusana (Dua of Prophet Adam AS)":
    "রাব্বানা যলামনা আনফুসানা (আদম আ.-এর তাওবার দোয়া)",
  "Rabbi-j'alni Muqimas-Salah (Establishing Prayer)":
    "রাব্বিজ'আলনী মুকীমাস সালাহ (নামাজ কায়েমের দোয়া)",
  "Rabbana-ghfir Li Wa li-Walidayya (Parents & Believers)":
    "রাব্বানাগফির লী ওয়া লিওয়ালিদাইয়া (মাতা-পিতা ও মুমিনদের ক্ষমা)",
  "Rabbana Atina Min Ladunka Rahmah (Guidance in Affairs)":
    "রাব্বানা আতিনা মিল্লাদুনকা রাহমাহ (রহমত ও সঠিক পথের দোয়া)",
  "Rabbana Amanna Faghfir Lana Wa-rhamna":
    "রাব্বানা আমান্না ফাগফির লানা ওয়ারহামনা (ঈমান ও দয়া কামনা)",
  "Rabbana-srif 'Anna Adhaba Jahannam":
    "রাব্বানাসরিফ আন্না আযাবা জাহান্নাম (জাহান্নাম থেকে মুক্তির দোয়া)",
  "Rabbana Hab Lana Min Azwajina (Blessed Family)":
    "রাব্বানা হাব লানা মিন আযওয়াজিনা (নেক পরিবার ও সন্তানের দোয়া)",

  // Prophetic Sunnah Essentials
  "Dua for Parents (Rabbi-rhamhuma)": "পিতা-মাতার জন্য দোয়া (রাব্বির হামহুমা)",
  "Ayat al-Kursi (Verse of Protection)":
    "আয়াতুল কুরসি (সুরক্ষার শ্রেষ্ঠ আয়াত)",
  "Dua for Anxiety, Debt & Hardship":
    "দুশ্চিন্তা, ঋণ ও কষ্ট থেকে মুক্তির দোয়া",
  "Dua for Steadfastness of the Heart":
    "দ্বীনের ওপর অন্তর অবিচল রাখার দোয়া",
  "Dua for Travel & Boarding Transport": "সফর ও যানবাহনে আরোহণের দোয়া",
  "Dua for Beneficial Knowledge & Pure Provision":
    "উপকারী জ্ঞান, পবিত্র রিজিক ও কবুল আমলের দোয়া",
  "HasbiyAllahu La Ilaha Illa Huwa (Total Reliance)":
    "হাসবিয়াল্লাহু লা ইলাহা ইল্লা হুয়া (আল্লাহর ওপর ভরসা)",
  "Dua Entering Home": "ঘরে প্রবেশের দোয়া",

  // Ramadan, Fasting & Laylatul Qadr
  "Dua for Laylatul Qadr (Night of Decree)": "লাইলাতুল কদরের দোয়া",
  "Dua When Breaking the Fast (Iftar)": "ইফতারের দোয়া (রোজা ভাঙার দোয়া)",
  "Dua Upon Sighting the New Moon (Hilal)": "নতুন চাঁদ দেখার দোয়া",
  "Dua of Prophet Yunus (AS) in Distress":
    "বিপদে হযরত ইউনুস (আ.)-এর দোয়া",
  "Dua for Help in Worship & Gratitude":
    "ইবাদত ও কৃতজ্ঞতায় সাহায্য কামনার দোয়া",
  "Rabbi-ghfir Warham (Best of the Merciful)":
    "রাব্বিগফির ওয়ারহাম (ক্ষমা ও রহমতের দোয়া)",

  // Istikhara, Clarity & Study
  "Dua of Istikhara (Seeking Allah's Best Choice)":
    "ইস্তিখারার দোয়া (উত্তম সিদ্ধান্ত কামনা)",
  "Dua of Prophet Musa (AS) for Clarity & Ease (Rabbi-shrah Li)":
    "হযরত মূসা (আ.)-এর দোয়া (বক্ষ প্রশস্ত ও কথা সহজ করার দোয়া)",
  "Dua for Making Difficult Tasks Easy":
    "কঠিন কাজ সহজ হওয়ার দোয়া",
  "Dua for Wisdom & Company of the Righteous":
    "প্রজ্ঞা ও নেককারদের সঙ্গ লাভের দোয়া",
  "Dua for Urgent Relief & Help (Ya Hayyu Ya Qayyum)":
    "সকল কাজে সাহায্য ও সংশোধনের দোয়া (ইয়া হাইয়্যু ইয়া কাইয়্যূম)",
  "Dua of Need & Hope (Rabbi Inni Lima Anzalta)":
    "কল্যাণ ও রিজিক লাভের বিনীত দোয়া (রাব্বি ইন্নী লিমা আনযালতা)",

  // Healing, Shifa & Tranquility
  "Prophetic Ruqyah for Complete Healing (Adhhibil-Ba's)":
    "রোগমুক্তি ও শিফার নববী রুকইয়াহ",
  "Dua When Visiting a Sick Person (7 Times)":
    "অসুস্থ ব্যক্তিকে দেখার সময় দোয়া (৭ বার)",
  "Dua of Prophet Ayyub (AS) for Mercy in Illness":
    "অসুস্থতা ও কষ্টে হযরত আইয়্যুব (আ.)-এর দোয়া",
  "HasbunAllahu Wa Ni'mal Wakil (Complete Trust in Trials)":
    "হাসবুনাল্লাহু ওয়া নি'মাল ওয়াকীল (বিপদে পূর্ণ ভরসা)",
  "Dua in Grief, Loss or Sudden Calamity":
    "শোক, ক্ষতি ও বিপদ-আপদে পড়ার দোয়া",
  "Seeking Refuge from Loss of Blessings":
    "নেয়ামত ও সুস্থতা হারানো থেকে আশ্রয় প্রার্থনার দোয়া",

  // Halal Rizq, Gratitude & Barakah
  "Dua for Debt Freedom & Halal Sufficiency":
    "ঋণমুক্তি ও হালাল সচ্ছলতার দোয়া",
  "Dua of Prophet Sulaiman (AS) for Gratitude & Righteousness":
    "হযরত সুলাইমান (আ.)-এর শুকরিয়া ও নেক আমলের দোয়া",
  "Dua Seeking Provision from the Best of Providers":
    "সর্বোত্তম রিজিকদাতার কাছে রিজিক প্রার্থনার দোয়া",
  "Dua for Guidance, Piety & Inner Wealth":
    "হেদায়েত, তাকওয়া ও অন্তরের সচ্ছলতার দোয়া",
  "Dua Leaving Home for Work & Provision":
    "কাজ ও জীবিকার উদ্দেশ্যে ঘর থেকে বের হওয়ার দোয়া",
  "Prophetic Dua for Barakah (for Wealth & Family)":
    "সম্পদ ও পরিবারে বরকতের নববী দোয়া",

  // Salah, Adhan & Masjid Duas
  "Dua After Hearing the Adhan": "আজানের পরের দোয়া",
  "Dua Upon Entering the Masjid": "মসজিদে প্রবেশের দোয়া",
  "Dua Upon Leaving the Masjid": "মসজিদ থেকে বের হওয়ার দোয়া",
  "Dua Between the Two Sujood (Prostrations)": "দুই সিজদার মধ্যবর্তী দোয়া",
  "Dua Before Final Salam in Salah (Refuge from 4 Trials)":
    "সালাতে সালামের আগে ৪ ফিতনা থেকে আশ্রয় প্রার্থনার দোয়া",
  "Kaffaratul Majlis (Dua at End of Gathering or Study)":
    "কাফফারাতুল মজলিস (বৈঠক বা পড়া শেষে দোয়া)",

  // Daily Living, Meals & Etiquette
  "Bismillah Before Eating": "খাওয়ার শুরুতে বিসমিল্লাহ পাঠের দোয়া",
  "Dua After Finishing a Meal": "খাবার শেষ করার পরের দোয়া",
  "Dua When Wearing New Clothes": "নতুন পোশাক পরিধানের দোয়া",
  "Dua Before Entering the Washroom": "ওয়াশরুমে প্রবেশের আগের দোয়া",
  "Dua After Leaving the Washroom": "ওয়াশরুম থেকে বের হওয়ার দোয়া",
  "Dua When Looking in the Mirror": "আয়না দেখার দোয়া",

  // Sleep, Waking & Night Protection
  "Dua When Turning Over During Sleep": "ঘুমের মধ্যে পার্শ্ব পরিবর্তনের দোয়া",
  "Dua of Surrender Before Sleep (Aslamtu Nafsi)":
    "ঘুমানোর আগে নিজেকে আল্লাহর কাছে সঁপে দেওয়ার দোয়া",
  "Tasbih Fatimah Before Sleeping (33-33-34)":
    "ঘুমানোর আগে তাসবিহে ফাতিমী (৩৩-৩৩-৩৪)",
  "Seeking Refuge from Anxiety or Fear in Sleep":
    "ঘুমে ভয় ও অস্থিরতা থেকে আশ্রয় প্রার্থনার দোয়া",
  "Dua Upon Waking Up at Night (Guaranteed Acceptance)":
    "রাতে ঘুম ভেঙে গেলে পাঠ করার দোয়া",
  "Dhikr Upon Finishing Witr Prayer": "বিতরের সালাম ফেরানোর পরের জিকির",

  // Travel, Rain & Nature Signs
  "Dua Upon Returning from a Journey": "সফর থেকে ফিরে আসার দোয়া",
  "Dua for a Traveler Bidding Farewell": "মুসাফিরকে বিদায় জানানোর দোয়া",
  "Dua When Stopping at a New Place": "নতুন কোনো স্থানে অবস্থান করার দোয়া",
  "Dua When It Rains (Allahumma Sayyiban Nafi'an)": "বৃষ্টি বর্ষণের সময় দোয়া",
  "Dua When Hearing Thunder": "বজ্রপাতের শব্দ শোনার দোয়া",
  "Dua During Strong Wind": "প্রবল বাতাস ও ঝড়ের সময় দোয়া",

  // Family, Parents & Noble Character
  "Dua for Righteous Offspring (Rabbi Hab Li Min Ladunka)":
    "নেক সন্তানের জন্য হযরত যাকারিয়া (আ.)-এর দোয়া",
  "Dua for Gratitude, Parents & Righteous Children (Al-Ahqaf)":
    "শুকরিয়া, মাতা-পিতা ও সন্তান সংশোধনের দোয়া",
  "Dua for Newlyweds (Barakallahu Laka)": "নবদম্পতির জন্য বরকতের দোয়া",
  "Dua for Good Character & Protection from Evil Habits":
    "উত্তম চরিত্র অর্জন ও মন্দ স্বভাব থেকে বাঁচার দোয়া",
  "Dua Removing Hatred & Envy from the Heart":
    "অন্তর থেকে হিংসা ও বিদ্বেষ দূর করার দোয়া",
  "Seeking Refuge from Ignoble Character & Desires":
    "অসৎ চরিত্র ও কুপ্রবৃত্তি থেকে আশ্রয় প্রার্থনার দোয়া",

  // Hajj, Umrah & Comprehensive Protection
  "Talbiyah of Hajj & Umrah": "হজ ও উমরাহর তালবিয়াহ",
  "Dua on Mount Safa & Marwah": "সাফা ও মারওয়ায় পাঠ করার দোয়া",
  "Best Dua for the Day of Arafah": "আরাফার দিনের শ্রেষ্ঠ দোয়া",
  "Dua Protecting Children (U'idhukuma bi-Kalimatillah)":
    "সন্তানদের সুরক্ষায় নববী দোয়া",
  "Dua for Morning & Evening Safety (Bismillahilladhi)":
    "সকাল-সন্ধ্যায় সর্ববিধ অনিষ্ট থেকে নিরাপত্তার দোয়া",
  "Comprehensive Dua for Pardon & Well-Being in Both Worlds":
    "দুনিয়া ও আখিরাতে ক্ষমা ও সুস্থতার পূর্ণাঙ্গ দোয়া",
  "Dua Against Laziness, Old Age & Trials":
    "অলসতা, বার্ধক্য ও কবরের আজাব থেকে আশ্রয়ের দোয়া",
  "Dua Seeking Allah's Love & Pleasure":
    "আল্লাহর ভালোবাসা ও সন্তুষ্টি অর্জনের দোয়া",

  // Protection from Evil Eye (Bad Nazar)
  "Surah Al-Falaq (Refuge from Envy & Evil Eye)":
    "সূরা আল-ফালাক (হিংসা ও বদনজর থেকে আশ্রয়)",
  "Surah An-Nas (Refuge from Waswas & Harm)":
    "সূরা আন-নাস (কুমন্ত্রণা ও অনিষ্ট থেকে আশ্রয়)",
  "Surah Al-Ikhlas (Shield of Pure Tawhid)":
    "সূরা আল-ইখলাস (তাওহীদের সুরক্ষা ও মর্যাদা)",
  "Saying MashaAllah & Allahumma Barik Against Evil Eye":
    "বদনজর থেকে বাঁচতে মাশাআল্লাহ ও বরকতের দোয়া",
  "Protection from the Envious Gaze (Surah Al-Qalam)":
    "হিংসুকদের কুদৃষ্টি থেকে সুরক্ষার আয়াত (সূরা কলম)",
  "Complete Night & Day Shield Against Sihr & Harm":
    "জাদু, বদনজর ও রাত-দিনের সর্ববিধ ক্ষতি থেকে সুরক্ষার দোয়া",

  // Ruqyah Shariah & Spiritual Cure
  "Ruqyah of Angel Jibril (AS) for Every Illness & Envy":
    "হযরত জিবরীল (আ.)-এর রুকইয়াহ (রোগ ও বদনজর থেকে আরোগ্য)",
  "Ruqyah for Pain in the Body (Bismillah 3x, A'udhu 7x)":
    "শরীরের যেকোনো ব্যথায় রুকইয়াহ (বিসমিল্লাহ ৩ বার, আউযু ৭ বার)",
  "Surah Al-Fatihah (The Greatest Ruqyah & Cure)":
    "সূরা আল-ফাতিহা (শ্রেষ্ঠ রুকইয়াহ ও শিফা)",
  "Seeking Refuge from Shaytan's Whispers in Salah & Heart":
    "নামাজ ও অন্তরে শয়তানের কুমন্ত্রণা থেকে আশ্রয় প্রার্থনা",
  "Prophetic Ruqyah for Wounds, Fever & Illness":
    "ক্ষত, জ্বর ও অসুস্থতায় নববী রুকইয়াহ",
  "Quranic Verse of Spiritual Healing (Wa Nunazzilu Minal-Quran)":
    "কুরআনের শিফা ও রহমতের আয়াত (ওয়া নুনাযযিলু মিনাল কুরআন)",
};

export function localizeDuaTitle(title: string, lang: AppLanguage): string {
  if (lang === "bn" && DUA_TITLE_BN_MAP[title]) {
    return DUA_TITLE_BN_MAP[title];
  }
  return title;
}

export function localizeCategoryName(name: string, lang: AppLanguage): string {
  if (lang === "bn" && CATEGORY_BN_MAP[name]) {
    return CATEGORY_BN_MAP[name];
  }
  return name;
}

export function localizePrayerName(name: string, lang: AppLanguage): string {
  if (lang === "bn" && PRAYER_BN_MAP[name]) {
    return PRAYER_BN_MAP[name];
  }
  return name;
}

export function localizeSourceType(type: string, lang: AppLanguage): string {
  if (lang === "bn" && SOURCE_TYPE_BN_MAP[type]) {
    return SOURCE_TYPE_BN_MAP[type];
  }
  return type;
}

export const UI_TEXT = {
  en: {
    brandName: "Noor",
    brandTag: "Personal Dua Library",
    duaLibrary: "Dua Library",
    nav: {
      home: "Home",
      myDuas: "My Duas",
      categories: "Categories",
      favorites: "Favorites",
      recentlyRead: "Recently Read",
      adhkar: "Today's Adhkar",
      tasbih: "Tasbih",
      prayerTimes: "Prayer Times",
      settings: "Settings",
      more: "More",
      duasShort: "Duas",
      prayerShort: "Prayer",
      dailyReminder: "Daily Reminder",
      logout: "Logout",
    },
    landing: {
      signIn: "Sign In",
      getStarted: "Get Started",
      badge: "Private, peaceful, and distraction-free",
      headline: "Keep the duas close to your heart.",
      subtitle:
        "Noor is your personal Islamic sanctuary to preserve, organize, and read duas with crisp Arabic typography, Bangla pronunciation, Bangla meaning, digital Tasbih, and live prayer times.",
      createLibrary: "Create Your Library",
      signInToNoor: "Sign In to Noor",
      footerRight: "Peaceful daily remembrance",
      features: [
        {
          title: "Focused Dua Reading",
          desc: "Original Arabic with harakat, Bengali pronunciation, Bangla & English meanings, and personal notes.",
        },
        {
          title: "Digital Tasbih",
          desc: "Tactile circular Dhikr counter with custom targets, undo, haptic feedback, and saved session statistics.",
        },
        {
          title: "Daily Prayer Times",
          desc: "Live next-prayer countdown, Hijri calendar, calculation method controls, and monthly timetables.",
        },
        {
          title: "Private by Design",
          desc: "Stored in your private Neon PostgreSQL database with encrypted sessions and strict server-side isolation.",
        },
      ],
    },
    auth: {
      welcomeBack: "Welcome Back",
      signInSub:
        "Sign in to access your personal duas, Tasbih counter, and prayer times.",
      email: "Email Address",
      password: "Password",
      forgotPassword: "Forgot password?",
      signingIn: "Signing in...",
      signInBtn: "Sign In",
      newToNoor: "New to Noor?",
      createAccountLink: "Create an account",
      createSanctuary: "Create Your Sanctuary",
      signUpSub:
        "Begin your private collection of duas, adhkar, and daily remembrance.",
      yourName: "Your Name",
      confirmPassword: "Confirm Password",
      creatingAccount: "Creating account...",
      createAccountBtn: "Create Account",
      alreadyHaveAccount: "Already have an account?",
      signInLink: "Sign in",
      resetTitle: "Reset Password",
      resetSub:
        "Enter your email address and we will send you a password reset link.",
      sendResetBtn: "Send Reset Link",
      sending: "Sending...",
      rememberedPassword: "Remembered your password?",
      chooseNewPw: "Choose a New Password",
      enterNewPw: "Enter your new password below.",
      newPw: "New Password",
      confirmNewPw: "Confirm New Password",
      updatePw: "Update Password",
      updating: "Updating...",
      backToSignIn: "Back to Sign In",
      resetSentTitle: "Reset Link Requested",
    },
    dashboard: {
      assalamuAlaikum: "Assalamu Alaikum",
      keepClose: "Keep the duas close to your heart.",
      searchPlaceholder:
        "Search your duas by title, Arabic, Bangla pronunciation, meaning, or tags...",
      searchBtn: "Search",
      totalDuas: "Total Duas",
      favorites: "Favorites",
      categories: "Categories",
      todaysTasbih: "Today's Tasbih",
      nextReminder: "Next Reminder",
      paused: "Paused",
      tapToConfigure: "Tap to configure",
      todaysPrayerSchedule: "Today's Prayer Schedule",
      fullSchedule: "Full Schedule",
      nextUpcomingPrayer: "Next Upcoming Prayer",
      nextPrayerTomorrow: "Next Prayer (Tomorrow)",
      countdown: "Countdown",
      continueReading: "Continue Reading",
      continueReadingEmpty:
        "Open any dua from your library to resume where you left off.",
      openMyDuas: "Open My Duas",
      openTasbih: "Open Tasbih",
      manageCategories: "Manage Categories",
      duasCount: "duas",
      recentlyAddedDuas: "Recently Added Duas",
      viewAll: "View All",
      noDuasSavedYet: "No duas saved yet. Add your first dua in My Duas.",
      myFavorites: "My Favorites",
      noFavoritesYet:
        "Favorite any dua while browsing or reading to see it here.",
    },
    duas: {
      title: "My Duas",
      savedCountSingle: "supplication",
      savedCountPlural: "supplications",
      subtitlePrefix: "Your private sanctuary of",
      subtitleMid: "saved",
      loadSamples: "Load Sample Duas",
      removeSamples: "Remove Samples",
      addNewDua: "Add New Dua",
      searchPlaceholder:
        "Search title, Arabic, Bangla pronunciation, meaning, or tags...",
      allCategories: "All Categories",
      sortRecent: "Recently Added",
      sortAlpha: "Alphabetical (A-Z)",
      sortRecentlyRead: "Recently Read",
      favoritesOnly: "Favorites",
      showing: "Showing",
      result: "result",
      results: "results",
      resetFilters: "Reset filters",
      emptyTitle: "Your dua collection is empty",
      emptyDesc:
        "Begin by adding a personal dua with its Arabic text, Bangla pronunciation, and meaning—or load 4 verified sample duas to explore.",
      addFirstDua: "Add Your First Dua",
      noMatchTitle: "No matching duas found",
      noMatchDesc:
        "Try adjusting your search keywords, clearing category filters, or turning off the favorites filter.",
      clearFilters: "Clear Search & Filters",
      read: "Read",
      sampleBadge: "Sample",
      deleteTitle: "Delete Dua?",
      deleteBtn: "Delete Permanently",
    },
    duaForm: {
      addTitle: "Add New Dua",
      editTitle: "Edit Dua",
      modalDesc:
        "Preserve a supplication with Arabic text, Bangla pronunciation, and translation.",
      titleLabel: "Dua Title *",
      titlePlaceholder: "e.g., Dua Before Sleeping",
      arabicLabel: "Arabic Text (with Harakat) *",
      banglaPronLabel: "Bangla Pronunciation (বাংলা উচ্চারণ) *",
      banglaMeaningLabel: "Bangla Meaning (বাংলা অর্থ) *",
      englishLabel: "English Translation (Optional)",
      categoryLabel: "Category *",
      sourceTypeLabel: "Source Type",
      sourceRefLabel: "Source Reference (Optional)",
      sourceRefPlaceholder: "e.g., Sahih al-Bukhari 6324 or Surah 20:114",
      tagsLabel: "Tags (Comma separated)",
      tagsPlaceholder: "e.g., morning, protection, sunnah",
      notesLabel: "Personal Notes (Optional)",
      notesPlaceholder:
        "Reflections, reminders, or when you like to recite this dua...",
      favoriteLabel: "Mark as Favorite",
      favoriteDesc: "Pin this dua to your Favorites list for quick access.",
      cancel: "Cancel",
      saving: "Saving...",
      saveChanges: "Save Changes",
      saveDua: "Save Dua",
      addedToast: "Dua added",
      updatedToast: "Dua updated",
      savedDesc: "has been saved.",
      addedDesc: "is now in your library.",
      saveFailed: "Save failed",
    },
    reader: {
      backToDuas: "Back to My Duas",
      favorite: "Favorite",
      favorited: "Favorited",
      bookmark: "Bookmark",
      bookmarked: "Bookmarked",
      listen: "Listen",
      stop: "Stop",
      copy: "Copy",
      copyArabic: "Copy Arabic",
      copyPronunciation: "Copy Bangla Pronunciation",
      copyMeaning: "Copy Bangla Meaning",
      copyComplete: "Copy Complete Dua",
      textDisplay: "Text & Display",
      arabicSize: "Arabic Size",
      banglaSize: "Bangla Size",
      englishSize: "English Size",
      arabicLabel: "Arabic",
      banglaPronLabel: "Bangla Pronunciation",
      banglaMeaningLabel: "Bangla Meaning",
      englishLabel: "English Translation",
      originalArabic: "Original Arabic",
      banglaPronHeader: "Bangla Pronunciation (বাংলা উচ্চারণ)",
      banglaMeaningHeader: "Bangla Meaning (বাংলা অর্থ)",
      englishHeader: "English Translation",
      sourceHeader: "Source & Reference",
      noRef: "Personal collection (no reference noted)",
      notesHeader: "Personal Notes",
      editNotes: "Edit Notes",
      addNotes: "Add Notes",
      saveNotes: "Save Notes",
      cancel: "Cancel",
      noNotes:
        "No personal notes yet. Click Add Notes to write your own reflection.",
    },
    categoriesPage: {
      title: "Categories",
      subtitle:
        "Organize your supplications by moment, worship, and intention.",
      addCustom: "Add Custom Category",
      emptyTitle: "No categories found",
      emptyDesc:
        "Create your first category to start organizing your duas.",
      createCategory: "Create Category",
      defaultBadge: "Default",
      openCategory: "Open Category",
      duaSingular: "dua",
      duaPlural: "duas",
    },
    favoritesPage: {
      title: "Favorites",
      subtitle: "Duas you keep closest for daily recitation and reflection.",
      searchPlaceholder: "Search your favorite duas...",
      recentlyUpdated: "Recently Updated",
      alphabetical: "Alphabetical (A-Z)",
      emptyTitle: "No favorite duas yet",
      emptyDesc:
        "Tap the heart icon on any dua in your library to pin it here for effortless access.",
      browseMyDuas: "Browse My Duas",
      noMatchTitle: "No matching favorites",
      noMatchDesc: "No favorited duas matched your search query.",
      clearSearch: "Clear Search",
    },
    recentlyReadPage: {
      title: "Recently Read",
      subtitle:
        "Return directly to the supplications you opened most recently.",
      clearHistory: "Clear Reading History",
      emptyTitle: "No reading history yet",
      emptyDesc:
        "When you open a dua to read it, Noor records it here so you can easily continue reading.",
      exploreDuas: "Explore My Duas",
      continueReading: "Continue Reading",
      openDua: "Open Dua",
      lastRead: "Last read",
      readPrefix: "Read",
    },
    tasbih: {
      title: "Digital Tasbih",
      subtitle:
        "Quiet, tactile Dhikr counter with saved sessions and daily statistics.",
      vibration: "Vibration",
      customDhikr: "Custom Dhikr",
      todaysDhikr: "Today's Dhikr",
      last7Days: "Last 7 Days",
      completedRounds: "Completed Rounds",
      target: "Target",
      of: "of",
      tapToCount: "Tap to Count",
      targetReached:
        "Target reached! Start another round or choose a new Dhikr.",
      undo: "Undo",
      reset: "Reset",
      saveFinish: "Save & Finish Round",
      presetsTitle: "Dhikr Presets",
      presetsSub: "Tap a preset to switch your active Tasbih.",
      recentSessions: "Recent Sessions",
      noSessions:
        "Your completed and in-progress Tasbih sessions will appear here.",
      completed: "Completed",
      inProgress: "In progress",
    },
    prayer: {
      title: "Daily Prayer Times",
      today: "Today",
      qiblaTab: "Qibla Finder",
      qiblaFromNorth: "clockwise from True North to Kaaba",
      distanceToKaaba: "Distance to Kaaba",
      qiblaInstructions:
        "Point the top of your phone toward N (True North) or enable the Live Compass on mobile devices to align the Kaaba needle green.",
      enableLiveCompass: "Enable Live Compass",
      stopLiveCompass: "Stop Compass",
      qiblaAligned: "Facing Qibla",
      deviceHeading: "Heading",
      compassUnsupported:
        "Live magnetometer compass is unavailable on this browser. Use the degree bearing from True North.",
      compassPermissionDenied: "Compass orientation permission was declined.",
      monthlyCalendar: "Monthly Calendar",
      locationCalculation: "Location & Calculation",
      nextUpcoming: "Next Upcoming Prayer",
      nextTomorrow: "Next Prayer (Tomorrow)",
      timeRemaining: "Time Remaining",
      method: "Method",
      passed: "Passed",
      next: "Next",
      upcoming: "Upcoming",
      endFajrWindow: "End of Fajr window",
      obligatoryPrayer: "Obligatory daily prayer",
      monthlyTimetable: "Monthly Timetable",
      dateCol: "Date",
      hijriCol: "Hijri",
      locationHeader: "Location",
      useMyLocation: "Use My Location",
      detecting: "Detecting...",
      country: "Country",
      city: "City",
      latitude: "Latitude",
      longitude: "Longitude",
      timezone: "Timezone",
      calcFormatHeader: "Calculation Method & Format",
      calcMethod: "Calculation Method",
      asrMadhhab: "Asr Madhhab",
      highLat: "High Latitude",
      clockFormat: "Clock Format",
      manualAdj: "Manual Minute Adjustments (-60 to +60)",
      prayerReminders: "Prayer Reminders",
      prayerRemindersSub:
        "Uses browser notifications while Noor is open in a browser tab.",
      leadTime: "Lead Time (minutes before)",
      saveAllPrefs: "Save All Prayer Preferences",
      saving: "Saving...",
    },
    settings: {
      title: "Settings",
      subtitle:
        "Personalize your reading experience, reminders, account, and backups.",
      appearanceProfile: "Appearance & Profile",
      displayName: "Display Name",
      theme: "Theme",
      interfaceLanguage: "Interface Language",
      lightMode: "Light Mode",
      darkMode: "Dark Mode",
      systemDefault: "System Default",
      readingPrefs: "Reading Preferences",
      arabicFont: "Arabic Font",
      arabicSize: "Arabic Size (px)",
      banglaSize: "Bangla Size (px)",
      englishSize: "English Size (px)",
      showArabic: "Show Arabic Text",
      showBanglaPron: "Show Bangla Pronunciation",
      showBanglaMeaning: "Show Bangla Meaning",
      showEnglish: "Show English Translation",
      dailyReminder: "Daily Dua Reminder",
      dailyReminderSub:
        "Browser notifications fire at your chosen time while Noor is open.",
      reminderTime: "Reminder Time",
      timezone: "Timezone",
      detectTimezone: "Detect Browser Timezone",
      reminderMessage: "Reminder Message",
      savePrefs: "Save Preferences",
      saving: "Saving...",
      dataManagement: "Data Management & Backup",
      dataManagementSub:
        "Export your entire personal dua collection as JSON or restore from a validated Noor backup file.",
      exportJson: "Export Duas (JSON)",
      importJson: "Import Backup JSON",
      account: "Account",
      signedInAs: "Signed in as",
      newPw: "New Password",
      confirmPw: "Confirm Password",
      changePw: "Change Password",
      logout: "Logout",
      deleteAccount: "Delete Account",
      pushActiveBadge: "Web Push Active",
      pushOpenTabBadge: "Open-Tab Mode (Add VAPID keys for background push)",
      sendTestPush: "Send Test Push",
    },
    adhkar: {
      title: "Today's Adhkar",
      subtitle:
        "Guided Morning, Evening & After-Salah checklist with streak tracking.",
      morning: "Morning Adhkar",
      evening: "Evening Adhkar",
      afterSalah: "After Salah",
      currentStreak: "Current Streak",
      bestStreak: "Best Streak",
      days: "days",
      itemsLabel: "items",
      doneBadge: "Done",
      leftLabel: "left",
      markDone: "Complete",
      tapCardHint: "Tap +1 as you recite each dhikr.",
      routineCompleteTitle: "Alhamdulillah! Routine completed for today.",
      totalRecitations: "recitations completed",
      resetRoutine: "Reset Routine",
      routineReset: "Routine progress cleared for today.",
      resetDialogTitle: "Reset today's routine?",
      resetDialogDesc:
        "This clears today's counts for the selected routine so you can start fresh.",
    },
    share: {
      btn: "Share",
      modalTitle: "Share Dua Card",
      modalDesc:
        "Customize and export a high-resolution PNG card or share via WhatsApp.",
      copyImage: "Copy Image",
      shareBtn: "Share",
      downloadPng: "Download PNG",
      downloadedTitle: "Dua card PNG downloaded",
      exportFailed: "Could not generate image card",
      copiedImgTitle: "Dua card copied to clipboard",
      copyImgUnsupported:
        "Image clipboard is unsupported in this browser—use Download PNG instead.",
    },
    pwa: {
      installApp: "Install Noor App",
      installShort: "Install App",
      installedBadge: "App Installed",
      iosHint:
        "On iPhone/iPad, tap Share and choose \"Add to Home Screen\" to install Noor.",
      offlineBanner:
        "You are offline — cached Duas, Today's Adhkar, and Tasbih remain available and will sync automatically when you reconnect.",
      offlinePending: "pending offline change(s) will sync once online.",
      syncOfflineBtn: "Sync Offline Library",
      syncingOffline: "Syncing...",
      offlineTitle: "Offline Sanctuary",
      offlineDesc:
        "Read your synced personal duas, recite Today's Adhkar, or count Tasbih even without an internet connection.",
      cachedDuasCount: "Cached Duas",
      lastSynced: "Last synced",
      notSyncedYet: "Not synced yet on this browser",
      syncSuccess: "Offline library synced",
      syncFailed: "Could not sync offline library",
      openOfflineReader: "Open Offline Reader",
    },
    packs: {
      button: "Starter Packs",
      modalTitle: "Curated Dua Starter Packs",
      modalDesc:
        "One-click authentic Quranic, Prophetic Sunnah, and Ramadan supplications with Arabic harakat, Bangla pronunciation, meanings, and recitations.",
      importBtn: "Import Pack",
      reimportBtn: "Add Missing",
      importing: "Importing...",
      removeBtn: "Remove Pack",
      removing: "Removing...",
      importedBadge: "Imported",
      duasUnit: "duas",
      previewLabel: "Includes:",
      importSuccess: "Starter pack added to your library",
      removeSuccess: "Starter pack duas removed",
    },
    audio: {
      listen: "Listen",
      pause: "Pause",
      resume: "Resume",
      stop: "Stop",
      loading: "Loading audio...",
      reciterLabel: "Reciter",
      humanBadge: "Studio Recitation",
      customBadge: "Custom Audio",
      ttsBadge: "Device Voice (Fallback)",
      saveOffline: "Save Offline",
      savedOffline: "Saved Offline",
      savingOffline: "Caching...",
      setCustomUrl: "Audio Link",
      customUrlPlaceholder: "https://example.com/dua-recitation.mp3",
      saveCustomUrl: "Save Link",
      clearCustomUrl: "Clear",
      unavailable: "Audio recitation unavailable on this browser.",
    },
  },
  bn: {
    brandName: "নূর",
    brandTag: "ব্যক্তিগত দোয়া লাইব্রেরি",
    duaLibrary: "দোয়া লাইব্রেরি",
    nav: {
      home: "হোম",
      myDuas: "আমার দোয়া",
      categories: "বিভাগসমূহ",
      favorites: "প্রিয় দোয়া",
      recentlyRead: "সম্প্রতি পঠিত",
      adhkar: "আজকের আযকার",
      tasbih: "তাসবিহ",
      prayerTimes: "নামাজের সময়",
      settings: "সেটিংস",
      more: "আরও",
      duasShort: "দোয়া",
      prayerShort: "নামাজ",
      dailyReminder: "দৈনিক রিমাইন্ডার",
      logout: "লগআউট",
    },
    landing: {
      signIn: "সাইন ইন",
      getStarted: "শুরু করুন",
      badge: "ব্যক্তিগত, প্রশান্তিময় ও মনোযোগী",
      headline: "দোয়াগুলোকে আপনার হৃদয়ের কাছাকাছি রাখুন।",
      subtitle:
        "নূর হলো আপনার ব্যক্তিগত ইসলামি দোয়া সংগ্রহশালা—স্পষ্ট আরবি হরফ, বাংলা উচ্চারণ, বাংলা অর্থ, ডিজিটাল তাসবিহ এবং নামাজের সময়সূচিসহ।",
      createLibrary: "আপনার লাইব্রেরি তৈরি করুন",
      signInToNoor: "নূরে সাইন ইন করুন",
      footerRight: "প্রতিদিনের প্রশান্ত জিকির ও দোয়া",
      features: [
        {
          title: "মনোযোগী দোয়া পাঠ",
          desc: "হরকতসহ মূল আরবি, বাংলা উচ্চারণ, বাংলা ও ইংরেজি অর্থ এবং ব্যক্তিগত নোট।",
        },
        {
          title: "ডিজিটাল তাসবিহ",
          desc: "লক্ষ্য নির্ধারণ, আনডু, ভাইব্রেশন এবং সংরক্ষিত সেশন পরিসংখ্যানসহ বৃত্তাকার কাউন্টার।",
        },
        {
          title: "দৈনিক নামাজের সময়",
          desc: "পরবর্তী নামাজের লাইভ কাউন্টডাউন, হিজরি তারিখ, পদ্ধতি সেটিংস ও মাসিক সময়সূচি।",
        },
        {
          title: "সম্পূর্ণ ব্যক্তিগত ও সুরক্ষিত",
          desc: "এনক্রিপ্টেড সেশন ও সার্ভার-সাইড আইসোলেশনসহ আপনার নিজস্ব Neon PostgreSQL ডেটাবেসে সংরক্ষিত।",
        },
      ],
    },
    auth: {
      welcomeBack: "আসসালামু আলাইকুম, স্বাগতম",
      signInSub:
        "আপনার ব্যক্তিগত দোয়া, তাসবিহ কাউন্টার এবং নামাজের সময়সূচি দেখতে সাইন ইন করুন।",
      email: "ইমেইল ঠিকানা",
      password: "পাসওয়ার্ড",
      forgotPassword: "পাসওয়ার্ড ভুলে গেছেন?",
      signingIn: "সাইন ইন হচ্ছে...",
      signInBtn: "সাইন ইন",
      newToNoor: "নূরে নতুন?",
      createAccountLink: "নতুন অ্যাকাউন্ট খুলুন",
      createSanctuary: "আপনার দোয়া সংগ্রহশালা তৈরি করুন",
      signUpSub:
        "আপনার ব্যক্তিগত দোয়া, জিকির ও প্রতিদিনের আমলের সংগ্রহ শুরু করুন।",
      yourName: "আপনার নাম",
      confirmPassword: "পাসওয়ার্ড নিশ্চিত করুন",
      creatingAccount: "অ্যাকাউন্ট তৈরি হচ্ছে...",
      createAccountBtn: "অ্যাকাউন্ট তৈরি করুন",
      alreadyHaveAccount: "ইতিমধ্যে অ্যাকাউন্ট আছে?",
      signInLink: "সাইন ইন করুন",
      resetTitle: "পাসওয়ার্ড রিসেট",
      resetSub:
        "আপনার ইমেইল দিন, আমরা পাসওয়ার্ড রিসেট করার লিংক পাঠাব।",
      sendResetBtn: "রিসেট লিংক পাঠান",
      sending: "পাঠানো হচ্ছে...",
      rememberedPassword: "পাসওয়ার্ড মনে পড়েছে?",
      chooseNewPw: "নতুন পাসওয়ার্ড দিন",
      enterNewPw: "নিচে আপনার নতুন পাসওয়ার্ড লিখুন।",
      newPw: "নতুন পাসওয়ার্ড",
      confirmNewPw: "নতুন পাসওয়ার্ড নিশ্চিত করুন",
      updatePw: "পাসওয়ার্ড আপডেট করুন",
      updating: "আপডেট হচ্ছে...",
      backToSignIn: "সাইন ইন-এ ফিরুন",
      resetSentTitle: "রিসেট লিংক অনুরোধ সফল",
    },
    dashboard: {
      assalamuAlaikum: "আসসালামু আলাইকুম",
      keepClose: "দোয়াগুলোকে আপনার হৃদয়ের কাছাকাছি রাখুন।",
      searchPlaceholder:
        "শিরোনাম, আরবি, বাংলা উচ্চারণ, অর্থ বা ট্যাগ দিয়ে দোয়া খুঁজুন...",
      searchBtn: "খুঁজুন",
      totalDuas: "মোট দোয়া",
      favorites: "প্রিয় দোয়া",
      categories: "বিভাগসমূহ",
      todaysTasbih: "আজকের তাসবিহ",
      nextReminder: "পরবর্তী রিমাইন্ডার",
      paused: "বন্ধ আছে",
      tapToConfigure: "সেট করতে ট্যাপ করুন",
      todaysPrayerSchedule: "আজকের নামাজের সময়সূচি",
      fullSchedule: "সম্পূর্ণ সময়সূচি",
      nextUpcomingPrayer: "পরবর্তী নামাজ",
      nextPrayerTomorrow: "পরবর্তী নামাজ (আগামীকাল)",
      countdown: "বাকি সময়",
      continueReading: "পড়া চালিয়ে যান",
      continueReadingEmpty:
        "যেখান থেকে শেষ করেছেন সেখান থেকে পড়তে যেকোনো দোয়া খুলুন।",
      openMyDuas: "আমার দোয়া দেখুন",
      openTasbih: "তাসবিহ খুলুন",
      manageCategories: "বিভাগ পরিচালনা",
      duasCount: "টি দোয়া",
      recentlyAddedDuas: "সম্প্রতি যোগ করা দোয়া",
      viewAll: "সব দেখুন",
      noDuasSavedYet:
        "এখনো কোনো দোয়া সংরক্ষিত নেই। আমার দোয়া থেকে নতুন দোয়া যোগ করুন।",
      myFavorites: "আমার প্রিয় দোয়া",
      noFavoritesYet:
        "যেকোনো দোয়ায় হার্ট আইকনে ট্যাপ করলে এখানে দেখাবে।",
    },
    duas: {
      title: "আমার দোয়া",
      savedCountSingle: "টি দোয়া",
      savedCountPlural: "টি দোয়া",
      subtitlePrefix: "আপনার সংরক্ষিত",
      subtitleMid: "ব্যক্তিগত",
      loadSamples: "নমুনা দোয়া যোগ করুন",
      removeSamples: "নমুনা সরান",
      addNewDua: "নতুন দোয়া যোগ করুন",
      searchPlaceholder:
        "শিরোনাম, আরবি, বাংলা উচ্চারণ, অর্থ বা ট্যাগ দিয়ে খুঁজুন...",
      allCategories: "সকল বিভাগ",
      sortRecent: "সাম্প্রতিক যোগ করা",
      sortAlpha: "বর্ণানুক্রমিক (A-Z)",
      sortRecentlyRead: "সম্প্রতি পঠিত",
      favoritesOnly: "প্রিয়",
      showing: "দেখানো হচ্ছে",
      result: "টি ফলাফল",
      results: "টি ফলাফল",
      resetFilters: "ফিল্টার রিসেট",
      emptyTitle: "আপনার দোয়া তালিকা এখনো খালি",
      emptyDesc:
        "আরবি, বাংলা উচ্চারণ ও অর্থসহ আপনার প্রথম দোয়া যোগ করুন—অথবা ৪টি নির্ভরযোগ্য নমুনা দোয়া যোগ করে শুরু করুন।",
      addFirstDua: "প্রথম দোয়া যোগ করুন",
      noMatchTitle: "কোনো মিল পাওয়া যায়নি",
      noMatchDesc:
        "অনুসন্ধানের শব্দ পরিবর্তন করুন অথবা বিভাগ ও প্রিয় ফিল্টার পরিষ্কার করুন।",
      clearFilters: "ফিল্টার পরিষ্কার করুন",
      read: "পড়ুন",
      sampleBadge: "নমুনা",
      deleteTitle: "দোয়াটি মুছে ফেলবেন?",
      deleteBtn: "স্থায়ীভাবে মুছুন",
    },
    duaForm: {
      addTitle: "নতুন দোয়া যোগ করুন",
      editTitle: "দোয়া সম্পাদনা করুন",
      modalDesc:
        "আরবি টেক্সট, বাংলা উচ্চারণ ও অনুবাদসহ আপনার দোয়াটি সংরক্ষণ করুন।",
      titleLabel: "দোয়ার শিরোনাম *",
      titlePlaceholder: "যেমন: ঘুমানোর আগে দোয়া",
      arabicLabel: "আরবি টেক্সট (হরকতসহ) *",
      banglaPronLabel: "বাংলা উচ্চারণ *",
      banglaMeaningLabel: "বাংলা অর্থ *",
      englishLabel: "ইংরেজি অনুবাদ (ঐচ্ছিক)",
      categoryLabel: "বিভাগ *",
      sourceTypeLabel: "সূত্রের ধরন",
      sourceRefLabel: "সূত্র ও রেফারেন্স (ঐচ্ছিক)",
      sourceRefPlaceholder: "যেমন: সহীহ বুখারী ৬৩২৪ বা সূরা ২০:১১৪",
      tagsLabel: "ট্যাগ (কমা দিয়ে আলাদা করুন)",
      tagsPlaceholder: "যেমন: সকাল, সুরক্ষা, সুন্নাহ",
      notesLabel: "ব্যক্তিগত নোট (ঐচ্ছিক)",
      notesPlaceholder:
        "আপনার ভাবনা, স্মরণ বা কখন এই দোয়াটি পড়তে পছন্দ করেন...",
      favoriteLabel: "প্রিয় তালিকায় রাখুন",
      favoriteDesc:
        "দ্রুত খুঁজে পেতে দোয়াটি আপনার প্রিয় তালিকায় পিন করুন।",
      cancel: "বাতিল",
      saving: "সংরক্ষণ হচ্ছে...",
      saveChanges: "পরিবর্তন সংরক্ষণ করুন",
      saveDua: "দোয়া সংরক্ষণ করুন",
      addedToast: "নতুন দোয়া যোগ হয়েছে",
      updatedToast: "দোয়া আপডেট হয়েছে",
      savedDesc: "সংরক্ষণ করা হয়েছে।",
      addedDesc: "আপনার লাইব্রেরিতে যুক্ত হয়েছে।",
      saveFailed: "সংরক্ষণ ব্যর্থ হয়েছে",
    },
    reader: {
      backToDuas: "আমার দোয়ায় ফিরুন",
      favorite: "প্রিয় করুন",
      favorited: "প্রিয়",
      bookmark: "বুকমার্ক",
      bookmarked: "বুকমার্ক করা",
      listen: "শুনুন",
      stop: "থামুন",
      copy: "কপি করুন",
      copyArabic: "আরবি কপি করুন",
      copyPronunciation: "বাংলা উচ্চারণ কপি করুন",
      copyMeaning: "বাংলা অর্থ কপি করুন",
      copyComplete: "সম্পূর্ণ দোয়া কপি করুন",
      textDisplay: "ফন্ট ও প্রদর্শন",
      arabicSize: "আরবি সাইজ",
      banglaSize: "বাংলা সাইজ",
      englishSize: "ইংরেজি সাইজ",
      arabicLabel: "আরবি",
      banglaPronLabel: "বাংলা উচ্চারণ",
      banglaMeaningLabel: "বাংলা অর্থ",
      englishLabel: "ইংরেজি অনুবাদ",
      originalArabic: "মূল আরবি",
      banglaPronHeader: "বাংলা উচ্চারণ",
      banglaMeaningHeader: "বাংলা অর্থ",
      englishHeader: "ইংরেজি অনুবাদ",
      sourceHeader: "সূত্র ও রেফারেন্স",
      noRef: "ব্যক্তিগত সংগ্রহ (কোনো রেফারেন্স উল্লেখ নেই)",
      notesHeader: "ব্যক্তিগত নোট",
      editNotes: "নোট সম্পাদনা",
      addNotes: "নোট যোগ করুন",
      saveNotes: "নোট সংরক্ষণ",
      cancel: "বাতিল",
      noNotes:
        "এখনো কোনো ব্যক্তিগত নোট নেই। আপনার ভাবনা লিখতে 'নোট যোগ করুন' চাপুন।",
    },
    categoriesPage: {
      title: "বিভাগসমূহ",
      subtitle: "সময়, ইবাদত ও উদ্দেশ্য অনুযায়ী আপনার দোয়াগুলো সাজান।",
      addCustom: "নতুন বিভাগ যোগ করুন",
      emptyTitle: "কোনো বিভাগ পাওয়া যায়নি",
      emptyDesc: "দোয়া সাজাতে আপনার প্রথম বিভাগ তৈরি করুন।",
      createCategory: "বিভাগ তৈরি করুন",
      defaultBadge: "ডিফল্ট",
      openCategory: "বিভাগ খুলুন",
      duaSingular: "টি দোয়া",
      duaPlural: "টি দোয়া",
    },
    favoritesPage: {
      title: "প্রিয় দোয়া",
      subtitle: "প্রতিদিনের পাঠের জন্য আপনার সবচেয়ে প্রিয় দোয়াগুলো।",
      searchPlaceholder: "প্রিয় দোয়া খুঁজুন...",
      recentlyUpdated: "সাম্প্রতিক আপডেট",
      alphabetical: "বর্ণানুক্রমিক (A-Z)",
      emptyTitle: "এখনো কোনো প্রিয় দোয়া নেই",
      emptyDesc:
        "সহজে খুঁজে পেতে আপনার দোয়া তালিকার যেকোনো দোয়ায় হার্ট আইকনে ট্যাপ করুন।",
      browseMyDuas: "আমার দোয়া দেখুন",
      noMatchTitle: "কোনো মিল পাওয়া যায়নি",
      noMatchDesc: "আপনার অনুসন্ধানের সাথে কোনো প্রিয় দোয়া মেলেনি।",
      clearSearch: "অনুসন্ধান মুছুন",
    },
    recentlyReadPage: {
      title: "সম্প্রতি পঠিত",
      subtitle: "আপনি সম্প্রতি যে দোয়াগুলো পড়েছেন সেখানে ফিরে যান।",
      clearHistory: "ইতিহাস মুছুন",
      emptyTitle: "পড়ার কোনো ইতিহাস নেই",
      emptyDesc:
        "আপনি যখন কোনো দোয়া পড়ার জন্য খুলবেন, নূর তা এখানে সংরক্ষণ করবে।",
      exploreDuas: "দোয়া লাইব্রেরি দেখুন",
      continueReading: "পড়া চালিয়ে যান",
      openDua: "দোয়া খুলুন",
      lastRead: "সর্বশেষ পাঠ",
      readPrefix: "পঠিত",
    },
    tasbih: {
      title: "ডিজিটাল তাসবিহ",
      subtitle: "সংরক্ষিত সেশন ও দৈনিক পরিসংখ্যানসহ শান্ত জিকির কাউন্টার।",
      vibration: "ভাইব্রেশন",
      customDhikr: "নতুন জিকির",
      todaysDhikr: "আজকের জিকির",
      last7Days: "গত ৭ দিন",
      completedRounds: "সম্পন্ন রাউন্ড",
      target: "লক্ষ্য",
      of: "এর মধ্যে",
      tapToCount: "গুনতে ট্যাপ করুন",
      targetReached:
        "লক্ষ্য পূর্ণ হয়েছে! নতুন রাউন্ড শুরু করুন বা অন্য জিকির বেছে নিন।",
      undo: "এক ধাপ পেছনে",
      reset: "রিসেট",
      saveFinish: "সংরক্ষণ ও শেষ করুন",
      presetsTitle: "জিকির তালিকা",
      presetsSub: "তাসবিহ পরিবর্তন করতে যেকোনো জিকিরে ট্যাপ করুন।",
      recentSessions: "সাম্প্রতিক সেশন",
      noSessions: "আপনার সম্পন্ন এবং চলমান তাসবিহ সেশন এখানে দেখা যাবে।",
      completed: "সম্পন্ন",
      inProgress: "চলমান",
    },
    prayer: {
      title: "দৈনিক নামাজের সময়",
      today: "আজ",
      qiblaTab: "কিবলা কম্পাস",
      qiblaFromNorth: "উত্তর দিক থেকে ঘড়ির কাঁটার দিকে কাবার কোণ",
      distanceToKaaba: "কাবা শরিফের দূরত্ব",
      qiblaInstructions:
        "ফোনের ওপরের অংশ N (উত্তর) বরাবর ধরুন অথবা মোবাইলে লাইভ কম্পাস চালু করে কাবার কাঁটা সবুজ না হওয়া পর্যন্ত ঘুরুন।",
      enableLiveCompass: "লাইভ কম্পাস চালু করুন",
      stopLiveCompass: "কম্পাস বন্ধ করুন",
      qiblaAligned: "কিবলামুখী সঠিক",
      deviceHeading: "বর্তমান দিক",
      compassUnsupported:
        "এই ব্রাউজারে লাইভ কম্পাস সেন্সর নেই। উত্তর দিক থেকে ডিগ্রি দেখে দিক নির্ণয় করুন।",
      compassPermissionDenied: "কম্পাস সেন্সরের অনুমতি দেওয়া হয়নি।",
      monthlyCalendar: "মাসিক সময়সূচি",
      locationCalculation: "অবস্থান ও হিসাব",
      nextUpcoming: "পরবর্তী নামাজ",
      nextTomorrow: "পরবর্তী নামাজ (আগামীকাল)",
      timeRemaining: "বাকি সময়",
      method: "পদ্ধতি",
      passed: "সমাপ্ত",
      next: "পরবর্তী",
      upcoming: "আসন্ন",
      endFajrWindow: "ফজরের ওয়াক্ত শেষ",
      obligatoryPrayer: "দৈনিক ফরজ নামাজ",
      monthlyTimetable: "মাসিক নামাজের সময়সূচি",
      dateCol: "তারিখ",
      hijriCol: "হিজরি",
      locationHeader: "অবস্থান",
      useMyLocation: "আমার অবস্থান নিন",
      detecting: "খুঁজছে...",
      country: "দেশ",
      city: "শহর",
      latitude: "অক্ষাংশ",
      longitude: "দ্রাঘিমাংশ",
      timezone: "টাইমজোন",
      calcFormatHeader: "হিসাবের পদ্ধতি ও ফরম্যাট",
      calcMethod: "হিসাবের পদ্ধতি",
      asrMadhhab: "আসরের মাযহাব",
      highLat: "উচ্চ অক্ষাংশ",
      clockFormat: "ঘড়ির ফরম্যাট",
      manualAdj: "ম্যানুয়াল মিনিট সমন্বয় (-৬০ থেকে +৬০)",
      prayerReminders: "নামাজের রিমাইন্ডার",
      prayerRemindersSub:
        "নূর ব্রাউজার ট্যাবে খোলা থাকলে ব্রাউজার নোটিফিকেশন দেখাবে।",
      leadTime: "কত মিনিট আগে",
      saveAllPrefs: "নামাজের সেটিংস সংরক্ষণ করুন",
      saving: "সংরক্ষণ হচ্ছে...",
    },
    settings: {
      title: "সেটিংস",
      subtitle:
        "আপনার পড়ার অভিজ্ঞতা, রিমাইন্ডার, অ্যাকাউন্ট এবং ব্যাকআপ পরিচালনা করুন।",
      appearanceProfile: "চেহারা ও প্রোফাইল",
      displayName: "প্রদর্শিত নাম",
      theme: "থিম",
      interfaceLanguage: "অ্যাপের ভাষা",
      lightMode: "লাইট মোড",
      darkMode: "ডার্ক মোড",
      systemDefault: "সিস্টেম ডিফল্ট",
      readingPrefs: "পড়ার পছন্দসমূহ",
      arabicFont: "আরবি ফন্ট",
      arabicSize: "আরবি সাইজ (px)",
      banglaSize: "বাংলা সাইজ (px)",
      englishSize: "ইংরেজি সাইজ (px)",
      showArabic: "আরবি টেক্সট দেখান",
      showBanglaPron: "বাংলা উচ্চারণ দেখান",
      showBanglaMeaning: "বাংলা অর্থ দেখান",
      showEnglish: "ইংরেজি অনুবাদ দেখান",
      dailyReminder: "দৈনিক দোয়া রিমাইন্ডার",
      dailyReminderSub:
        "নূর খোলা থাকলে নির্ধারিত সময়ে ব্রাউজার নোটিফিকেশন আসবে।",
      reminderTime: "রিমাইন্ডারের সময়",
      timezone: "টাইমজোন",
      detectTimezone: "ব্রাউজার টাইমজোন নিন",
      reminderMessage: "রিমাইন্ডার বার্তা",
      savePrefs: "পছন্দ সংরক্ষণ করুন",
      saving: "সংরক্ষণ হচ্ছে...",
      dataManagement: "ডেটা ব্যবস্থাপনা ও ব্যাকআপ",
      dataManagementSub:
        "আপনার সম্পূর্ণ দোয়া সংগ্রহ JSON হিসেবে ডাউনলোড বা ইমপোর্ট করুন।",
      exportJson: "দোয়া এক্সপোর্ট (JSON)",
      importJson: "ব্যাকআপ JSON ইমপোর্ট",
      account: "অ্যাকাউন্ট",
      signedInAs: "সাইন ইন করা আছে",
      newPw: "নতুন পাসওয়ার্ড",
      confirmPw: "পাসওয়ার্ড নিশ্চিত করুন",
      changePw: "পাসওয়ার্ড পরিবর্তন",
      logout: "লগআউট",
      deleteAccount: "অ্যাকাউন্ট মুছুন",
      pushActiveBadge: "ওয়েব পুশ সক্রিয়",
      pushOpenTabBadge: "ওপেন-ট্যাব মোড (ব্যাকগ্রাউন্ড পুশের জন্য VAPID কী যোগ করুন)",
      sendTestPush: "টেস্ট পুশ পাঠান",
    },
    adhkar: {
      title: "আজকের আযকার",
      subtitle:
        "সকাল, সন্ধ্যা ও নামাজের পরের দৈনিক আযকার চেকলিস্ট ও স্ট্রিক ট্র্যাকার।",
      morning: "সকালের আযকার",
      evening: "সন্ধ্যার আযকার",
      afterSalah: "নামাজের পর",
      currentStreak: "বর্তমান স্ট্রিক",
      bestStreak: "সর্বোচ্চ স্ট্রিক",
      days: "দিন",
      itemsLabel: "টি আযকার",
      doneBadge: "সম্পন্ন",
      leftLabel: "বাকি",
      markDone: "সম্পন্ন করুন",
      tapCardHint: "প্রতিটি জিকির পড়ার সাথে সাথে +১ ট্যাপ করুন।",
      routineCompleteTitle: "আলহামদুলিল্লাহ! আজকের এই রুটিন সম্পন্ন হয়েছে।",
      totalRecitations: "বার পাঠ সম্পন্ন",
      resetRoutine: "রুটিন রিসেট",
      routineReset: "আজকের রুটিনের হিসাব মুছে ফেলা হয়েছে।",
      resetDialogTitle: "আজকের রুটিন রিসেট করবেন?",
      resetDialogDesc:
        "নির্বাচিত রুটিনের আজকের গণনা মুছে নতুন করে শুরু হবে।",
    },
    share: {
      btn: "শেয়ার",
      modalTitle: "দোয়া কার্ড শেয়ার করুন",
      modalDesc:
        "সুন্দর PNG কার্ড তৈরি করে ডাউনলোড করুন অথবা হোয়াটসঅ্যাপে পাঠান।",
      copyImage: "ছবি কপি করুন",
      shareBtn: "শেয়ার করুন",
      downloadPng: "PNG ডাউনলোড",
      downloadedTitle: "দোয়া কার্ড ডাউনলোড হয়েছে",
      exportFailed: "কার্ড তৈরি করা যায়নি",
      copiedImgTitle: "দোয়া কার্ড ক্লিপবোর্ডে কপি হয়েছে",
      copyImgUnsupported:
        "এই ব্রাউজারে ছবি কপি সমর্থিত নয়—অনুগ্রহ করে PNG ডাউনলোড ব্যবহার করুন।",
    },
    pwa: {
      installApp: "নূর অ্যাপ ইনস্টল করুন",
      installShort: "অ্যাপ ইনস্টল",
      installedBadge: "অ্যাপ ইনস্টলড",
      iosHint:
        "আইফোন/আইপ্যাডে Share বাটনে ট্যাপ করে \"Add to Home Screen\" নির্বাচন করুন।",
      offlineBanner:
        "আপনি অফলাইনে আছেন — সংরক্ষিত দোয়া, আজকের আযকার এবং তাসবিহ চালু থাকবে এবং অনলাইন হলে স্বয়ংক্রিয়ভাবে সিঙ্ক হবে।",
      offlinePending: "টি অফলাইন পরিবর্তন অনলাইন হলে সিঙ্ক হবে।",
      syncOfflineBtn: "অফলাইন লাইব্রেরি সিঙ্ক করুন",
      syncingOffline: "সিঙ্ক হচ্ছে...",
      offlineTitle: "অফলাইন সংরক্ষণ",
      offlineDesc:
        "ইন্টারনেট ছাড়াই আপনার সিঙ্ক করা দোয়া পড়ুন, আজকের আযকার ও তাসবিহ ব্যবহার করুন।",
      cachedDuasCount: "সংরক্ষিত দোয়া",
      lastSynced: "সর্বশেষ সিঙ্ক",
      notSyncedYet: "এই ব্রাউজারে এখনো সিঙ্ক হয়নি",
      syncSuccess: "অফলাইন লাইব্রেরি সিঙ্ক হয়েছে",
      syncFailed: "অফলাইন লাইব্রেরি সিঙ্ক করা যায়নি",
      openOfflineReader: "অফলাইন রিডার খুলুন",
    },
    packs: {
      button: "দোয়া প্যাক",
      modalTitle: "নির্বাচিত দোয়া স্টার্টার প্যাক",
      modalDesc:
        "কুরআনের রাব্বানা দোয়া, নববী সুন্নাহ ও রমজানের নির্ভরযোগ্য দোয়াগুলো আরবি হরকত, বাংলা উচ্চারণ, অর্থ ও তিলাওয়াতসহ এক ক্লিকে যোগ করুন।",
      importBtn: "প্যাক যোগ করুন",
      reimportBtn: "বাকি দোয়া যোগ",
      importing: "যোগ হচ্ছে...",
      removeBtn: "প্যাক সরান",
      removing: "সরানো হচ্ছে...",
      importedBadge: "যোগ করা হয়েছে",
      duasUnit: "টি দোয়া",
      previewLabel: "অন্তর্ভুক্ত দোয়া:",
      importSuccess: "দোয়া প্যাক আপনার লাইব্রেরিতে যোগ হয়েছে",
      removeSuccess: "প্যাকের দোয়াগুলো সরানো হয়েছে",
    },
    audio: {
      listen: "শুনুন",
      pause: "বিরতি",
      resume: "চালিয়ে যান",
      stop: "থামুন",
      loading: "অডিও লোড হচ্ছে...",
      reciterLabel: "ক্বারী",
      humanBadge: "মানুষের কণ্ঠে তিলাওয়াত",
      customBadge: "কাস্টম অডিও",
      ttsBadge: "ডিভাইস ভয়েস (বিকল্প)",
      saveOffline: "অফলাইনে রাখুন",
      savedOffline: "অফলাইনে সংরক্ষিত",
      savingOffline: "সংরক্ষণ হচ্ছে...",
      setCustomUrl: "অডিও লিংক",
      customUrlPlaceholder: "https://example.com/dua-recitation.mp3",
      saveCustomUrl: "সেভ করুন",
      clearCustomUrl: "মুছুন",
      unavailable: "এই ব্রাউজারে অডিও তিলাওয়াত সমর্থিত নয়।",
    },
  },
} as const;
