-- Noor Sample Dua Seed Helper
-- Note: Do NOT automatically insert sample duas for all users silently without consent.
-- Users can load or remove these authentic, verified sample duas from the My Duas page,
-- or you can run this function manually in the Supabase SQL Editor for a specific user UUID.

CREATE OR REPLACE FUNCTION public.seed_sample_duas_for_user(target_user_id UUID)
RETURNS VOID
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  cat_sleep UUID;
  cat_morning UUID;
  cat_study UUID;
  cat_forgiveness UUID;
BEGIN
  SELECT id INTO cat_sleep FROM public.categories WHERE user_id = target_user_id AND name = 'Sleep' LIMIT 1;
  SELECT id INTO cat_morning FROM public.categories WHERE user_id = target_user_id AND name = 'Morning & Evening' LIMIT 1;
  SELECT id INTO cat_study FROM public.categories WHERE user_id = target_user_id AND name = 'Study & Knowledge' LIMIT 1;
  SELECT id INTO cat_forgiveness FROM public.categories WHERE user_id = target_user_id AND name = 'Forgiveness' LIMIT 1;

  INSERT INTO public.duas (
    user_id, category_id, title, arabic_text, bangla_pronunciation, bangla_meaning,
    english_translation, source_type, source_reference, personal_notes, tags, is_favorite, is_sample
  ) VALUES
  (
    target_user_id,
    cat_sleep,
    'Dua Before Sleeping',
    'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    'বিসমিকা আল্লাহুম্মা আমূতু ওয়া আহ্ইয়া',
    'হে আল্লাহ! আপনারই নামে আমি মৃত্যুবরণ করি (ঘুমাই) এবং আপনারই নামে জীবিত হই (জাগ্রত হই)।',
    'In Your name, O Allah, I die and I live.',
    'Hadith',
    'Sahih al-Bukhari 6324',
    'Recite calmly before going to sleep.',
    ARRAY['sleep', 'night', 'sunnah'],
    TRUE,
    TRUE
  ),
  (
    target_user_id,
    cat_morning,
    'Dua After Waking Up',
    'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    'আলহামদুলিল্লাহিল্লাযী আহ্ইয়ানা বা''দা মা আমাতানা ওয়া ইলাইহিন নুশূর',
    'সকল প্রশংসা সেই আল্লাহর জন্য, যিনি আমাদেরকে মৃত্যুর (ঘুমের) পর পুনরায় জীবন দান করেছেন এবং তাঁরই দিকে আমাদের প্রত্যাবর্তন।',
    'All praise is for Allah who gave us life after having taken it from us, and unto Him is the resurrection.',
    'Hadith',
    'Sahih al-Bukhari 6312',
    'Start the day with gratitude upon waking.',
    ARRAY['morning', 'gratitude', 'waking'],
    FALSE,
    TRUE
  ),
  (
    target_user_id,
    cat_study,
    'Dua for Knowledge (Rabbi Zidni Ilma)',
    'رَبِّ زِدْنِي عِلْمًا',
    'রাব্বি যিদনী ইলমা',
    'হে আমার প্রতিপালক! আমার জ্ঞান বৃদ্ধি করে দিন।',
    'My Lord, increase me in knowledge.',
    'Quran',
    'Surah Taha (20:114)',
    'Recite before studying or starting meaningful work.',
    ARRAY['knowledge', 'study', 'quran'],
    TRUE,
    TRUE
  ),
  (
    target_user_id,
    cat_forgiveness,
    'Sayyidul Istighfar (Master Supplication for Forgiveness)',
    'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    'আল্লাহুম্মা আনতা রাব্বী লা ইলাহা ইল্লা আনতা, খালাকতানী ওয়া আনা আবদুকা, ওয়া আনা আলা আহদিকা ওয়া ওয়া''দিকা মাসতাতা''তু, আউযু বিকা মিন শাররি মা সানা''তু, আবূউ লাকা বিনি''মাতিকা আলাইয়া ওয়া আবূউ লাকা বিযাম্বী, ফাগফিরলী, ফাইন্নাহু লা ইয়াগফিরুয যুনূবা ইল্লা আনতা।',
    'হে আল্লাহ! আপনি আমার প্রতিপালক, আপনি ছাড়া কোনো সত্য উপাস্য নেই। আপনি আমাকে সৃষ্টি করেছেন এবং আমি আপনার বান্দা। আমি আমার সাধ্যানুযায়ী আপনার অঙ্গীকার ও প্রতিশ্রুতির ওপর অটল রয়েছি। আমি যা করেছি তার অনিষ্ট থেকে আপনার কাছে আশ্রয় প্রার্থনা করছি। আমার প্রতি আপনার অনুগ্রহ স্বীকার করছি এবং আমার গুনাহও স্বীকার করছি। অতএব আপনি আমাকে ক্ষমা করুন; নিশ্চয়ই আপনি ছাড়া গুনাহ ক্ষমা করার আর কেউ নেই।',
    'O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your servant, and I abide to Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favor upon me and I acknowledge my sin, so forgive me, for verily none can forgive sins except You.',
    'Hadith',
    'Sahih al-Bukhari 6306',
    'Recite with presence of heart in the morning and evening.',
    ARRAY['istighfar', 'forgiveness', 'morning', 'evening'],
    TRUE,
    TRUE
  );
END;
$$ LANGUAGE plpgsql;
