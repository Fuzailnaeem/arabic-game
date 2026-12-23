// World 10: Arabic Mastery (levels 91-100)

const w = (ar, tr, en, ur) => ({ ar, tr, en, ur });
// lines: [word, ok?] — A aur B baari baari
const conv = (...lines) => lines.map(([x, ok], i) => ({ who: i % 2 ? "B" : "A", ...x, ...(ok && { ok }) }));
// talk: kaun se items se guftagu banegi (index)
const lesson = (intro, tip, items, example, talk = [0, 1, 2, 3]) => ({
  intro, tip, items,
  examples: [example],
  dialogue: conv(...talk.map((i) => [items[i]])),
});

const L91 = lesson(
  "Poori guftagu: salam, haal-chaal, dawat aur rukhsat.",
  "'Tafaddal' kisi ko andar bulane ya kuch pesh karne ke liye bolte hain.",
  [
    w("كَيْفَ كَانَ يَوْمُكَ؟", "Kayfa kana yawmuka?", "How was your day?", "آپ کا دن کیسا رہا؟"),
    w("كَانَ يَوْمًا جَمِيلًا", "Kana yawman jamilan", "It was a lovely day", "دن بہت اچھا رہا"),
    w("تَفَضَّلْ بِالْجُلُوسِ", "Tafaddal bil-julus", "Please have a seat", "تشریف رکھیے"),
    w("شُكْرًا عَلَى ضِيَافَتِكَ", "Shukran 'ala diyafatika", "Thank you for your hospitality", "آپ کی مہمان نوازی کا شکریہ"),
  ],
  w("سَعِدْتُ بِلِقَائِكَ", "Sa'idtu biliqa'ika", "I was happy to meet you", "آپ سے مل کر خوشی ہوئی"),
);

const L92 = lesson(
  "Ahl-e-zuban rozmarra mein chhote aur be-takalluf jumle bolte hain.",
  "Ye andaz doston ke saath munasib hai.",
  [
    w("مَا الْأَخْبَارُ؟", "Ma al-akhbar?", "What's the news?", "کیا خبر ہے؟"),
    w("كُلُّ شَيْءٍ تَمَامٌ", "Kullu shay'in tamam", "Everything is fine", "سب ٹھیک ہے"),
    w("مُنْذُ زَمَانٍ لَمْ أَرَكَ", "Mundhu zaman lam araka", "I haven't seen you in ages", "بہت عرصے سے آپ کو نہیں دیکھا"),
    w("كُنْتُ مَشْغُولًا جِدًّا", "Kuntu mashghulan jiddan", "I was very busy", "میں بہت مصروف تھا"),
  ],
  w("وَاللَّهِ اشْتَقْتُ إِلَيْكَ", "Wallahi ishtaqtu ilayka", "I really missed you", "واللہ آپ کی بہت یاد آئی"),
);

const L93 = lesson(
  "Sunne ka imtihan: elaan (announcements) ghaur se suniye.",
  "Pehle aham lafz pakrein: waqt, jagah aur hukm.",
  [
    w("انْتَبِهُوا مِنْ فَضْلِكُمْ", "Intabihu min fadlikum", "Attention, please", "براہِ مہربانی توجہ دیں"),
    w("سَتُقْلِعُ الطَّائِرَةُ بَعْدَ سَاعَةٍ", "Satuqli'ut-ta'iratu ba'da sa'ah", "The plane will take off in an hour", "جہاز ایک گھنٹے بعد اڑے گا"),
    w("تَأَخَّرَ الْقِطَارُ", "Ta'akhkharal-qitar", "The train is delayed", "ٹرین لیٹ ہے"),
    w("الْمَتْجَرُ مُغْلَقٌ الْيَوْمَ", "Al-matjaru mughlaqun al-yawm", "The shop is closed today", "دکان آج بند ہے"),
  ],
  w("الرَّجَاءُ الِانْتِظَارُ", "Ar-raja'ul-intizar", "Please wait", "براہِ مہربانی انتظار کریں"),
);

