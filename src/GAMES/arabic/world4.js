// World 4: Daily Conversations (levels 31-40)

const w = (ar, tr, en, ur, note) => ({ ar, tr, en, ur, ...(note && { note }) });
// lines: [word, ok?] — A aur B baari baari
const conv = (...lines) => lines.map(([x, ok], i) => ({ who: i % 2 ? "B" : "A", ...x, ...(ok && { ok }) }));

const L31 = {
  intro: "Kisi se pehli mulaqat mein naam poochte hain: 'Ma ismuka?' (aap ka naam kya hai?). Jawab: 'Ismi ...' (mera naam ...).",
  tip: "Mard se 'ismuka', aurat se 'ismuki'.",
  items: [
    w("مَا اسْمُكَ؟", "Ma ismuka?", "What is your name?", "آپ کا نام کیا ہے؟"),
    w("اِسْمِي أَحْمَدُ", "Ismi Fuzail", "My name is Fuzail", "میرا نام احمد ہے"),
    w("تَشَرَّفْنَا", "Tasharrafna", "Nice to meet you", "آپ سے مل کر خوشی ہوئی"),
    w("وَأَنْتَ؟", "Wa anta?", "And you?", "اور آپ؟"),
  ],
  examples: [w("اِسْمِي فَاطِمَةُ، وَأَنْتَ؟", "Ismi Muqadas, wa anta?", "My name is Muqadas, and you?", "میرا نام فاطمہ ہے، اور آپ؟")],
};
L31.dialogue = conv([L31.items[0]], [L31.items[1]]);

const L32 = {
  intro: "'Min ayna anta?' ka matlab hai 'Aap kahan se hain?'. Jawab 'Ana min ...' se dete hain.",
  tip: "'Min' = se, 'ayna' = kahan.",
  items: [
    w("مِنْ أَيْنَ أَنْتَ؟", "Min ayna anta?", "Where are you from?", "آپ کہاں سے ہیں؟"),
    w("أَنَا مِنْ بَاكِسْتَانَ", "Ana min Bakistan", "I am from Pakistan", "میں پاکستان سے ہوں"),
    w("أَيْنَ تَسْكُنُ؟", "Ayna taskunu?", "Where do you live?", "آپ کہاں رہتے ہیں؟"),
    w("أَسْكُنُ فِي لَاهُورَ", "Askunu fi Lahur", "I live in Lahore", "میں لاہور میں رہتا ہوں"),
  ],
  examples: [w("أَنَا مِنْ بَاكِسْتَانَ وَأَسْكُنُ فِي كَرَاتْشِي", "Ana min Bakistan wa askunu fi Karatshi", "I am from Pakistan and I live in Karachi", "میں پاکستان سے ہوں اور کراچی میں رہتا ہوں")],
};
L32.dialogue = conv([L32.items[0]], [L32.items[1]], [L32.items[2]], [L32.items[3]]);

const L33 = {
  intro: "Kaam ya parhai ke bare mein poochna aam baat hai: 'Ma 'amaluka?' (aap kya kaam karte hain?).",
  tip: "Aurat ke pesha mein aam tor par aakhir mein 'ة' lagta hai: talib → taliba.",
  items: [
    w("مَا عَمَلُكَ؟", "Ma 'amaluka?", "What is your job?", "آپ کیا کام کرتے ہیں؟"),
    w("أَنَا طَالِبٌ", "Ana talibun", "I am a student", "میں طالب علم ہوں"),
    w("أَنَا مُعَلِّمٌ", "Ana mu'allimun", "I am a teacher", "میں استاد ہوں"),
    w("أَنَا مُهَنْدِسٌ", "Ana muhandisun", "I am an engineer", "میں انجینئر ہوں"),
  ],
  examples: [w("أَنَا طَالِبَةٌ", "Ana talibatun", "I am a student (female)", "میں طالبہ ہوں")],
};
L33.dialogue = conv([L33.items[0], [L33.items[2].ar, L33.items[3].ar]], [L33.items[1]]);

