// Har level: intro, tip, items (naye alfaaz), examples, dialogue (A sawal, B jawab)
// dialogue mein "ok" = A ke liye woh jawab jo bhi theek hain (quiz mein ghalat option nahi banenge)

const L1 = {
  intro:
    "Arabic mein sab se pehli cheez Salam hai. Arab duniya mein log milte waqt 'As-salamu alaykum' kehte hain, jis ka matlab hai 'Aap par salamati ho'. Yeh Arabic ka sab se mashhoor jumla hai aur seekhne ka behtareen aaghaz.",
  tip: "Arabic right se left (dayen se bayen) likhi aur parhi jati hai. Alfaaz ke upar chhote nishaan (harakat) sahi talaffuz batate hain.",
  items: [
    { ar: "السَّلَامُ عَلَيْكُمْ", tr: "As-salamu alaykum", en: "Peace be upon you", ur: "آپ پر سلامتی ہو", note: "Milte waqt ya kisi jagah dakhil hote waqt kaha jata hai." },
    { ar: "السَّلَامُ", tr: "As-salamu", en: "The peace", ur: "سلامتی", note: "'Al' ka matlab 'the' hota hai." },
    { ar: "عَلَيْكُمْ", tr: "Alaykum", en: "Upon you (all)", ur: "آپ سب پر", note: "'Alaa' = par, 'kum' = aap (sab)." },
    { ar: "وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ", tr: "Wa rahmatullahi wa barakatuh", en: "And Allah's mercy and blessings", ur: "اور اللہ کی رحمت اور برکتیں", note: "Salam ko mukammal karne ke liye ye izafa kiya jata hai." },
  ],
  examples: [
    { ar: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ", tr: "As-salamu alaykum wa rahmatullahi wa barakatuh", en: "Peace, Allah's mercy and blessings be upon you", ur: "آپ پر سلامتی، اللہ کی رحمت اور برکتیں ہوں" },
  ],
};

const L2 = {
  intro:
    "Jab koi aap ko salam kare to jawab dena adab hai. Jawab mein shuru mein 'wa' (aur) lagate hain: 'Wa alaykumus salam', yaani 'Aur aap par bhi salamati ho'.",
  tip: "Arabic mein 'وَ' (wa) ka matlab 'aur' hota hai, aur ye agle lafz se jud kar likha jata hai.",
  items: [
    { ar: "وَعَلَيْكُمُ السَّلَامُ", tr: "Wa alaykumus salam", en: "And upon you peace (reply)", ur: "اور آپ پر بھی سلامتی ہو", note: "Salam ka standard jawab." },
    { ar: "وَ", tr: "Wa", en: "And", ur: "اور" },
    { ar: "وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ", tr: "Wa alaykumus salam wa rahmatullahi wa barakatuh", en: "And upon you peace, mercy and blessings (full reply)", ur: "اور آپ پر بھی سلامتی، رحمت اور برکتیں ہوں", note: "Jitna salam kiya gaya, utna ya us se behtar jawab diya jata hai." },
  ],
  dialogue: [
    { who: "A", ar: "السَّلَامُ عَلَيْكُمْ", tr: "As-salamu alaykum", en: "Peace be upon you", ur: "آپ پر سلامتی ہو", ok: ["وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ"] },
    { who: "B", ar: "وَعَلَيْكُمُ السَّلَامُ", tr: "Wa alaykumus salam", en: "And upon you peace", ur: "اور آپ پر بھی سلامتی ہو" },
  ],
};

const L3 = {
  intro:
    "Salam ke ilawa aam greetings: 'Marhaban' (hello) kisi bhi waqt kaha ja sakta hai. 'Ahlan wa sahlan' mehman ka istiqbal karne ke liye hai. Subah aur shaam ki dua alag hoti hai.",
  items: [
    { ar: "مَرْحَبًا", tr: "Marhaban", en: "Hello", ur: "ہیلو", note: "Din ka koi bhi waqt; dostana greeting." },
    { ar: "أَهْلًا وَسَهْلًا", tr: "Ahlan wa sahlan", en: "Welcome, you are among family", ur: "خوش آمدید، آپ اپنوں میں ہیں", note: "Mehman ka istiqbal." },
    { ar: "صَبَاحُ الْخَيْرِ", tr: "Sabahul khayr", en: "Good morning", ur: "صبح بخیر" },
    { ar: "مَسَاءُ الْخَيْرِ", tr: "Masaaul khayr", en: "Good evening", ur: "شام بخیر" },
  ],
  dialogue: [
    { who: "A", ar: "مَرْحَبًا", tr: "Marhaban", en: "Hello", ur: "ہیلو", ok: ["مَرْحَبًا"] },
    { who: "B", ar: "أَهْلًا وَسَهْلًا", tr: "Ahlan wa sahlan", en: "Welcome", ur: "خوش آمدید" },
  ],
};

const L4 = {
  intro:
    "'Kayfa haluk?' Arabic ka sab se aam sawal hai: 'Aap kaise hain?'. 'Kayfa' = kaise, 'hal' = haal. Arabic mein mard se baat karte waqt 'ka' (ـكَ) aur aurat se baat karte waqt 'ki' (ـكِ) lagta hai.",
  tip: "Mard se 'haluka', aurat se 'haluki'. Farq sirf aakhri harkat ka hai.",
  items: [
    { ar: "كَيْفَ", tr: "Kayfa", en: "How", ur: "کیسے" },
    { ar: "حَالُكَ", tr: "Haluka", en: "Your condition (to a man)", ur: "آپ کا حال (مرد سے)" },
    { ar: "كَيْفَ حَالُكَ؟", tr: "Kayfa haluka?", en: "How are you? (to a man)", ur: "آپ کیسے ہیں؟ (مرد سے)" },
    { ar: "كَيْفَ حَالُكِ؟", tr: "Kayfa haluki?", en: "How are you? (to a woman)", ur: "آپ کیسی ہیں؟ (عورت سے)" },
  ],
  examples: [
    { ar: "السَّلَامُ عَلَيْكُمْ، كَيْفَ حَالُكَ؟", tr: "As-salamu alaykum, kayfa haluka?", en: "Peace be upon you, how are you?", ur: "السلام علیکم، آپ کیسے ہیں؟" },
  ],
};

const L5 = {
  intro:
    "Jawab hai: 'Ana bikhayr', yaani 'Main theek hoon'. Aksar log saath mein 'Alhamdu lillah' (Allah ka shukr hai) bhi kehte hain, aur phir poochte hain 'Wa anta?' (aur aap?).",
  items: [
    { ar: "أَنَا", tr: "Ana", en: "I / me", ur: "میں" },
    { ar: "بِخَيْرٍ", tr: "Bikhayr", en: "Well, in good condition", ur: "خیریت سے" },
    { ar: "أَنَا بِخَيْرٍ", tr: "Ana bikhayr", en: "I am fine", ur: "میں ٹھیک ہوں" },
    { ar: "الْحَمْدُ لِلَّهِ", tr: "Alhamdu lillah", en: "Praise be to Allah", ur: "اللہ کا شکر ہے", note: "Khushi, shukr, ya 'theek hoon' ke jawab mein aam hai." },
    { ar: "وَأَنْتَ؟", tr: "Wa anta?", en: "And you? (to a man)", ur: "اور آپ؟ (مرد سے)" },
  ],
  dialogue: [
    { who: "A", ar: "كَيْفَ حَالُكَ؟", tr: "Kayfa haluka?", en: "How are you?", ur: "آپ کیسے ہیں؟", ok: ["أَنَا بِخَيْرٍ", "الْحَمْدُ لِلَّهِ"] },
    { who: "B", ar: "أَنَا بِخَيْرٍ، الْحَمْدُ لِلَّهِ", tr: "Ana bikhayr, alhamdu lillah", en: "I am fine, thanks to Allah", ur: "میں ٹھیک ہوں، اللہ کا شکر ہے" },
  ],
  examples: [
    { ar: "أَنَا بِخَيْرٍ، وَأَنْتَ؟", tr: "Ana bikhayr, wa anta?", en: "I am fine, and you?", ur: "میں ٹھیک ہوں، اور آپ؟" },
  ],
};

const L6 = {
  intro:
    "Shukriya ada karna Arab culture mein bohat aham hai. 'Shukran' sab se aam hai. Zyada shukriya ke liye 'Shukran jazilan', aur Islami duaayein: 'Jazakallahu khayran' aur 'Barakallahu fik'.",
  items: [
    { ar: "شُكْرًا", tr: "Shukran", en: "Thank you", ur: "شکریہ" },
    { ar: "شُكْرًا جَزِيلًا", tr: "Shukran jazilan", en: "Thank you very much", ur: "بہت بہت شکریہ" },
    { ar: "جَزَاكَ اللَّهُ خَيْرًا", tr: "Jazakallahu khayran", en: "May Allah reward you with goodness", ur: "اللہ آپ کو بہترین بدلہ دے" },
    { ar: "بَارَكَ اللَّهُ فِيكَ", tr: "Barakallahu fika", en: "May Allah bless you", ur: "اللہ آپ کو برکت دے" },
  ],
  examples: [
    { ar: "أَنَا بِخَيْرٍ، شُكْرًا", tr: "Ana bikhayr, shukran", en: "I am fine, thank you", ur: "میں ٹھیک ہوں، شکریہ" },
  ],
};

const L7 = {
  intro:
    "Jab koi shukriya kahe to jawab 'Afwan' hai (koi baat nahi). Ek khoobsurat jumla: 'La shukra ala wajib' (farz par shukriya kaisa). 'Tafaddal' ka matlab hai 'lijiye / tashreef rakhiye'.",
  items: [
    { ar: "عَفْوًا", tr: "Afwan", en: "You're welcome", ur: "کوئی بات نہیں", note: "Maafi maangne ke liye bhi istemal hota hai (excuse me)." },
    { ar: "لَا شُكْرَ عَلَى وَاجِبٍ", tr: "La shukra ala wajib", en: "No need to thank me, it is a duty", ur: "شکریہ کی ضرورت نہیں، یہ تو فرض ہے" },
    { ar: "تَفَضَّلْ", tr: "Tafaddal", en: "Here you are / go ahead (to a man)", ur: "لیجیے / تشریف لائیے (مرد سے)" },
  ],
  dialogue: [
    { who: "A", ar: "شُكْرًا جَزِيلًا", tr: "Shukran jazilan", en: "Thank you very much", ur: "بہت بہت شکریہ", ok: ["لَا شُكْرَ عَلَى وَاجِبٍ"] },
    { who: "B", ar: "عَفْوًا", tr: "Afwan", en: "You're welcome", ur: "کوئی بات نہیں" },
  ],
};

const L8 = {
  intro:
    "Pyar se kuch maangne ke liye 'Min fadlik' (aap ki meharbani se) kehte hain. Mard se 'fadlika', aurat se 'fadliki'. 'Law samahta' bhi 'excuse me' ke liye aam hai.",
  items: [
    { ar: "مِنْ فَضْلِكَ", tr: "Min fadlika", en: "Please (to a man)", ur: "براہِ مہربانی (مرد سے)" },
    { ar: "مِنْ فَضْلِكِ", tr: "Min fadliki", en: "Please (to a woman)", ur: "براہِ مہربانی (عورت سے)" },
    { ar: "لَوْ سَمَحْتَ", tr: "Law samahta", en: "Excuse me (to a man)", ur: "معاف کیجیے (مرد سے)" },
  ],
  dialogue: [
    { who: "A", ar: "تَفَضَّلْ", tr: "Tafaddal", en: "Here you are", ur: "لیجیے", ok: ["شُكْرًا جَزِيلًا"] },
    { who: "B", ar: "شُكْرًا", tr: "Shukran", en: "Thank you", ur: "شکریہ" },
  ],
};

const L9 = {
  intro:
    "Haan aur nahi: 'Na'am' aur 'La'. Adab ke saath: 'La, shukran' (nahi, shukriya) aur 'Na'am, min fadlika' (ji haan, meharbani).",
  items: [
    { ar: "نَعَمْ", tr: "Na'am", en: "Yes", ur: "ہاں" },
    { ar: "لَا", tr: "La", en: "No", ur: "نہیں" },
    { ar: "لَا، شُكْرًا", tr: "La, shukran", en: "No, thank you", ur: "نہیں، شکریہ" },
    { ar: "نَعَمْ، مِنْ فَضْلِكَ", tr: "Na'am, min fadlika", en: "Yes, please", ur: "جی ہاں، براہِ مہربانی" },
  ],
  dialogue: [
    { who: "A", ar: "تَفَضَّلْ", tr: "Tafaddal", en: "Here you are", ur: "لیجیے", ok: ["نَعَمْ، مِنْ فَضْلِكَ", "شُكْرًا"] },
    { who: "B", ar: "لَا، شُكْرًا", tr: "La, shukran", en: "No, thank you", ur: "نہیں، شکریہ" },
  ],
};

const L10 = {
  intro:
    "Ab tak jo seekha hai use ek asli baat-cheet mein istemal karo. Neeche ki guftagu parho, suno, aur phir quiz mein sahi jawab chuno. Yeh World 1 ka aakhri imtihan hai.",
  items: [
    L1.items[0],
    L2.items[0],
    L4.items[2],
    L5.items[2],
    L6.items[0],
    L7.items[0],
    L8.items[0],
    L9.items[0],
  ],
  dialogue: [
    { who: "A", ar: "السَّلَامُ عَلَيْكُمْ", tr: "As-salamu alaykum", en: "Peace be upon you", ur: "آپ پر سلامتی ہو", ok: ["وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ"] },
    { who: "B", ar: "وَعَلَيْكُمُ السَّلَامُ", tr: "Wa alaykumus salam", en: "And upon you peace", ur: "اور آپ پر بھی سلامتی ہو" },
    { who: "A", ar: "كَيْفَ حَالُكَ؟", tr: "Kayfa haluka?", en: "How are you?", ur: "آپ کیسے ہیں؟", ok: ["أَنَا بِخَيْرٍ", "الْحَمْدُ لِلَّهِ"] },
    { who: "B", ar: "أَنَا بِخَيْرٍ، الْحَمْدُ لِلَّهِ. وَأَنْتَ؟", tr: "Ana bikhayr, alhamdu lillah. Wa anta?", en: "I am fine, thanks to Allah. And you?", ur: "میں ٹھیک ہوں، اللہ کا شکر ہے۔ اور آپ؟" },
    { who: "A", ar: "أَنَا بِخَيْرٍ، شُكْرًا", tr: "Ana bikhayr, shukran", en: "I am fine, thank you", ur: "میں ٹھیک ہوں، شکریہ", ok: ["لَا شُكْرَ عَلَى وَاجِبٍ"] },
    { who: "B", ar: "عَفْوًا", tr: "Afwan", en: "You're welcome", ur: "کوئی بات نہیں" },
  ],
};

export default { 1: L1, 2: L2, 3: L3, 4: L4, 5: L5, 6: L6, 7: L7, 8: L8, 9: L9, 10: L10 };