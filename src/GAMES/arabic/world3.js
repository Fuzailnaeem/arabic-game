// World 3: Everyday Vocabulary (10 levels)
// Format world1.js jaisa hi hai: intro, tip, items, examples, dialogue
// dialogue mein "ok" = A ke liye woh jawab jo bhi theek hain (quiz mein ghalat option nahi banenge)

const L1 = {
  intro:
    "Khandaan se shuru karte hain. Apne ghar walon ke liye Arabic alfaaz seekho: Ab (walid), Umm (walida), Akh (bhai), Ukht (behen).",
  tip: "'Umm' aur 'Ukht' mu'annas (female) alfaaz hain. Arabic mein har lafz mard ya aurat ka hota hai.",
  items: [
    { ar: "أَب", tr: "Ab", en: "Father", ur: "والد، ابو" },
    { ar: "أُمّ", tr: "Umm", en: "Mother", ur: "والدہ، امی" },
    { ar: "أَخ", tr: "Akh", en: "Brother", ur: "بھائی" },
    { ar: "أُخْت", tr: "Ukht", en: "Sister", ur: "بہن" },
  ],
  examples: [
    { ar: "أَبِي وَأُمِّي", tr: "Abi wa ummi", en: "My father and my mother", ur: "میرے ابو اور میری امی", },
  ],
};

const L2 = {
  intro:
    "Ginti seekhte hain! Pehle paanch ginti: Wahid, Ithnan, Thalatha, Arba'a, Khamsa. Yeh roz-marra mein bohat kaam aati hain.",
  tip: "Arabic mein ginti ke alfaaz aksar 'a' pe khatam hote hain (ة).",
  items: [
    { ar: "وَاحِد", tr: "Wahid", en: "One", ur: "ایک" },
    { ar: "اِثْنَان", tr: "Ithnan", en: "Two", ur: "دو" },
    { ar: "ثَلَاثَة", tr: "Thalatha", en: "Three", ur: "تین" },
    { ar: "أَرْبَعَة", tr: "Arba'a", en: "Four", ur: "چار" },
    { ar: "خَمْسَة", tr: "Khamsa", en: "Five", ur: "پانچ" },
  ],
  examples: [
    { ar: "وَاحِد، اِثْنَان، ثَلَاثَة", tr: "Wahid, ithnan, thalatha", en: "One, two, three", ur: "ایک، دو، تین" },
  ],
};

const L3 = {
  intro:
    "Ab chhe se das tak ginti seekho: Sitta, Sab'a, Thamaniya, Tis'a, Ashara. Yaad rakhne ke liye inhein ek ek karke bolo.",
  items: [
    { ar: "سِتَّة", tr: "Sitta", en: "Six", ur: "چھ" },
    { ar: "سَبْعَة", tr: "Sab'a", en: "Seven", ur: "سات" },
    { ar: "ثَمَانِيَة", tr: "Thamaniya", en: "Eight", ur: "آٹھ" },
    { ar: "تِسْعَة", tr: "Tis'a", en: "Nine", ur: "نو" },
    { ar: "عَشَرَة", tr: "Ashara", en: "Ten", ur: "دس" },
  ],
  examples: [
    { ar: "خَمْسَة وَخَمْسَة عَشَرَة", tr: "Khamsa wa khamsa ashara", en: "Five and five is ten", ur: "پانچ اور پانچ دس" },
  ],
};

const L4 = {
  intro:
    "Rang seekhte hain: Ahmar (laal), Azraq (neela), Akhdar (hara), Asfar (peela), Abyad (safaid), Aswad (kaala). Dekho, sab 'A' se shuru hote hain.",
  tip: "Rang ke alfaaz mard ke liye 'Af'al' wazan par hain. Aurat ke liye shakal badal jati hai.",
  items: [
    { ar: "أَحْمَر", tr: "Ahmar", en: "Red", ur: "سرخ" },
    { ar: "أَزْرَق", tr: "Azraq", en: "Blue", ur: "نیلا" },
    { ar: "أَخْضَر", tr: "Akhdar", en: "Green", ur: "سبز" },
    { ar: "أَصْفَر", tr: "Asfar", en: "Yellow", ur: "پیلا" },
    { ar: "أَبْيَض", tr: "Abyad", en: "White", ur: "سفید" },
    { ar: "أَسْوَد", tr: "Aswad", en: "Black", ur: "کالا" },
  ],
  examples: [
    { ar: "الْعَلَمُ أَخْضَرُ وَأَبْيَضُ", tr: "Al-alamu akhdaru wa abyad", en: "The flag is green and white", ur: "جھنڈا سبز اور سفید ہے" },
  ],
};