const L94 = lesson(
  "Lambe jumlon ko hisson mein tor kar parhein.",
  "'Li'anna' = kyunke, 'lakinna' = lekin, 'raghma' = bawajood.",
  [
    w("الْعِلْمُ نُورٌ وَالْجَهْلُ ظَلَامٌ", "Al-'ilmu nurun wal-jahlu zalam", "Knowledge is light and ignorance is darkness", "علم روشنی ہے اور جہالت اندھیرا"),
    w("أُحِبُّ الْقِرَاءَةَ لِأَنَّهَا تُفِيدُنِي", "Uhibbul-qira'ata li'annaha tufiduni", "I love reading because it benefits me", "مجھے پڑھنا پسند ہے کیونکہ اس سے فائدہ ہوتا ہے"),
    w("خَرَجْتُ رَغْمَ الْمَطَرِ", "Kharajtu raghmal-matar", "I went out despite the rain", "میں بارش کے باوجود باہر نکلا"),
    w("الدَّرْسُ صَعْبٌ لَكِنَّهُ مُفِيدٌ", "Ad-darsu sa'bun lakinnahu mufid", "The lesson is hard but useful", "سبق مشکل ہے لیکن مفید ہے"),
  ],
  w("مَنْ جَدَّ وَجَدَ", "Man jadda wajada", "Whoever strives, finds", "جو کوشش کرتا ہے وہ پاتا ہے"),
);

const L95 = lesson(
  "Paragraph: pehle taaruf, phir tafseel, aakhir mein nateeja.",
  "Jumle jorne ke liye 'thumma' (phir) aur 'akhiran' (aakhir mein) istemal karein.",
  [
    w("فِي الْبِدَايَةِ", "Fil-bidayah", "In the beginning", "شروع میں"),
    w("بَعْدَ ذَلِكَ", "Ba'da dhalik", "After that", "اس کے بعد"),
    w("بِالْإِضَافَةِ إِلَى ذَلِكَ", "Bil-idafati ila dhalik", "In addition to that", "اس کے علاوہ"),
    w("وَفِي الْخِتَامِ", "Wa fil-khitam", "And in conclusion", "اور آخر میں"),
  ],
  w("فِي الْبِدَايَةِ اسْتَيْقَظْتُ ثُمَّ صَلَّيْتُ", "Fil-bidayati istayqaztu thumma sallayt", "First I woke up, then I prayed", "پہلے میں جاگا پھر نماز پڑھی"),
);

const L96 = lesson(
  "Asli halaat: doctor ke paas jana.",
  "'Indi' = mere paas / mujhe hai.",
  [
    w("بِمَاذَا تَشْعُرُ؟", "Bimadha tash'ur?", "How do you feel?", "آپ کو کیا محسوس ہو رہا ہے؟"),
    w("عِنْدِي صُدَاعٌ وَحُمَّى", "'Indi suda'un wa humma", "I have a headache and fever", "مجھے سر درد اور بخار ہے"),
    w("خُذْ هَذَا الدَّوَاءَ", "Khudh hadhad-dawa'", "Take this medicine", "یہ دوا لیں"),
    w("شُكْرًا يَا دُكْتُورُ", "Shukran ya duktur", "Thank you, doctor", "شکریہ ڈاکٹر صاحب"),
  ],
  w("أَحْتَاجُ إِلَى مَوْعِدٍ", "Ahtaju ila maw'id", "I need an appointment", "مجھے ملاقات کا وقت چاہیے"),
);

const L97 = lesson(
  "Tarjuma lafz ba lafz nahi, matlab ke mutabiq karein.",
  "Arabic mein fe'l aksar jumle ke shuru mein aata hai.",
  [
    w("الصَّبْرُ مِفْتَاحُ الْفَرَجِ", "As-sabru miftahul-faraj", "Patience is the key to relief", "صبر کشادگی کی کنجی ہے"),
    w("ذَهَبَ الْوَلَدُ إِلَى الْمَدْرَسَةِ", "Dhahabal-waladu ilal-madrasah", "The boy went to school", "لڑکا اسکول گیا"),
    w("سَأُسَافِرُ غَدًا إِنْ شَاءَ اللَّهُ", "Sa'usafiru ghadan in sha' Allah", "I will travel tomorrow, God willing", "ان شاء اللہ میں کل سفر کروں گا"),
    w("لَوْ كُنْتُ أَعْلَمُ لَأَخْبَرْتُكَ", "Law kuntu a'lamu la'akhbartuk", "If I had known, I would have told you", "اگر مجھے معلوم ہوتا تو آپ کو بتاتا"),
  ],
  w("الْوَقْتُ مِنْ ذَهَبٍ", "Al-waqtu min dhahab", "Time is golden", "وقت سونا ہے"),
);

