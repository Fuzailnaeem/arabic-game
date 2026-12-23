// World 6: Travel Arabic (levels 51-60)

const w = (ar, tr, en, ur, note) => ({ ar, tr, en, ur, ...(note && { note }) });
// lines: [word, ok?] — A aur B baari baari
const conv = (...lines) => lines.map(([x, ok], i) => ({ who: i % 2 ? "B" : "A", ...x, ...(ok && { ok }) }));

const L51 = {
  intro: "Airport par sab se pehle passport maanga jata hai: 'Jawazus safar'.",
  items: [
    w("الْمَطَارُ", "Al-matar", "The airport", "ہوائی اڈہ"),
    w("جَوَازُ السَّفَرِ", "Jawazus-safar", "Passport", "پاسپورٹ"),
    w("التَّذْكِرَةُ", "At-tadhkirah", "The ticket", "ٹکٹ"),
    w("الطَّائِرَةُ", "At-ta'irah", "The airplane", "ہوائی جہاز"),
  ],
  examples: [w("جَوَازُ السَّفَرِ مِنْ فَضْلِكَ", "Jawazus-safar min fadlika", "Passport, please", "پاسپورٹ دکھائیے")],
};
L51.dialogue = conv([w("أَيْنَ جَوَازُ سَفَرِكَ؟", "Ayna jawazu safarika?", "Where is your passport?", "آپ کا پاسپورٹ کہاں ہے؟")], [w("تَفَضَّلْ، هَذَا جَوَازِي", "Tafaddal, hadha jawazi", "Here, this is my passport", "لیجیے، یہ میرا پاسپورٹ ہے")]);

const L52 = {
  intro: "Taxi lete waqt manzil batayein aur kiraya poochein.",
  items: [
    w("سَيَّارَةُ أُجْرَةٍ", "Sayyaratu ujrah", "Taxi", "ٹیکسی"),
    w("إِلَى أَيْنَ؟", "Ila ayna?", "Where to?", "کہاں جانا ہے؟"),
    w("إِلَى الْفُنْدُقِ", "Ilal-funduq", "To the hotel", "ہوٹل تک"),
    w("قِفْ هُنَا", "Qif huna", "Stop here", "یہاں روکیں"),
  ],
  examples: [w("إِلَى الْمَطَارِ مِنْ فَضْلِكَ", "Ilal-matari min fadlika", "To the airport, please", "ایئرپورٹ تک، براہِ مہربانی")],
};
L52.dialogue = conv([L52.items[1]], [L52.items[2]]);

const L53 = {
  intro: "Hotel mein kamra lene ke liye 'ghurfah' (kamra) lafz yaad rakhein.",
  items: [
    w("الْفُنْدُقُ", "Al-funduq", "The hotel", "ہوٹل"),
    w("غُرْفَةٌ", "Ghurfatun", "A room", "ایک کمرہ"),
    w("الْمِفْتَاحُ", "Al-miftah", "The key", "چابی"),
    w("عِنْدِي حَجْزٌ", "'Indi hajzun", "I have a booking", "میری بکنگ ہے"),
  ],
  examples: [w("أُرِيدُ غُرْفَةً", "Uridu ghurfatan", "I want a room", "مجھے ایک کمرہ چاہیے")],
};
L53.dialogue = conv([w("هَلْ عِنْدَكَ حَجْزٌ؟", "Hal 'indaka hajz?", "Do you have a booking?", "کیا آپ کی بکنگ ہے؟")], [w("نَعَمْ، عِنْدِي حَجْزٌ", "Na'am, 'indi hajz", "Yes, I have a booking", "جی، میری بکنگ ہے")]);

const L54 = {
  intro: "Raasta poochne ke liye 'Ayna ...?' use karein: yameen (dayen), yasar (bayen), ala tool (seedha).",
  items: [
    w("يَمِينٌ", "Yamin", "Right", "دائیں"),
    w("يَسَارٌ", "Yasar", "Left", "بائیں"),
    w("عَلَى طُولٍ", "'Ala tul", "Straight ahead", "سیدھا", "Bol chaal ka andaz."),
    w("قَرِيبٌ", "Qaribun", "Near", "قریب"),
    w("بَعِيدٌ", "Ba'idun", "Far", "دور"),
  ],
  examples: [w("اِذْهَبْ إِلَى الْيَمِينِ", "Idhhab ilal-yamin", "Go to the right", "دائیں طرف جائیں")],
};
L54.dialogue = conv([w("هَلِ الْمَسْجِدُ بَعِيدٌ؟", "Halil-masjidu ba'id?", "Is the mosque far?", "کیا مسجد دور ہے؟")], [w("لَا، هُوَ قَرِيبٌ", "La, huwa qarib", "No, it is near", "نہیں، قریب ہے")]);

