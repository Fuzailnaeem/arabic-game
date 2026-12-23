// World 8 (levels 71-80)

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
lvl("Zyada bhaari alfaaz seekho.",
 [["تَجْرِبَةٌ","Tajribatun","Experience","تجربہ"],["مُسْتَقْبَلٌ","Mustaqbalun","Future","مستقبل"],["فُرْصَةٌ","Fursatun","Opportunity","موقع"],["مُشْكِلَةٌ","Mushkilatun","Problem","مسئلہ"]],
 [[["هَلْ عِنْدَكَ مُشْكِلَةٌ؟","Hal 'indaka mushkilah?","Do you have a problem?","کوئی مسئلہ ہے؟"],["لَا، كُلُّ شَيْءٍ بِخَيْرٍ","La, kullu shay'in bikhayr","No, everything is fine","نہیں، سب ٹھیک ہے"]]]),
lvl("'Alladhi' (jo) aur 'li-anna' (kyun ke) se lambe jumle banayein.",
 [["الَّذِي","Alladhi","Who / which (male)","جو (مذکر)"],["الَّتِي","Allati","Who / which (female)","جو (مؤنث)"],["لِأَنَّ","Li'anna","Because","کیونکہ"],["عِنْدَمَا","'Indama","When","جب"]],
 [[["لِمَاذَا تَدْرُسُ الْعَرَبِيَّةَ؟","Limadha tadrusul-'arabiyyah?","Why do you study Arabic?","عربی کیوں پڑھتے ہو؟"],["لِأَنَّهَا لُغَةُ الْقُرْآنِ","Li'annaha lughatul-Qur'an","Because it is the language of the Quran","کیونکہ یہ قرآن کی زبان ہے"]]]),
lvl("Maazi ke liye fe'l ka aakhir badalta hai, mustaqbil ke liye shuru mein 'sa' lagta hai.",
 [["ذَهَبْتُ","Dhahabtu","I went","میں گیا"],["سَأَذْهَبُ","Sa'adhhabu","I will go","میں جاؤں گا"],["أَمْسِ","Amsi","Yesterday","گزرا ہوا کل"],["غَدًا","Ghadan","Tomorrow","آنے والا کل"]],
 [[["أَيْنَ ذَهَبْتَ أَمْسِ؟","Ayna dhahabta amsi?","Where did you go yesterday?","کل کہاں گئے تھے؟"],["ذَهَبْتُ إِلَى السُّوقِ","Dhahabtu ilas-suq","I went to the market","میں بازار گیا تھا"]]],[],"سَـ ya سَوْفَ = mustaqbil."),
lvl("Ek fe'l, mukhtalif zameerein.",
 [["كَتَبْتُ","Katabtu","I wrote","میں نے لکھا"],["كَتَبْتَ","Katabta","You wrote","تم نے لکھا"],["كَتَبَتْ","Katabat","She wrote","اس (عورت) نے لکھا"],["كَتَبُوا","Katabu","They wrote","انہوں نے لکھا"]],
 [[["هَلْ كَتَبْتَ الدَّرْسَ؟","Hal katabtad-dars?","Did you write the lesson?","کیا تم نے سبق لکھا؟"],["نَعَمْ، كَتَبْتُهُ","Na'am, katabtuhu","Yes, I wrote it","جی، میں نے لکھ لیا"]]]),
lvl("Huroof-e-jar: min, ila, 'an, ma'a, bi.",
 [["مِنْ","Min","From","سے"],["إِلَى","Ila","To","تک"],["عَنْ","'An","About","کے بارے میں"],["مَعَ","Ma'a","With","کے ساتھ"]],
 [[["مَعَ مَنْ تَسْكُنُ؟","Ma'a man taskunu?","Who do you live with?","کس کے ساتھ رہتے ہو؟"],["أَسْكُنُ مَعَ أُسْرَتِي","Askunu ma'a usrati","I live with my family","اپنے گھر والوں کے ساتھ"]]]),
lvl("Baat ko jorne wale alfaaz.",
 [["لِذَلِكَ","Lidhalika","Therefore","اس لیے"],["إِذَا","Idha","If / when","اگر"],["حَتَّى","Hatta","Until","یہاں تک کہ"],["بَعْدَ ذَلِكَ","Ba'da dhalik","After that","اس کے بعد"]],
 [[["مَاذَا تَفْعَلُ إِذَا تَعِبْتَ؟","Madha taf'alu idha ta'ibt?","What do you do if you are tired?","تھک جاؤ تو کیا کرتے ہو؟"],["أَنَامُ قَلِيلًا","Anamu qalilan","I sleep a little","تھوڑا سو جاتا ہوں"]]],
 [["أَنَا مَرِيضٌ، لِذَلِكَ لَنْ أَذْهَبَ","Ana marid, lidhalika lan adhhab","I am sick, so I will not go","میں بیمار ہوں، اس لیے نہیں جاؤں گا"]]),
lvl("Kisi shakhs ka huliya aur akhlaq bayan karo.",
 [["طَوِيلٌ","Tawilun","Tall","لمبا"],["قَصِيرٌ","Qasirun","Short","چھوٹے قد کا"],["كَرِيمٌ","Karimun","Generous","سخی"],["ذَكِيٌّ","Dhakiyyun","Intelligent","ذہین"]],
 [[["كَيْفَ صَدِيقُكَ؟","Kayfa sadiquka?","What is your friend like?","تمہارا دوست کیسا ہے؟"],["هُوَ طَوِيلٌ وَذَكِيٌّ","Huwa tawilun wa dhakiyy","He is tall and intelligent","وہ لمبا اور ذہین ہے"]]]),
lvl("Apne ehsasaat ka izhar.",
 [["أَنَا سَعِيدٌ","Ana sa'id","I am happy","میں خوش ہوں"],["أَنَا حَزِينٌ","Ana hazin","I am sad","میں اداس ہوں"],["أَنَا مُتْعَبٌ","Ana mut'ab","I am tired","میں تھکا ہوا ہوں"],["أَنَا قَلِقٌ","Ana qaliq","I am worried","میں فکرمند ہوں"]],
 [[["لِمَاذَا أَنْتَ سَعِيدٌ؟","Limadha anta sa'id?","Why are you happy?","خوش کیوں ہو؟"],["لِأَنَّنِي نَجَحْتُ","Li'annani najaht","Because I passed","کیونکہ میں پاس ہو گیا"]]]),
lvl("Apni raaye dena.",
 [["أَظُنُّ","Azunnu","I think","میرا خیال ہے"],["فِي رَأْيِي","Fi ra'yi","In my opinion","میری رائے میں"],["أُوَافِقُ","Uwafiqu","I agree","میں متفق ہوں"],["لَا أُوَافِقُ","La uwafiqu","I disagree","میں متفق نہیں"]],
 [[["مَا رَأْيُكَ؟","Ma ra'yuka?","What is your opinion?","تمہاری کیا رائے ہے؟"],["أَظُنُّ أَنَّهُ جَيِّدٌ","Azunnu annahu jayyid","I think it is good","میرا خیال ہے یہ اچھا ہے"]]]),
];
L.push(review("World 8 ka imtihan: darmiyani guftagu.", L));

export default Object.fromEntries(L.map((l, i) => [71 + i, l]));