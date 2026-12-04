/* Comprehensive glosses for Level 1.
   Read by the tap-a-word feature in main.js §12.
   Keys are harakat-stripped Arabic (for robust matching).
   Values are { ar, tr, en } — ar is the harakat form to display.
   NEVER loaded into the story; only shown in the popover.
   Adding a new level: create glosses-level-2.js with the same shape and
   load it in level-2/index.html before main.js. The two files merge. */
window.YW_GLOSSES = Object.assign(window.YW_GLOSSES || {}, {

  /* --- proper names / divine --- */
  "أيوب":      { ar: "أَيُّوبُ",       tr: "Ayyub",           en: "Ayyub" },
  "الله":      { ar: "اللَّهُ",         tr: "Allah",           en: "Allah" },

  /* --- particles, pronouns, prepositions --- */
  "في":        { ar: "فِي",             tr: "fi",              en: "in" },
  "من":        { ar: "مِنْ",            tr: "min",             en: "from" },
  "إلى":       { ar: "إِلَى",           tr: "ila",             en: "to" },
  "يا":        { ar: "يَا",             tr: "ya",              en: "O (vocative)" },
  "لا":        { ar: "لَا",             tr: "la",              en: "not / no" },
  "هو":        { ar: "هُوَ",            tr: "huwa",            en: "he" },
  "هي":        { ar: "هِيَ",            tr: "hiya",            en: "she" },
  "أنا":       { ar: "أَنَا",           tr: "ana",             en: "I" },
  "أنت":       { ar: "أَنْتَ",          tr: "anta",            en: "you (m.)" },
  "هذا":       { ar: "هَذَا",           tr: "hadha",           en: "this (m.)" },
  "أين":       { ar: "أَيْنَ",          tr: "ayna",            en: "where" },

  /* --- night --- */
  "الغرفة":    { ar: "الغُرْفَةُ",      tr: "al-ghurfa",       en: "the room" },
  "مظلمة":     { ar: "مُظْلِمَةٌ",      tr: "muzlima",         en: "dark (f.)" },
  "ينام":      { ar: "يَنَامُ",         tr: "yanam",           en: "sleeps" },
  "ينظر":      { ar: "يَنْظُرُ",        tr: "yanzur",          en: "looks" },
  "الهاتف":    { ar: "الهَاتِفُ",       tr: "al-hatif",        en: "the phone" },
  "قلبه":      { ar: "قَلْبُهُ",        tr: "qalbuhu",         en: "his heart" },
  "فارغ":      { ar: "فَارِغٌ",         tr: "farigh",          en: "empty" },
  "يقول":      { ar: "يَقُولُ",         tr: "yaqul",           en: "says" },
  "متعب":      { ar: "مُتْعَبٌ",        tr: "mut'ab",          en: "tired" },

  /* --- fajr --- */
  "الوقت":     { ar: "الوَقْتُ",        tr: "al-waqt",         en: "the time" },
  "فجر":       { ar: "فَجْرٌ",          tr: "fajr",            en: "dawn / Fajr" },
  "المؤذن":    { ar: "المُؤَذِّنُ",      tr: "al-mu'adhdhin",   en: "the caller to prayer" },
  "أكبر":      { ar: "أَكْبَرُ",         tr: "akbar",           en: "greatest" },
  "يسمع":      { ar: "يَسْمَعُ",        tr: "yasma'",          en: "hears" },
  "الصوت":     { ar: "الصَّوْتُ",        tr: "as-sawt",         en: "the voice / sound" },
  "نفسه":      { ar: "نَفْسُهُ",        tr: "nafsuhu",         en: "his self / nafs" },
  "تقول":      { ar: "تَقُولُ",         tr: "taqul",           en: "says (she / it)" },
  "السرير":    { ar: "السَّرِيرُ",       tr: "as-sarir",        en: "the bed" },
  "قريب":      { ar: "قَرِيبٌ",         tr: "qarib",           en: "near" },
  "يكفي":      { ar: "يَكْفِي",         tr: "yakfi",           en: "is enough" },
  "يقوم":      { ar: "يَقُومُ",         tr: "yaqum",           en: "gets up" },

  /* --- wudu --- */
  "الحمام":    { ar: "الحَمَّامُ",       tr: "al-hammam",       en: "the bathroom" },
  "الماء":     { ar: "المَاءُ",         tr: "al-ma'",          en: "the water" },
  "بارد":      { ar: "بَارِدٌ",         tr: "barid",           en: "cold" },
  "يغسل":      { ar: "يَغْسِلُ",        tr: "yaghsil",         en: "washes" },
  "وجهه":      { ar: "وَجْهُهُ",        tr: "wajhuhu",         en: "his face" },
  "يمسح":      { ar: "يَمْسَحُ",        tr: "yamsah",          en: "wipes" },
  "رأسه":      { ar: "رَأْسُهُ",        tr: "ra'suhu",         en: "his head" },
  "ينزل":      { ar: "يَنْزِلُ",        tr: "yanzil",          en: "comes down" },
  "رب":        { ar: "رَبِّ",           tr: "rabbi",           en: "my Lord" },
  "هنا":       { ar: "هُنَا",           tr: "huna",            en: "here" },

  /* --- prayer --- */
  "وحده":      { ar: "وَحْدَهُ",        tr: "wahdahu",         en: "alone (he)" },
  "يصلي":      { ar: "يُصَلِّي",        tr: "yusalli",         en: "prays" },
  "يسجد":      { ar: "يَسْجُدُ",        tr: "yasjud",          en: "prostrates" },
  "الأرض":     { ar: "الأَرْضُ",        tr: "al-ard",          en: "the ground / earth" },
  "يبكي":      { ar: "يَبْكِي",         tr: "yabki",           en: "cries" },
  "أرجع":      { ar: "أَرْجِعُ",        tr: "arji'",           en: "I return" },
  "إليك":      { ar: "إِلَيْكَ",        tr: "ilayka",          en: "to You" },
  "رحيم":      { ar: "رَحِيمٌ",         tr: "rahim",           en: "merciful" },

  /* --- morning --- */
  "الشمس":     { ar: "الشَّمْسُ",        tr: "ash-shams",       en: "the sun" },
  "السماء":    { ar: "السَّمَاءُ",       tr: "as-sama'",        en: "the sky" },
  "يقرأ":      { ar: "يَقْرَأُ",        tr: "yaqra'",          en: "reads" },
  "الأذكار":   { ar: "الأَذْكَارُ",      tr: "al-adhkar",       en: "the remembrances (adhkar)" },
  "يفتح":      { ar: "يَفْتَحُ",        tr: "yaftah",          en: "opens" },
  "يحذف":      { ar: "يَحْذِفُ",        tr: "yahdhif",         en: "deletes" },
  "التطبيقات": { ar: "التَّطْبِيقَاتُ",  tr: "at-tatbiqat",     en: "the apps" },
  "الأرقام":   { ar: "الأَرْقَامُ",      tr: "al-arqam",        en: "the numbers" },
  "ينظف":      { ar: "يُنَظِّفُ",       tr: "yunazzif",        en: "cleans" },
  "نظيفة":     { ar: "نَظِيفَةٌ",       tr: "nazifa",          en: "clean (f.)" },
  "هادئة":     { ar: "هَادِئَةٌ",        tr: "hadi'a",          en: "quiet (f.)" },
  "خفيف":      { ar: "خَفِيفٌ",         tr: "khafif",          en: "light" },

  /* --- dhuhr --- */
  "يذهب":      { ar: "يَذْهَبُ",        tr: "yadhhab",         en: "goes" },
  "المسجد":    { ar: "المَسْجِدُ",      tr: "al-masjid",       en: "the masjid" },
  "كبير":      { ar: "كَبِيرٌ",         tr: "kabir",           en: "big" },
  "الناس":     { ar: "النَّاسُ",         tr: "an-nas",          en: "the people" },
  "يخجل":      { ar: "يَخْجَلُ",        tr: "yakhjal",         en: "feels ashamed" },
  "يقف":       { ar: "يَقِفُ",          tr: "yaqif",           en: "stands" },
  "الصف":      { ar: "الصَّفُّ",          tr: "as-saff",         en: "the row" },
  "رجل":       { ar: "رَجُلٌ",          tr: "rajul",           en: "a man" },
  "إليه":      { ar: "إِلَيْهِ",        tr: "ilayhi",          en: "at him" },
  "يبتسم":     { ar: "يَبْتَسِمُ",      tr: "yabtasim",        en: "smiles" },
  "منهم":      { ar: "مِنْهُمْ",         tr: "minhum",          en: "from them" },

  /* --- test --- */
  "يرن":       { ar: "يَرِنُّ",          tr: "yarinn",          en: "rings" },
  "صديق":      { ar: "صَدِيقٌ",         tr: "sadiq",           en: "a friend" },
  "قديم":      { ar: "قَدِيمٌ",         tr: "qadim",           en: "old" },
  "يكتب":      { ar: "يَكْتُبُ",        tr: "yaktub",          en: "writes" },
  "أنتظرك":    { ar: "أَنْتَظِرُكَ",     tr: "antaziruka",      en: "I wait for you" },
  "الليلة":    { ar: "اللَّيْلَةَ",       tr: "al-layla",        en: "tonight" },
  "الرسالة":   { ar: "الرِّسَالَةُ",       tr: "ar-risala",       en: "the message" },
  "يدق":       { ar: "يَدُقُّ",          tr: "yaduqq",          en: "pounds / beats" },
  "مرة":       { ar: "مَرَّةً",          tr: "marra",           en: "one time" },
  "واحدة":     { ar: "وَاحِدَةً",        tr: "wahida",          en: "one (f.)" },
  "يتذكر":     { ar: "يَتَذَكَّرُ",      tr: "yatadhakkar",     en: "remembers" },
  "يراني":     { ar: "يَرَانِي",         tr: "yarani",          en: "sees me" },
  "يضع":       { ar: "يَضَعُ",          tr: "yada'",           en: "puts down" },

  /* --- asr --- */
  "العصر":     { ar: "العَصْرُ",         tr: "al-'asr",         en: "Asr (the afternoon prayer)" },
  "ضعيف":      { ar: "ضَعِيفٌ",         tr: "da'if",           en: "weak" },
  "قوي":       { ar: "قَوِيٌّ",           tr: "qawiyy",          en: "strong" },
  "أريد":      { ar: "أُرِيدُ",          tr: "urid",            en: "I want" },
  "الثبات":    { ar: "الثَّبَاتَ",       tr: "ath-thabat",      en: "steadfastness" },

  /* --- maghrib --- */
  "تغيب":      { ar: "تَغِيبُ",          tr: "taghib",          en: "sets / disappears" },
  "حمراء":     { ar: "حَمْرَاءُ",        tr: "hamra'",          en: "red (f.)" },
  "يجلس":      { ar: "يَجْلِسُ",        tr: "yajlis",          en: "sits" },
  "يومي":      { ar: "يَوْمِي",          tr: "yawmi",           en: "my day" },
  "مثل":       { ar: "مِثْلُ",           tr: "mithl",           en: "like" },
  "حياتي":     { ar: "حَيَاتِي",         tr: "hayati",          en: "my life" },
  "يخاف":      { ar: "يَخَافُ",         tr: "yakhaf",          en: "fears" },
  "يرجو":      { ar: "يَرْجُو",          tr: "yarju",           en: "hopes (in)" },

  /* --- isha --- */
  "الليل":     { ar: "اللَّيْلُ",         tr: "al-layl",         en: "the night" },
  "هادئ":      { ar: "هَادِئٌ",          tr: "hadi'",           en: "quiet / calm" },
  "العشاء":    { ar: "العِشَاءُ",        tr: "al-'isha'",       en: "Isha (the night prayer)" },
  "ساكن":      { ar: "سَاكِنٌ",          tr: "sakin",           en: "still" },
  "يجد":       { ar: "يَجِدُ",           tr: "yajid",           en: "finds" },
  "السلام":    { ar: "السَّلَامُ",        tr: "as-salam",        en: "peace" },
  "جديد":      { ar: "جَدِيدٌ",          tr: "jadid",           en: "new" },

  /* --- muhasaba --- */
  "يأخذ":      { ar: "يَأْخُذُ",         tr: "ya'khudh",        en: "takes" },
  "قلما":      { ar: "قَلَمًا",          tr: "qalaman",         en: "a pen" },
  "ذنوبه":     { ar: "ذُنُوبَهُ",        tr: "dhunubahu",       en: "his sins" },
  "خطته":      { ar: "خُطَّتَهُ",         tr: "khuttatahu",      en: "his plan" },
  "تائب":      { ar: "تَائِبٌ",          tr: "ta'ib",           en: "repentant" },
  "غفور":      { ar: "غَفُورٌ",          tr: "ghafur",          en: "forgiving" },
  "نظيف":      { ar: "نَظِيفٌ",          tr: "nazif",           en: "clean" }

});
