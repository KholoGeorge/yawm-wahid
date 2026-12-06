/* Glosses for Level 2. Loaded after glosses-level-1.js so that the Level 1
   entries and the shared particles are already present. Keys are
   harakat-stripped Arabic; values carry harakat and translation for the
   popover. Level 2 reuses every Level 1 sentence, so only the new words
   and the new past-tense forms live here. */

window.YW_GLOSSES = Object.assign(window.YW_GLOSSES || {}, {

  /* ---- new particles and conjunctions ---- */
  "ثم":       { ar: "ثُمَّ",        tr: "thumma",  en: "then" },
  "قبل":      { ar: "قَبْلَ",       tr: "qabla",   en: "before" },
  "بعد":      { ar: "بَعْدَ",       tr: "ba'da",   en: "after" },
  "لكن":      { ar: "لَكِنَّ",      tr: "lakinna", en: "but" },
  "على":      { ar: "عَلَى",        tr: "'ala",    en: "on / upon" },
  "فوق":      { ar: "فَوْقَ",       tr: "fawqa",   en: "above" },
  "خلف":      { ar: "خَلْفَ",       tr: "khalfa",  en: "behind" },
  "عند":      { ar: "عِنْدَ",       tr: "'inda",   en: "at / by" },
  "بين":      { ar: "بَيْنَ",       tr: "bayna",   en: "between / among" },
  "مع":       { ar: "مَعَ",         tr: "ma'a",    en: "with" },
  "عن":       { ar: "عَنْ",         tr: "'an",     en: "from / away from" },
  "منذ":      { ar: "مُنْذُ",       tr: "mundhu",  en: "since / for" },
  "لم":       { ar: "لَمْ",         tr: "lam",     en: "did not" },
  "له":       { ar: "لَهُ",         tr: "lahu",    en: "to him" },
  "عليكم":    { ar: "عَلَيْكُمْ",    tr: "'alaykum", en: "upon you (all)" },
  "غدا":      { ar: "غَدًا",        tr: "ghadan",  en: "tomorrow" },
  "نعم":      { ar: "نَعَمْ",       tr: "na'am",   en: "yes" },

  /* ---- new adjectives / quantifiers ---- */
  "طويل":     { ar: "طَوِيل",        tr: "tawil",   en: "long" },
  "قليل":     { ar: "قَلِيل",        tr: "qalil",   en: "little / a little" },
  "كثير":     { ar: "كَثِير",        tr: "kathir",  en: "much / many" },
  "صعب":      { ar: "صَعْب",         tr: "sa'b",    en: "hard / difficult" },
  "أخرى":     { ar: "أُخْرَى",        tr: "ukhra",   en: "another (f.)" },
  "غافل":     { ar: "غَافِل",        tr: "ghafil",  en: "heedless" },

  /* ---- new nouns ---- */
  "ظهر":      { ar: "ظُهْر",         tr: "zuhr",    en: "noon (Dhuhr)" },
  "الظهر":    { ar: "الظُّهْر",       tr: "az-zuhr", en: "the noon (Dhuhr)" },
  "صلاة":     { ar: "صَلَاة",        tr: "salah",   en: "prayer" },
  "الصلاة":   { ar: "الصَّلَاة",       tr: "as-salah", en: "the prayer" },
  "وضوء":     { ar: "وُضُوء",        tr: "wudu",    en: "wudu" },
  "الوضوء":   { ar: "الوُضُوء",       tr: "al-wudu", en: "the wudu" },
  "أذان":     { ar: "أَذَان",         tr: "adhan",   en: "call to prayer" },
  "الأذان":   { ar: "الأَذَان",        tr: "al-adhan", en: "the call to prayer" },
  "يد":       { ar: "يَد",            tr: "yad",     en: "hand" },
  "يده":      { ar: "يَدِهِ",         tr: "yadihi",  en: "his hand" },
  "بيت":      { ar: "بَيْت",          tr: "bayt",    en: "house / home" },
  "البيت":    { ar: "البَيْت",         tr: "al-bayt", en: "the house / home" },
  "باب":      { ar: "بَاب",           tr: "bab",     en: "door" },
  "الباب":    { ar: "البَاب",          tr: "al-bab",  en: "the door" },
  "لحظة":     { ar: "لَحْظَة",        tr: "lahza",   en: "moment" },
  "زمن":      { ar: "زَمَن",          tr: "zaman",   en: "time / long period" },
  "عمر":      { ar: "عُمْر",          tr: "'umr",    en: "lifetime" },
  "عمري":     { ar: "عُمْرِي",         tr: "'umri",   en: "my lifetime" },
  "وقته":     { ar: "وَقْتَهُ",        tr: "waqtahu", en: "his time" },
  "اليوم":    { ar: "اليَوْم",         tr: "al-yawm", en: "the day" },
  "الرجل":    { ar: "الرَّجُل",         tr: "ar-rajul", en: "the man" },
  "الذنوب":   { ar: "الذُّنُوب",        tr: "adh-dhunub", en: "the sins" },
  "عنك":      { ar: "عَنْكَ",         tr: "'anka",   en: "from you" },
  "نفسي":     { ar: "نَفْسِي",         tr: "nafsi",   en: "my self" },
  "أنا":      { ar: "أَنَا",           tr: "ana",     en: "I" },
  "الله":     { ar: "اللَّه",          tr: "Allah",   en: "Allah" },

  /* ---- new verbs (base form) ---- */
  "سهر":      { ar: "سَهِرَ",         tr: "sahira",  en: "stayed up (at night)" },
  "استيقظ":   { ar: "اِسْتَيْقَظَ",   tr: "istayqaza", en: "woke up" },
  "يعرف":     { ar: "يَعْرِفُ",        tr: "ya'rif",  en: "knows" },
  "نسي":      { ar: "نَسِيَ",         tr: "nasiya",  en: "forgot" },
  "بقي":      { ar: "بَقِيَ",         tr: "baqiya",  en: "stayed / remained" },
  "سكت":      { ar: "سَكَتَ",         tr: "sakata",  en: "fell silent" },
  "تخرج":     { ar: "تَخْرُجُ",        tr: "takhruj", en: "comes out (f.)" },
  "كبر":      { ar: "كَبَّرَ",         tr: "kabbara", en: "said \"Allahu akbar\"" },
  "ابعد":     { ar: "اِبْتَعَدَ",      tr: "ibta'ada", en: "went far away" },
  "ابعدت":    { ar: "اِبْتَعَدْتُ",    tr: "ibta'adtu", en: "I went far away" },
  "طلع":      { ar: "طَلَعَ",         tr: "tala'a",  en: "rose (the sun)" },
  "طلعت":     { ar: "طَلَعَتِ",        tr: "tala'ati", en: "rose (she)" },
  "خرج":      { ar: "خَرَجَ",         tr: "kharaja", en: "went out" },
  "دخل":      { ar: "دَخَلَ",         tr: "dakhala", en: "entered" },
  "مشى":      { ar: "مَشَى",          tr: "masha",   en: "walked" },
  "كاد":      { ar: "كَادَ",          tr: "kada",    en: "almost did (with a verb)" },
  "سقط":      { ar: "سَقَطَ",         tr: "saqata",  en: "fell" },
  "سقطت":     { ar: "سَقَطْتُ",        tr: "saqattu", en: "I fell" },
  "دعا":      { ar: "دَعَا",          tr: "da'a",    en: "called upon" },
  "مر":       { ar: "مَرَّ",           tr: "marra",   en: "passed" },
  "جاء":      { ar: "جَاءَ",          tr: "ja'a",    en: "came" },
  "كذب":      { ar: "كَذَبَ",         tr: "kadhaba", en: "lied" },
  "أتوب":     { ar: "أَتُوبُ",         tr: "atubu",   en: "I repent" },
  "ظلم":      { ar: "ظَلَمَ",         tr: "zalama",  en: "wronged" },
  "ظلمت":     { ar: "ظَلَمْتُ",        tr: "zalamtu", en: "I wronged" },
  "ينم":      { ar: "يَنَمْ",          tr: "yanam",   en: "sleep (subjunctive)" },
  "يصل":      { ar: "يُصَلِّ",          tr: "yusalli", en: "pray (subjunctive)" },
  "يجد":      { ar: "يَجِدْ",          tr: "yajid",   en: "find (subjunctive)" },

  /* ---- Level 1 verbs in the past tense ---- */
  "نام":      { ar: "نَامَ",          tr: "nama",    en: "slept" },
  "سمع":      { ar: "سَمِعَ",         tr: "sami'a",  en: "heard" },
  "وقف":      { ar: "وَقَفَ",         tr: "waqafa",  en: "stood" },
  "ذهب":      { ar: "ذَهَبَ",         tr: "dhahaba", en: "went" },
  "فتح":      { ar: "فَتَحَ",         tr: "fataha",  en: "opened" },
  "تذكر":     { ar: "تَذَكَّرَ",       tr: "tadhakkara", en: "remembered" },
  "رجع":      { ar: "رَجَعَ",         tr: "raja'a",  en: "returned" },
  "بكى":      { ar: "بَكَى",           tr: "baka",    en: "cried" },
  "أخذ":      { ar: "أَخَذَ",          tr: "akhadha", en: "took" },
  "أخذت":     { ar: "أَخَذَتْ",        tr: "akhadhat", en: "took (she)" },
  "قرأ":      { ar: "قَرَأَ",          tr: "qara'a",  en: "read" },
  "قرأها":    { ar: "قَرَأَهَا",       tr: "qara'aha", en: "read it" },
  "قال":      { ar: "قَالَ",           tr: "qala",    en: "said" },
  "صلى":      { ar: "صَلَّى",          tr: "salla",   en: "prayed" },
  "غاب":      { ar: "غَابَ",           tr: "ghaba",   en: "set" },
  "غابت":     { ar: "غَابَتِ",          tr: "ghabati", en: "set (she)" },
  "جلس":      { ar: "جَلَسَ",          tr: "jalasa",  en: "sat" }

});

/* Auto-generate و… (and) and ف… (then) prefixed variants for every base
   word, so that forms like واستيقظ, فقال, وخرج, ودعا resolve from one
   base entry each. Single-letter and conjunction entries are skipped
   (no "وو", "وثم", etc.). */
(function () {
  var base = window.YW_GLOSSES;
  var prefixes = [
    { p: 'و', ar: 'وَ', tr: 'wa-', en: 'and ' },
    { p: 'ف', ar: 'فَ', tr: 'fa-', en: 'then ' }
  ];
  var skip = { 'ثم': 1, 'قد': 1, 'لكن': 1, 'لم': 1 };
  prefixes.forEach(function (P) {
    Object.keys(base).forEach(function (k) {
      if (k.length < 2 || skip[k]) return;
      var prefixed = P.p + k;
      if (base[prefixed]) return;
      var e = base[k];
      base[prefixed] = {
        ar: P.ar + e.ar,
        tr: P.tr + e.tr,
        en: P.en + e.en
      };
    });
  });
})();
