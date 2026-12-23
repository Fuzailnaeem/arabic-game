// World 5: Arabic Grammar Basics (levels 41-50)

const w = (ar, tr, en, ur, note) => ({ ar, tr, en, ur, ...(note && { note }) });
// lines: [word, ok?] — A aur B baari baari
const conv = (...lines) => lines.map(([x, ok], i) => ({ who: i % 2 ? "B" : "A", ...x, ...(ok && { ok }) }));

const L41 = {
  intro: "'Al' (ال) Arabic ka 'the' hai. Jis lafz par 'Al' na ho us mein aam tor par tanween (un) aati hai: 'kitabun' (ek kitab) → 'al-kitabu' (woh kitab).",
  tip: "'Al' lagne par tanween hat jati hai.",
  items: [
    w("كِتَابٌ", "Kitabun", "A book", "ایک کتاب"),
    w("الْكِتَابُ", "Al-kitabu", "The book", "وہ کتاب"),
    w("قَلَمٌ", "Qalamun", "A pen", "ایک قلم"),
    w("الْقَلَمُ", "Al-qalamu", "The pen", "وہ قلم"),
  ],
  examples: [w("الْكِتَابُ جَدِيدٌ", "Al-kitabu jadidun", "The book is new", "کتاب نئی ہے")],
};
L41.dialogue = conv([w("أَيْنَ الْكِتَابُ؟", "Aynal-kitab?", "Where is the book?", "کتاب کہاں ہے؟")], [w("الْكِتَابُ هُنَا", "Al-kitabu huna", "The book is here", "کتاب یہاں ہے")]);

const L42 = {
  intro: "Huroof-e-Shamsi aur Qamari: kuch huroof se pehle 'Al' ka 'L' parha nahi jata, jaise 'ash-shams'.",
  tip: "Qamari: laam parha jata hai (al-qamar). Shamsi: agla harf double hota hai (ash-shams).",
  items: [
    w("الشَّمْسُ", "Ash-shamsu", "The sun", "سورج", "Shamsi harf: ش"),
    w("الْقَمَرُ", "Al-qamaru", "The moon", "چاند", "Qamari harf: ق"),
    w("النُّورُ", "An-nuru", "The light", "روشنی", "Shamsi harf: ن"),
    w("الْبَابُ", "Al-babu", "The door", "دروازہ", "Qamari harf: ب"),
  ],
  examples: [w("الشَّمْسُ وَالْقَمَرُ", "Ash-shamsu wal-qamaru", "The sun and the moon", "سورج اور چاند")],
};
L42.dialogue = conv([w("مَا هَذَا؟", "Ma hadha?", "What is this?", "یہ کیا ہے؟")], [w("هَذَا هُوَ الْبَابُ", "Hadha huwal-bab", "This is the door", "یہ دروازہ ہے")]);

const L43 = {
  intro: "Ishara karne wale alfaaz: 'hadha' (ye), 'dhalika' (woh). Muannas ke liye 'hadhihi' aur 'tilka'.",
  items: [
    w("هَذَا", "Hadha", "This (masculine)", "یہ (مذکر)"),
    w("هَذِهِ", "Hadhihi", "This (feminine)", "یہ (مؤنث)"),
    w("ذَلِكَ", "Dhalika", "That (masculine)", "وہ (مذکر)"),
    w("تِلْكَ", "Tilka", "That (feminine)", "وہ (مؤنث)"),
  ],
  examples: [w("هَذَا قَلَمٌ وَتِلْكَ سَيَّارَةٌ", "Hadha qalamun wa tilka sayyaratun", "This is a pen and that is a car", "یہ قلم ہے اور وہ گاڑی ہے")],
};
L43.dialogue = conv([w("مَا هَذِهِ؟", "Ma hadhihi?", "What is this?", "یہ کیا ہے؟")], [w("هَذِهِ سَيَّارَةٌ", "Hadhihi sayyaratun", "This is a car", "یہ گاڑی ہے")]);

const L44 = {
  intro: "Aam tor par muannas alfaaz ke aakhir mein 'ta marbuta' (ة) hota hai.",
  tip: "Muzakkar mein 'ة' laga kar aksar muannas banta hai.",
  items: [
    w("مُعَلِّمٌ", "Mu'allimun", "Teacher (male)", "استاد"),
    w("مُعَلِّمَةٌ", "Mu'allimatun", "Teacher (female)", "استانی"),
    w("طَبِيبٌ", "Tabibun", "Doctor (male)", "ڈاکٹر (مرد)"),
    w("طَبِيبَةٌ", "Tabibatun", "Doctor (female)", "ڈاکٹر (خاتون)"),
  ],
  examples: [w("هِيَ طَبِيبَةٌ", "Hiya tabibatun", "She is a doctor", "وہ ڈاکٹر ہے")],
};
L44.dialogue = conv([w("هَلْ هِيَ مُعَلِّمَةٌ؟", "Hal hiya mu'allimah?", "Is she a teacher?", "کیا وہ استانی ہے؟")], [w("لَا، هِيَ طَبِيبَةٌ", "La, hiya tabibah", "No, she is a doctor", "نہیں، وہ ڈاکٹر ہے")]);

const L45 = {
  intro: "Zameerein (pronouns): ana, anta, anti, huwa, hiya, nahnu.",
  items: [
    w("أَنَا", "Ana", "I", "میں"),
    w("أَنْتَ", "Anta", "You (male)", "تم (مرد)"),
    w("أَنْتِ", "Anti", "You (female)", "تم (عورت)"),
    w("هُوَ", "Huwa", "He", "وہ (مرد)"),
    w("هِيَ", "Hiya", "She", "وہ (عورت)"),
    w("نَحْنُ", "Nahnu", "We", "ہم"),
  ],
  examples: [w("نَحْنُ طُلَّابٌ", "Nahnu tullabun", "We are students", "ہم طلبہ ہیں")],
};
L45.dialogue = conv([w("مَنْ هُوَ؟", "Man huwa?", "Who is he?", "وہ کون ہے؟")], [w("هُوَ أَخِي", "Huwa akhi", "He is my brother", "وہ میرا بھائی ہے")]);