const L98 = lesson(
  "Qawaid ka imtihan: kana, inna, lam aur lan.",
  "'Kana' khabar ko mansoob karta hai, 'inna' ism ko.",
  [
    w("كَانَ الْجَوُّ بَارِدًا", "Kanal-jawwu baridan", "The weather was cold", "موسم ٹھنڈا تھا"),
    w("إِنَّ اللَّهَ غَفُورٌ", "Innallaha ghafur", "Indeed, Allah is Forgiving", "بے شک اللہ بخشنے والا ہے"),
    w("لَمْ يَكْتُبِ الطَّالِبُ", "Lam yaktubit-talib", "The student did not write", "طالب علم نے نہیں لکھا"),
    w("لَنْ أَنْسَاكَ", "Lan ansaka", "I will never forget you", "میں آپ کو کبھی نہیں بھولوں گا"),
  ],
  w("أُرِيدُ أَنْ أَتَعَلَّمَ", "Uridu an ata'allam", "I want to learn", "میں سیکھنا چاہتا ہوں"),
);

const L99 = lesson(
  "Aakhri bolne ka challenge: apni raaye aur maqsad bayan karein. Har jumla zor se bolein.",
  "'Fi ra'yi' = meri raaye mein.",
  [
    w("لِمَاذَا تَتَعَلَّمُ الْعَرَبِيَّةَ؟", "Limadha tata'allamul-'arabiyyah?", "Why are you learning Arabic?", "آپ عربی کیوں سیکھ رہے ہیں؟"),
    w("لِأَفْهَمَ الْقُرْآنَ الْكَرِيمَ", "Li'afhamal-Qur'anal-karim", "To understand the Noble Quran", "قرآنِ کریم سمجھنے کے لیے"),
    w("مَا رَأْيُكَ فِي هَذِهِ اللُّغَةِ؟", "Ma ra'yuka fi hadhihil-lughah?", "What do you think of this language?", "اس زبان کے بارے میں آپ کی کیا رائے ہے؟"),
    w("فِي رَأْيِي إِنَّهَا لُغَةٌ رَائِعَةٌ", "Fi ra'yi innaha lughatun ra'i'ah", "In my opinion it is a wonderful language", "میری رائے میں یہ شاندار زبان ہے"),
  ],
  w("أَسْتَطِيعُ أَنْ أَتَكَلَّمَ الْعَرَبِيَّةَ", "Astati'u an atakallamal-'arabiyyah", "I can speak Arabic", "میں عربی بول سکتا ہوں"),
);

// Aakhri imtihan: har level ka pehla aur doosra jumla
const all = [L91, L92, L93, L94, L95, L96, L97, L98, L99];
const L100 = {
  intro: "Mubarak! Ye aakhri imtihan hai. Isay pass kar ke aap Arabic Master ban jayenge.",
  tip: "Jaldi na karein, har jumla poora parhein.",
  items: all.map((l) => l.items[0]),
  examples: [w("الْحَمْدُ لِلَّهِ، نَجَحْتُ", "Alhamdu lillah, najaht", "Praise be to Allah, I passed", "الحمد للہ، میں کامیاب ہو گیا")],
  dialogue: conv(...[L91, L92, L96, L99].flatMap((l) => [[l.items[0]], [l.items[1]]])),
};

export default { 91: L91, 92: L92, 93: L93, 94: L94, 95: L95, 96: L96, 97: L97, 98: L98, 99: L99, 100: L100 };