const L5 = {
  intro:
    "Khaane peene ki cheezein: Maa (paani), Khubz (roti), Haleeb (doodh), Shay (chai), Qahwa (coffee), Tamr (khajoor). Arab mehmaan-nawazi mein khajoor aur qahwa aam hai.",
  items: [
    { ar: "مَاء", tr: "Maa", en: "Water", ur: "پانی" },
    { ar: "خُبْز", tr: "Khubz", en: "Bread", ur: "روٹی" },
    { ar: "حَلِيب", tr: "Haleeb", en: "Milk", ur: "دودھ" },
    { ar: "شَاي", tr: "Shay", en: "Tea", ur: "چائے" },
    { ar: "قَهْوَة", tr: "Qahwa", en: "Coffee", ur: "قہوہ" },
    { ar: "تَمْر", tr: "Tamr", en: "Dates", ur: "کھجور" },
  ],
  dialogue: [
    { who: "A", ar: "تَفَضَّلْ، شَاي؟", tr: "Tafaddal, shay?", en: "Here you are, tea?", ur: "لیجیے، چائے؟", ok: ["نَعَمْ، مِنْ فَضْلِكَ", "شُكْرًا"] },
    { who: "B", ar: "لَا، شُكْرًا. مَاء، مِنْ فَضْلِكَ", tr: "La, shukran. Maa, min fadlika", en: "No, thank you. Water, please", ur: "نہیں، شکریہ۔ پانی، براہِ مہربانی" },
  ],
};

const L6 = {
  intro:
    "Ghar aur jaghein: Bayt (ghar), Masjid (masjid), Madrasa (school), Souq (bazaar). Inka istemal raaste poochne mein bhi hota hai.",
  tip: "Arabic mein 'Al' lagane se lafz 'the' ban jata hai, jaise 'Al-Masjid' = 'masjid' (khaas).",
  items: [
    { ar: "بَيْت", tr: "Bayt", en: "House", ur: "گھر" },
    { ar: "مَسْجِد", tr: "Masjid", en: "Mosque", ur: "مسجد" },
    { ar: "مَدْرَسَة", tr: "Madrasa", en: "School", ur: "مدرسہ، اسکول" },
    { ar: "سُوق", tr: "Souq", en: "Market", ur: "بازار" },
  ],
  examples: [
    { ar: "الْبَيْتُ كَبِيرٌ", tr: "Al-baytu kabeer", en: "The house is big", ur: "گھر بڑا ہے" },
  ],
};

const L7 = {
  intro:
    "Apna taaruf karwana seekho. 'Ma ismuka?' = aap ka naam kya hai? Jawab: 'Ismi ...' = mera naam ... hai. Aur 'Ana min Pakistan' = main Pakistan se hoon.",
  tip: "Mard se 'ismuka', aurat se 'ismuki'. Yeh wahi 'ka / ki' ka farq hai jo World 1 mein dekha.",
  items: [
    { ar: "مَا اسْمُكَ؟", tr: "Ma ismuka?", en: "What is your name? (to a man)", ur: "آپ کا نام کیا ہے؟ (مرد سے)" },
    { ar: "اِسْمِي أَحْمَد", tr: "Ismi Ahmad", en: "My name is Ahmad", ur: "میرا نام احمد ہے" },
    { ar: "أَنَا مِنْ بَاكِسْتَان", tr: "Ana min Pakistan", en: "I am from Pakistan", ur: "میں پاکستان سے ہوں" },
    { ar: "تَشَرَّفْنَا", tr: "Tasharrafna", en: "Pleased to meet you", ur: "آپ سے مل کر خوشی ہوئی", note: "Pehli mulaqaat par kaha jata hai." },
  ],
  dialogue: [
    { who: "A", ar: "مَا اسْمُكَ؟", tr: "Ma ismuka?", en: "What is your name?", ur: "آپ کا نام کیا ہے؟", ok: ["أَنَا أَحْمَد"] },
    { who: "B", ar: "اِسْمِي أَحْمَد. وَأَنْتَ؟", tr: "Ismi Ahmad. Wa anta?", en: "My name is Ahmad. And you?", ur: "میرا نام احمد ہے۔ اور آپ؟" },
    { who: "A", ar: "تَشَرَّفْنَا", tr: "Tasharrafna", en: "Pleased to meet you", ur: "آپ سے مل کر خوشی ہوئی", ok: ["أَنَا مِنْ بَاكِسْتَان"] },
    { who: "B", ar: "تَشَرَّفْنَا", tr: "Tasharrafna", en: "Pleased to meet you too", ur: "مجھے بھی خوشی ہوئی" },
  ],
};