const L34 = {
  intro: "Ghar walon ka ta'aruf: 'Hadha abi' (ye mere abbu hain), 'Hadhihi ummi' (ye meri ammi hain).",
  tip: "Muzakkar ke liye 'hadha', muannas ke liye 'hadhihi'.",
  items: [
    w("مَنْ هَذَا؟", "Man hadha?", "Who is this?", "یہ کون ہے؟"),
    w("هَذَا أَبِي", "Hadha abi", "This is my father", "یہ میرے ابو ہیں"),
    w("هَذِهِ أُمِّي", "Hadhihi ummi", "This is my mother", "یہ میری امی ہیں"),
    w("هَذَا أَخِي", "Hadha akhi", "This is my brother", "یہ میرا بھائی ہے"),
    w("هَذِهِ أُخْتِي", "Hadhihi ukhti", "This is my sister", "یہ میری بہن ہے"),
  ],
  examples: [w("هَذَا أَبِي وَهَذِهِ أُمِّي", "Hadha abi wa hadhihi ummi", "This is my father and this is my mother", "یہ میرے ابو اور یہ میری امی ہیں")],
};
L34.dialogue = conv([L34.items[0], [L34.items[3].ar]], [L34.items[1]]);

const L35 = {
  intro: "Waqt poochne ke liye: 'Kam as-sa'ah?' (kitne baje hain?).",
  tip: "Ghante 'as-sa'atu' ke baad tarteeb wale number se batate hain.",
  items: [
    w("كَمِ السَّاعَةُ؟", "Kamis-sa'ah?", "What time is it?", "کتنے بجے ہیں؟"),
    w("السَّاعَةُ الْوَاحِدَةُ", "As-sa'atul-wahidah", "It is one o'clock", "ایک بجا ہے"),
    w("السَّاعَةُ الثَّانِيَةُ", "As-sa'atuth-thaniyah", "It is two o'clock", "دو بجے ہیں"),
    w("السَّاعَةُ الْخَامِسَةُ", "As-sa'atul-khamisah", "It is five o'clock", "پانچ بجے ہیں"),
  ],
  examples: [w("السَّاعَةُ الْخَامِسَةُ وَالنِّصْفُ", "As-sa'atul-khamisatu wan-nisf", "It is half past five", "ساڑھے پانچ بجے ہیں")],
};
L35.dialogue = conv([L35.items[0], [L35.items[2].ar, L35.items[3].ar]], [L35.items[1]]);

const L36 = {
  intro: "Bhook aur pyaas batana: 'Ana ja'i'' (mujhe bhook lagi hai), 'Ana 'atshan' (mujhe pyaas lagi hai).",
  items: [
    w("أَنَا جَائِعٌ", "Ana ja'i'un", "I am hungry", "مجھے بھوک لگی ہے"),
    w("أَنَا عَطْشَانُ", "Ana 'atshanu", "I am thirsty", "مجھے پیاس لگی ہے"),
    w("مَاذَا تُرِيدُ؟", "Madha turidu?", "What do you want?", "آپ کیا چاہتے ہیں؟"),
    w("أُرِيدُ مَاءً", "Uridu ma'an", "I want water", "مجھے پانی چاہیے"),
    w("أُرِيدُ خُبْزًا", "Uridu khubzan", "I want bread", "مجھے روٹی چاہیے"),
  ],
  examples: [w("أَنَا عَطْشَانُ، أُرِيدُ مَاءً", "Ana 'atshanu, uridu ma'an", "I am thirsty, I want water", "مجھے پیاس لگی ہے، پانی چاہیے")],
};
L36.dialogue = conv([L36.items[2], [L36.items[4].ar]], [L36.items[3]]);