const L55 = {
  intro: "Restaurant mein 'Uridu ...' (mujhe chahiye) se order karein.",
  items: [
    w("الْمَطْعَمُ", "Al-mat'am", "The restaurant", "ریسٹورنٹ"),
    w("أَرُزٌّ", "Aruzzun", "Rice", "چاول"),
    w("دَجَاجٌ", "Dajajun", "Chicken", "مرغی"),
    w("شَايٌ", "Shayun", "Tea", "چائے"),
    w("الْحِسَابُ مِنْ فَضْلِكَ", "Al-hisab min fadlika", "The bill, please", "بل دے دیجیے"),
  ],
  examples: [w("أُرِيدُ دَجَاجًا وَأَرُزًّا", "Uridu dajajan wa aruzzan", "I want chicken and rice", "مجھے مرغی اور چاول چاہیے")],
};
L55.dialogue = conv([w("مَاذَا تُرِيدُ أَنْ تَشْرَبَ؟", "Madha turidu an tashrab?", "What would you like to drink?", "آپ کیا پینا چاہیں گے؟")], [w("أُرِيدُ شَايًا", "Uridu shayan", "I want tea", "مجھے چائے چاہیے")]);

const L56 = {
  intro: "Bazaar mein qeemat poochne ke liye: 'Bikam hadha?' (ye kitne ka hai?).",
  items: [
    w("بِكَمْ هَذَا؟", "Bikam hadha?", "How much is this?", "یہ کتنے کا ہے؟"),
    w("رِيَالٌ", "Riyalun", "Riyal", "ریال"),
    w("هَذَا غَالٍ", "Hadha ghalin", "This is expensive", "یہ مہنگا ہے"),
    w("رَخِيصٌ", "Rakhisun", "Cheap", "سستا"),
  ],
  examples: [w("هَذَا غَالٍ جِدًّا", "Hadha ghalin jiddan", "This is very expensive", "یہ بہت مہنگا ہے")],
};
L56.dialogue = conv([L56.items[0]], [w("بِعَشَرَةِ رِيَالَاتٍ", "Bi'asharati riyalat", "For ten riyals", "دس ریال کا")]);

const L57 = {
  intro: "Masjid aur Haramain ke safar mein ye alfaaz kaam aate hain.",
  items: [
    w("الْمَسْجِدُ", "Al-masjid", "The mosque", "مسجد"),
    w("الْوُضُوءُ", "Al-wudu'", "Ablution", "وضو"),
    w("الصَّلَاةُ", "As-salah", "The prayer", "نماز"),
    w("الْقِبْلَةُ", "Al-qiblah", "The qibla", "قبلہ"),
  ],
  examples: [w("أَيْنَ مَكَانُ الْوُضُوءِ؟", "Ayna makanul-wudu'?", "Where is the ablution area?", "وضو خانہ کہاں ہے؟")],
};
L57.dialogue = conv([w("أَيْنَ الْقِبْلَةُ؟", "Aynal-qiblah?", "Where is the qibla?", "قبلہ کس طرف ہے؟")], [w("الْقِبْلَةُ مِنْ هُنَا", "Al-qiblatu min huna", "The qibla is this way", "قبلہ اس طرف ہے")]);

const L58 = {
  intro: "Emergency mein ye jumle yaad hone chahiyein.",
  items: [
    w("سَاعِدْنِي", "Sa'idni", "Help me", "میری مدد کریں"),
    w("أَنَا مَرِيضٌ", "Ana maridun", "I am sick", "میں بیمار ہوں"),
    w("الْمُسْتَشْفَى", "Al-mustashfa", "The hospital", "ہسپتال"),
    w("الشُّرْطَةُ", "Ash-shurtah", "The police", "پولیس"),
  ],
  examples: [w("سَاعِدْنِي مِنْ فَضْلِكَ", "Sa'idni min fadlika", "Please help me", "براہِ مہربانی میری مدد کریں")],
};
L58.dialogue = conv([w("مَا بِكَ؟", "Ma bika?", "What is wrong with you?", "آپ کو کیا ہوا؟")], [L58.items[1]]);

const L59 = {
  intro: "Agar raasta bhool jao to madad maango: 'Ana ta'ih' (main raasta bhool gaya hoon).",
  items: [
    w("أَنَا تَائِهٌ", "Ana ta'ihun", "I am lost", "میں راستہ بھول گیا ہوں"),
    w("هَلْ تَتَكَلَّمُ الْإِنْجِلِيزِيَّةَ؟", "Hal tatakallamul-injiliziyyah?", "Do you speak English?", "کیا آپ انگریزی بولتے ہیں؟"),
    w("قَلِيلًا", "Qalilan", "A little", "تھوڑی سی"),
    w("الْعُنْوَانُ", "Al-'unwan", "The address", "پتہ"),
  ],
  examples: [w("أَنَا تَائِهٌ، سَاعِدْنِي", "Ana ta'ih, sa'idni", "I am lost, help me", "میں راستہ بھول گیا ہوں، مدد کریں")],
};
L59.dialogue = conv([L59.items[1]], [L59.items[2]]);

const L60 = {
  intro: "Aakhri imtihan: airport se hotel aur bazaar tak poora safar!",
  items: [L51.items[1], L52.items[0], L53.items[1], L54.items[0], L55.items[4], L56.items[0], L58.items[0], L59.items[0]],
  dialogue: conv(
    [L51.dialogue[0]], [L51.dialogue[1]],
    [L52.items[1]], [L52.items[2]],
    [L53.dialogue[0]], [L53.dialogue[1]],
    [L56.items[0]], [L56.dialogue[1]],
  ),
};

export default { 51: L51, 52: L52, 53: L53, 54: L54, 55: L55, 56: L56, 57: L57, 58: L58, 59: L59, 60: L60 };