const L8 = {
  intro:
    "Waqt ke alfaaz: Al-yawm (aaj), Ghadan (kal, aane wala), Ams (kal, guzra hua), Al-aan (abhi). Arabic mein 'kal' ke liye do alag alfaaz hain.",
  tip: "Urdu mein 'kal' guzre aur aane wale dono ke liye aata hai, Arabic mein 'Ams' guzra, 'Ghadan' aane wala.",
  items: [
    { ar: "الْيَوْم", tr: "Al-yawm", en: "Today", ur: "آج" },
    { ar: "غَدًا", tr: "Ghadan", en: "Tomorrow", ur: "آنے والا کل" },
    { ar: "أَمْس", tr: "Ams", en: "Yesterday", ur: "گزرا ہوا کل" },
    { ar: "الْآن", tr: "Al-aan", en: "Now", ur: "ابھی" },
  ],
  examples: [
    { ar: "أَرَاكَ غَدًا", tr: "Araka ghadan", en: "See you tomorrow", ur: "کل ملیں گے" },
  ],
};

const L9 = {
  intro:
    "Sawal poochna seekho: 'Ma hadha?' (yeh kya hai?), 'Ayna?' (kahan?), 'Kam?' (kitna?). 'Hadha' mard/neutral cheez ke liye aur 'Hadhihi' aurat wali cheez ke liye.",
  items: [
    { ar: "مَا هَذَا؟", tr: "Ma hadha?", en: "What is this?", ur: "یہ کیا ہے؟" },
    { ar: "هَذَا كِتَاب", tr: "Hadha kitab", en: "This is a book", ur: "یہ کتاب ہے" },
    { ar: "أَيْنَ؟", tr: "Ayna?", en: "Where?", ur: "کہاں؟" },
    { ar: "كَمْ؟", tr: "Kam?", en: "How much / how many?", ur: "کتنا؟" },
  ],
  dialogue: [
    { who: "A", ar: "مَا هَذَا؟", tr: "Ma hadha?", en: "What is this?", ur: "یہ کیا ہے؟", ok: ["هَذَا قَلَم"] },
    { who: "B", ar: "هَذَا كِتَاب", tr: "Hadha kitab", en: "This is a book", ur: "یہ کتاب ہے" },
    { who: "A", ar: "أَيْنَ الْمَسْجِد؟", tr: "Ayna al-masjid?", en: "Where is the mosque?", ur: "مسجد کہاں ہے؟", ok: ["الْمَسْجِد هُنَاك"] },
    { who: "B", ar: "هُنَاك", tr: "Hunak", en: "Over there", ur: "وہاں" },
  ],
};

const L10 = {
  intro:
    "Aakhri imtihan: bazaar mein khareedari! Ab tak jo alfaaz seekhe (salam, ginti, khaana, sawal) unhein ek asli guftagu mein istemal karo. Yeh World 3 ka aakhri level hai.",
  items: [
    L2.items[4],
    L3.items[4],
    L5.items[1],
    L5.items[0],
    L6.items[3],
    L9.items[3],
    L7.items[0],
    L8.items[0],
  ],
  dialogue: [
    { who: "A", ar: "السَّلَامُ عَلَيْكُمْ", tr: "As-salamu alaykum", en: "Peace be upon you", ur: "آپ پر سلامتی ہو", ok: ["وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ"] },
    { who: "B", ar: "وَعَلَيْكُمُ السَّلَامُ. تَفَضَّلْ", tr: "Wa alaykumus salam. Tafaddal", en: "And upon you peace. Go ahead", ur: "وعلیکم السلام۔ تشریف لائیے" },
    { who: "A", ar: "كَمْ هَذَا الْخُبْز؟", tr: "Kam hadhal khubz?", en: "How much is this bread?", ur: "یہ روٹی کتنے کی ہے؟", ok: ["عَشَرَة رِيَال"] },
    { who: "B", ar: "خَمْسَة رِيَال", tr: "Khamsa riyal", en: "Five riyals", ur: "پانچ ریال" },
    { who: "A", ar: "شُكْرًا جَزِيلًا", tr: "Shukran jazilan", en: "Thank you very much", ur: "بہت بہت شکریہ", ok: ["لَا شُكْرَ عَلَى وَاجِبٍ"] },
    { who: "B", ar: "عَفْوًا", tr: "Afwan", en: "You're welcome", ur: "کوئی بات نہیں" },
  ],
};

export default { 1: L1, 2: L2, 3: L3, 4: L4, 5: L5, 6: L6, 7: L7, 8: L8, 9: L9, 10: L10 };