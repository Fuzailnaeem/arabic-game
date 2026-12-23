// World 9 (levels 81-90)

const w = ([ar, tr, en, ur]) => ({ ar, tr, en, ur });
// pairs: [[sawal, jawab], ...]
const lvl = (intro, items, pairs, examples = [], tip) => ({
  intro,
  ...(tip && { tip }),
  items: items.map(w),
  examples: examples.map(w),
  dialogue: pairs.flatMap(([a, b]) => [{ who: "A", ...w(a) }, { who: "B", ...w(b) }]),
});
// World ka 10th level: pichhle levels ka review
const review = (intro, levels) => ({
  intro,
  items: levels.slice(0, 8).map((l) => l.items[0]),
  examples: [],
  dialogue: levels.slice(0, 4).flatMap((l) => l.dialogue.slice(0, 2)),
});

const L = [
lvl("Aitmad ke saath lambi guftagu.",
 [["مُنْذُ مَتَى؟","Mundhu mata?","Since when?","کب سے؟"],["مُنْذُ سَنَةٍ","Mundhu sanah","For a year","ایک سال سے"],["بِصَرَاحَةٍ","Bisarahah","Honestly","سچ کہوں تو"],["بِالطَّبْعِ","Bit-tab'","Of course","بالکل"]],
 [[["مُنْذُ مَتَى تَتَعَلَّمُ الْعَرَبِيَّةَ؟","Mundhu mata tata'allamul-'arabiyyah?","Since when have you been learning Arabic?","عربی کب سے سیکھ رہے ہو؟"],["أَتَعَلَّمُهَا مُنْذُ سَنَةٍ","Ata'allamuha mundhu sanah","I have been learning it for a year","ایک سال سے سیکھ رہا ہوں"]]]),
lvl("Lamba paragraph hisson mein parho.",
 [["الْعِلْمُ","Al-'ilm","Knowledge","علم"],["مُهِمٌّ","Muhimm","Important","اہم"],["الْمُجْتَمَعُ","Al-mujtama'","Society","معاشرہ"],["يُسَاعِدُ","Yusa'idu","Helps","مدد کرتا ہے"]],
 [[["لِمَاذَا الْعِلْمُ مُهِمٌّ؟","Limadhal-'ilmu muhimm?","Why is knowledge important?","علم کیوں اہم ہے؟"],["لِأَنَّهُ يُسَاعِدُ الْمُجْتَمَعَ","Li'annahu yusa'idul-mujtama'","Because it helps society","کیونکہ یہ معاشرے کی مدد کرتا ہے"]]],
 [["الْعِلْمُ مُهِمٌّ جِدًّا، لِأَنَّهُ يُسَاعِدُ الْإِنْسَانَ وَالْمُجْتَمَعَ عَلَى التَّقَدُّمِ.","Al-'ilmu muhimmun jiddan, li'annahu yusa'idul-insana wal-mujtama'a 'alat-taqaddum.","Knowledge is very important, because it helps people and society progress.","علم بہت اہم ہے، کیونکہ یہ انسان اور معاشرے کو ترقی میں مدد دیتا ہے۔"]]),
lvl("Suno aur asal matlab pakro.",
 [["أَعِدْ","A'id","Repeat","دہرائیں"],["مَاذَا تَقْصِدُ؟","Madha taqsid?","What do you mean?","آپ کا کیا مطلب ہے؟"],["أَقْصِدُ","Aqsidu","I mean","میرا مطلب ہے"],["سَمِعْتُ","Sami'tu","I heard","میں نے سنا"]],
 [[["مَاذَا تَقْصِدُ؟","Madha taqsid?","What do you mean?","آپ کا کیا مطلب ہے؟"],["أَقْصِدُ أَنَّ الْمَوْعِدَ غَدًا","Aqsidu annal-maw'ida ghadan","I mean the appointment is tomorrow","مطلب ملاقات کل ہے"]]]),
lvl("'Inna' aur 'kana' jumle ke aaraab badal dete hain.",
 [["إِنَّ","Inna","Indeed","بے شک"],["كَانَ","Kana","Was","تھا"],["لَيْسَ","Laysa","Is not","نہیں ہے"],["أَصْبَحَ","Asbaha","Became","ہو گیا"]],
 [[["هَلْ كَانَ الْجَوُّ حَارًّا؟","Hal kanal-jawwu harran?","Was the weather hot?","کیا موسم گرم تھا؟"],["لَا، كَانَ الْجَوُّ لَطِيفًا","La, kanal-jawwu latifan","No, the weather was pleasant","نہیں، موسم خوشگوار تھا"]]],
 [["إِنَّ اللَّهَ غَفُورٌ","Innallaha ghafurun","Indeed, Allah is Forgiving","بے شک اللہ بخشنے والا ہے"]],"Inna: ism par zabar. Kana: khabar par zabar."),
lvl("Rasmi mauqon ke jumle.",
 [["حَضْرَتُكَ","Hadratuka","You (respectful)","آپ (ادب سے)"],["يُشَرِّفُنِي","Yusharrifuni","I am honoured","میرے لیے اعزاز ہے"],["مَعَ خَالِصِ الشُّكْرِ","Ma'a khalisish-shukr","With sincere thanks","دلی شکریہ کے ساتھ"],["تَفَضَّلُوا بِالْجُلُوسِ","Tafaddalu bil-julus","Please be seated","تشریف رکھیے"]],
 [[["تَفَضَّلُوا بِالْجُلُوسِ","Tafaddalu bil-julus","Please be seated","تشریف رکھیے"],["شُكْرًا لَكُمْ","Shukran lakum","Thank you","آپ کا شکریہ"]]]),
lvl("Khabron mein aam alfaaz.",
 [["الْأَخْبَارُ","Al-akhbar","The news","خبریں"],["الْحُكُومَةُ","Al-hukumah","The government","حکومت"],["الِاقْتِصَادُ","Al-iqtisad","The economy","معیشت"],["الطَّقْسُ","At-taqs","The weather","موسم"]],
 [[["هَلْ سَمِعْتَ الْأَخْبَارَ؟","Hal sami'tal-akhbar?","Did you hear the news?","کیا خبریں سنیں؟"],["نَعَمْ، عَنِ الطَّقْسِ","Na'am, 'anit-taqs","Yes, about the weather","جی، موسم کے بارے میں"]]]),
lvl("'Ma'a anna', 'kay' aur 'law' se pecheeda jumle.",
 [["مَعَ أَنَّ","Ma'a anna","Although","اگرچہ"],["لِكَيْ","Likay","So that","تاکہ"],["لَوْ","Law","If (unreal)","اگر (کاش)"],["بَيْنَمَا","Baynama","While","جبکہ"]],
 [[["لِمَاذَا تَقْرَأُ كَثِيرًا؟","Limadha taqra'u kathiran?","Why do you read so much?","اتنا کیوں پڑھتے ہو؟"],["لِكَيْ أَتَعَلَّمَ","Likay ata'allam","So that I learn","تاکہ سیکھ سکوں"]]],
 [["خَرَجَ مَعَ أَنَّ الْمَطَرَ شَدِيدٌ","Kharaja ma'a annal-matara shadid","He went out although the rain was heavy","وہ باہر گیا حالانکہ بارش تیز تھی"]]),
lvl("Kahani parh kar sabaq samjho.",
 [["تَاجِرٌ","Tajirun","Merchant","تاجر"],["أَمِينٌ","Aminun","Honest","امانت دار"],["وَجَدَ","Wajada","He found","اسے ملا"],["أَعَادَ","A'ada","He returned","اس نے لوٹایا"]],
 [[["مَاذَا فَعَلَ التَّاجِرُ؟","Madha fa'alat-tajir?","What did the merchant do?","تاجر نے کیا کیا؟"],["أَعَادَ الْمَالَ إِلَى صَاحِبِهِ","A'adal-mala ila sahibih","He returned the money to its owner","اس نے مال مالک کو لوٹا دیا"]]],
 [["وَجَدَ تَاجِرٌ أَمِينٌ مَالًا، فَأَعَادَهُ إِلَى صَاحِبِهِ.","Wajada tajirun aminun malan, fa-a'adahu ila sahibih.","An honest merchant found money and returned it to its owner.","ایک امانت دار تاجر کو مال ملا تو اس نے مالک کو لوٹا دیا۔"]]),
lvl("Urdu aur English se Arabic mein soch kar tarjuma karo.",
 [["أُحِبُّ الْقِرَاءَةَ","Uhibbul-qira'ah","I love reading","مجھے پڑھنا پسند ہے"],["الْوَقْتُ ثَمِينٌ","Al-waqtu thamin","Time is precious","وقت قیمتی ہے"],["أَنَا مَشْغُولٌ الْآنَ","Ana mashghulunil-an","I am busy now","میں ابھی مصروف ہوں"],["سَأَتَّصِلُ بِكَ لَاحِقًا","Sa'attasilu bika lahiqan","I will call you later","میں بعد میں فون کروں گا"]],
 [[["هَلْ أَنْتَ فَارِغٌ؟","Hal anta farigh?","Are you free?","کیا آپ فارغ ہیں؟"],["أَنَا مَشْغُولٌ الْآنَ","Ana mashghulunil-an","I am busy now","میں ابھی مصروف ہوں"]]]),
];
L.push(review("World 9 ka imtihan: advanced Arabic.", L));

export default Object.fromEntries(L.map((l, i) => [81 + i, l]));