const L37 = {
  intro: "Phone par 'Alo' ya 'Marhaban' se shuru karte hain, phir poochte hain 'Man ma'i?' (kaun baat kar raha hai?).",
  items: [
    w("أَلُو", "Alu", "Hello (on phone)", "ہیلو (فون پر)"),
    w("مَنْ مَعِي؟", "Man ma'i?", "Who is this? (on phone)", "کون بات کر رہا ہے؟"),
    w("أَنَا صَدِيقُكَ", "Ana sadiquka", "I am your friend", "میں آپ کا دوست ہوں"),
    w("لَحْظَةً مِنْ فَضْلِكَ", "Lahzatan min fadlika", "One moment, please", "ایک لمحہ، براہِ مہربانی"),
  ],
  examples: [w("أَلُو، مَنْ مَعِي؟", "Alu, man ma'i?", "Hello, who is this?", "ہیلو، کون؟")],
};
L37.dialogue = conv([L37.items[1]], [L37.items[2]]);

const L38 = {
  intro: "Jab baat samajh na aaye to ye jumle bohat kaam aate hain.",
  items: [
    w("هَلْ تَفْهَمُ؟", "Hal tafhamu?", "Do you understand?", "کیا آپ سمجھتے ہیں؟"),
    w("لَا أَفْهَمُ", "La afhamu", "I don't understand", "مجھے سمجھ نہیں آیا"),
    w("نَعَمْ، أَفْهَمُ", "Na'am, afhamu", "Yes, I understand", "جی، میں سمجھتا ہوں"),
    w("مَرَّةً أُخْرَى، مِنْ فَضْلِكَ", "Marratan ukhra, min fadlika", "Once again, please", "ایک بار پھر، براہِ مہربانی"),
    w("بِبُطْءٍ", "Bibut'in", "Slowly", "آہستہ"),
  ],
  examples: [w("تَكَلَّمْ بِبُطْءٍ مِنْ فَضْلِكَ", "Takallam bibut'in min fadlika", "Please speak slowly", "براہِ مہربانی آہستہ بولیں")],
};
L38.dialogue = conv([L38.items[0], [L38.items[1].ar]], [L38.items[2]]);

const L39 = {
  intro: "Rukhsat hote waqt 'Ma'as-salamah' (salamati ke saath) kehte hain.",
  items: [
    w("مَعَ السَّلَامَةِ", "Ma'as-salamah", "Goodbye", "خدا حافظ"),
    w("إِلَى اللِّقَاءِ", "Ilal-liqa'", "Until we meet", "پھر ملیں گے"),
    w("أَرَاكَ غَدًا", "Araka ghadan", "See you tomorrow", "کل ملتے ہیں"),
    w("إِنْ شَاءَ اللَّهُ", "In sha' Allah", "God willing", "ان شاء اللہ"),
    w("فِي أَمَانِ اللَّهِ", "Fi amanillah", "In Allah's protection", "اللہ کی امان میں"),
  ],
  examples: [w("أَرَاكَ غَدًا إِنْ شَاءَ اللَّهُ", "Araka ghadan in sha' Allah", "See you tomorrow, God willing", "ان شاء اللہ کل ملتے ہیں")],
};
L39.dialogue = conv([L39.items[2], [L39.items[0].ar]], [L39.items[3]]);

const L40 = {
  intro: "World 4 ka imtihan: naam, mulk, kaam aur rukhsat — poori guftagu.",
  items: [L31, L32, L33, L34, L35, L36, L38, L39].map((l) => l.items[0]),
  dialogue: conv(
    [L31.items[0]], [L31.items[1]],
    [L32.items[0]], [L32.items[1]],
    [L33.items[0], [L33.items[2].ar, L33.items[3].ar]], [L33.items[1]],
    [L39.items[2], [L39.items[0].ar]], [L39.items[3]],
  ),
};

export default { 31: L31, 32: L32, 33: L33, 34: L34, 35: L35, 36: L36, 37: L37, 38: L38, 39: L39, 40: L40 };