const L46 = {
  intro: "Milkiyat batane ke liye lafz ke aakhir mein zameer jorte hain: kitabi (meri kitab), kitabuka (tumhari kitab).",
  tip: "ـي = mera, ـكَ = tumhara, ـهُ = us (mard) ka, ـهَا = us (aurat) ka.",
  items: [
    w("كِتَابِي", "Kitabi", "My book", "میری کتاب"),
    w("كِتَابُكَ", "Kitabuka", "Your book", "تمہاری کتاب"),
    w("كِتَابُهُ", "Kitabuhu", "His book", "اس (مرد) کی کتاب"),
    w("كِتَابُهَا", "Kitabuha", "Her book", "اس (عورت) کی کتاب"),
  ],
  examples: [w("بَيْتِي كَبِيرٌ", "Bayti kabirun", "My house is big", "میرا گھر بڑا ہے")],
};
L46.dialogue = conv([w("هَلْ هَذَا كِتَابُكَ؟", "Hal hadha kitabuka?", "Is this your book?", "کیا یہ تمہاری کتاب ہے؟")], [w("نَعَمْ، هَذَا كِتَابِي", "Na'am, hadha kitabi", "Yes, this is my book", "جی، یہ میری کتاب ہے")]);

const L47 = {
  intro: "Jagah batane wale huroof: 'fi' (mein), 'ala' (par), 'tahta' (neeche), 'amama' (saamne).",
  tip: "In ke baad aane wale lafz par aam tor par zer (kasra) aata hai.",
  items: [
    w("فِي", "Fi", "In", "میں"),
    w("عَلَى", "'Ala", "On", "پر"),
    w("تَحْتَ", "Tahta", "Under", "نیچے"),
    w("أَمَامَ", "Amama", "In front of", "سامنے"),
  ],
  examples: [w("الْقَلَمُ عَلَى الْمَكْتَبِ", "Al-qalamu 'alal-maktabi", "The pen is on the desk", "قلم میز پر ہے")],
};
L47.dialogue = conv([w("أَيْنَ الْقَلَمُ؟", "Aynal-qalam?", "Where is the pen?", "قلم کہاں ہے؟")], [w("الْقَلَمُ تَحْتَ الْكُرْسِيِّ", "Al-qalamu tahtal-kursiyyi", "The pen is under the chair", "قلم کرسی کے نیچے ہے")]);

const L48 = {
  intro: "Sawal ke alfaaz: ma (kya), man (kaun), ayna (kahan), mata (kab), limadha (kyun).",
  items: [
    w("مَا", "Ma", "What", "کیا"),
    w("مَنْ", "Man", "Who", "کون"),
    w("أَيْنَ", "Ayna", "Where", "کہاں"),
    w("مَتَى", "Mata", "When", "کب"),
    w("لِمَاذَا", "Limadha", "Why", "کیوں"),
  ],
  examples: [w("لِمَاذَا أَنْتَ هُنَا؟", "Limadha anta huna?", "Why are you here?", "آپ یہاں کیوں ہیں؟")],
};
L48.dialogue = conv([w("مَتَى الدَّرْسُ؟", "Matad-dars?", "When is the lesson?", "سبق کب ہے؟")], [w("الدَّرْسُ غَدًا", "Ad-darsu ghadan", "The lesson is tomorrow", "سبق کل ہے")]);

const L49 = {
  intro: "Fe'l (verb) zameer ke saath badalta hai: aktubu (main likhta hoon), taktubu (tum likhte ho), yaktubu (woh likhta hai).",
  tip: "أ = main, تـ = tum, يـ = woh (mard), نـ = hum.",
  items: [
    w("أَكْتُبُ", "Aktubu", "I write", "میں لکھتا ہوں"),
    w("تَكْتُبُ", "Taktubu", "You write", "تم لکھتے ہو"),
    w("يَكْتُبُ", "Yaktubu", "He writes", "وہ لکھتا ہے"),
    w("نَكْتُبُ", "Naktubu", "We write", "ہم لکھتے ہیں"),
  ],
  examples: [w("أَنَا أَقْرَأُ وَهُوَ يَكْتُبُ", "Ana aqra'u wa huwa yaktubu", "I read and he writes", "میں پڑھتا ہوں اور وہ لکھتا ہے")],
};
L49.dialogue = conv([w("مَاذَا تَكْتُبُ؟", "Madha taktubu?", "What are you writing?", "تم کیا لکھ رہے ہو؟")], [w("أَكْتُبُ رِسَالَةً", "Aktubu risalatan", "I am writing a letter", "میں خط لکھ رہا ہوں")]);

const L50 = {
  intro: "World 5 ka imtihan: 'Al', zameerein, jagah aur fe'l sab ek saath.",
  items: [L41.items[1], L42.items[0], L43.items[0], L44.items[1], L45.items[5], L46.items[0], L47.items[1], L49.items[0]],
  dialogue: conv(
    [L46.dialogue[0]], [L46.dialogue[1]],
    [L47.dialogue[0]], [L47.dialogue[1]],
    [L49.dialogue[0]], [L49.dialogue[1]],
  ),
};

export default { 41: L41, 42: L42, 43: L43, 44: L44, 45: L45, 46: L46, 47: L47, 48: L48, 49: L49, 50: L50 };