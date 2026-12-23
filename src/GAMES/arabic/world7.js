// World 7 (levels 61-70)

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
lvl("Chhote alfaaz harf ba harf parho, phir jor kar bolo.",
 [["بَابٌ","Babun","Door","دروازہ"],["دَرْسٌ","Darsun","Lesson","سبق"],["وَلَدٌ","Waladun","Boy","لڑکا"],["بِنْتٌ","Bintun","Girl","لڑکی"]],
 [[["مَا هَذَا؟","Ma hadha?","What is this?","یہ کیا ہے؟"],["هَذَا بَابٌ","Hadha babun","This is a door","یہ دروازہ ہے"]]],[],"Pehle harakat dekho, phir harf."),
lvl("Ab poore chhote jumle parho.",
 [["الْوَلَدُ صَغِيرٌ","Al-waladu saghirun","The boy is small","لڑکا چھوٹا ہے"],["الْبَيْتُ كَبِيرٌ","Al-baytu kabirun","The house is big","گھر بڑا ہے"],["الْمَاءُ بَارِدٌ","Al-ma'u baridun","The water is cold","پانی ٹھنڈا ہے"],["الْيَوْمُ جَمِيلٌ","Al-yawmu jamilun","The day is beautiful","دن خوبصورت ہے"]],
 [[["هَلِ الْبَيْتُ صَغِيرٌ؟","Halil-baytu saghir?","Is the house small?","کیا گھر چھوٹا ہے؟"],["لَا، الْبَيْتُ كَبِيرٌ","La, al-baytu kabir","No, the house is big","نہیں، گھر بڑا ہے"]]]),
lvl("Likhte waqt harf jurte hain aur un ki shakal badalti hai.",
 [["كَتَبَ","Kataba","He wrote","اس نے لکھا"],["قَلَمٌ","Qalamun","Pen","قلم"],["وَرَقَةٌ","Waraqatun","Paper","کاغذ"],["دَفْتَرٌ","Daftarun","Notebook","کاپی"]],
 [[["بِمَاذَا تَكْتُبُ؟","Bimadha taktubu?","What do you write with?","تم کس سے لکھتے ہو؟"],["أَكْتُبُ بِالْقَلَمِ","Aktubu bil-qalam","I write with a pen","میں قلم سے لکھتا ہوں"]]],[],"ا، د، ذ، ر، ز، و apne baad wale harf se nahi jurte."),
lvl("Do jumlon ko 'wa', 'thumma' aur 'lakin' se jorein.",
 [["ثُمَّ","Thumma","Then","پھر"],["لَكِنْ","Lakin","But","لیکن"],["أَوْ","Aw","Or","یا"],["أَيْضًا","Aydan","Also","بھی"]],
 [[["هَلْ تُرِيدُ شَايًا أَوْ مَاءً؟","Hal turidu shayan aw ma'an?","Do you want tea or water?","چائے چاہیے یا پانی؟"],["أُرِيدُ مَاءً","Uridu ma'an","I want water","مجھے پانی چاہیے"]]],
 [["قَرَأْتُ ثُمَّ نِمْتُ","Qara'tu thumma nimtu","I read, then I slept","میں نے پڑھا پھر سو گیا"]]),
lvl("Chhota paragraph parh kar matlab samjho.",
 [["مَدْرَسَةٌ","Madrasatun","School","اسکول"],["صَبَاحًا","Sabahan","In the morning","صبح کو"],["صَدِيقٌ","Sadiqun","Friend","دوست"],["يَلْعَبُ","Yal'abu","He plays","وہ کھیلتا ہے"]],
 [[["مَتَى يَذْهَبُ عَلِيٌّ؟","Mata yadhhabu Aliyy?","When does Ali go?","علی کب جاتا ہے؟"],["يَذْهَبُ صَبَاحًا","Yadhhabu sabahan","He goes in the morning","وہ صبح جاتا ہے"]]],
 [["عَلِيٌّ طَالِبٌ. يَذْهَبُ إِلَى الْمَدْرَسَةِ صَبَاحًا. يَلْعَبُ مَعَ صَدِيقِهِ.","Aliyyun talib. Yadhhabu ilal-madrasati sabahan. Yal'abu ma'a sadiqih.","Ali is a student. He goes to school in the morning. He plays with his friend.","علی طالب علم ہے۔ وہ صبح اسکول جاتا ہے۔ وہ اپنے دوست کے ساتھ کھیلتا ہے۔"]]),
lvl("Do logon ki guftagu parho.",
 [["أَيْنَ تَذْهَبُ؟","Ayna tadhhabu?","Where are you going?","کہاں جا رہے ہو؟"],["إِلَى السُّوقِ","Ilas-suq","To the market","بازار"],["مَاذَا تَشْتَرِي؟","Madha tashtari?","What are you buying?","کیا خریدو گے؟"],["أَشْتَرِي فَاكِهَةً","Ashtari fakihatan","I am buying fruit","میں پھل خرید رہا ہوں"]],
 [[["أَيْنَ تَذْهَبُ؟","Ayna tadhhabu?","Where are you going?","کہاں جا رہے ہو؟"],["إِلَى السُّوقِ","Ilas-suq","To the market","بازار"]],[["مَاذَا تَشْتَرِي؟","Madha tashtari?","What are you buying?","کیا خریدو گے؟"],["أَشْتَرِي فَاكِهَةً","Ashtari fakihatan","I am buying fruit","میں پھل خرید رہا ہوں"]]]),
lvl("Roz bole jane wale muhawre.",
 [["مَا شَاءَ اللَّهُ","Ma sha' Allah","As Allah willed","ماشاء اللہ"],["مَبْرُوكٌ","Mabruk","Congratulations","مبارک ہو"],["بِالتَّوْفِيقِ","Bit-tawfiq","Good luck","اللہ کامیابی دے"],["لَا بَأْسَ","La ba's","No problem","کوئی بات نہیں"]],
 [[["نَجَحْتُ فِي الِامْتِحَانِ","Najahtu fil-imtihan","I passed the exam","میں امتحان میں پاس ہو گیا"],["مَبْرُوكٌ","Mabruk","Congratulations","مبارک ہو"]]]),
lvl("Imla: suno aur dhyan se likho. Milte julte huroof par nazar rakho.",
 [["قَلْبٌ","Qalbun","Heart","دل"],["كَلْبٌ","Kalbun","Dog","کتا"],["سَيْفٌ","Sayfun","Sword","تلوار"],["صَيْفٌ","Sayfun","Summer","گرمی"]],
 [[["كَيْفَ تَكْتُبُ «قَلْبٌ»؟","Kayfa taktubu 'qalb'?","How do you write 'qalb'?","'قلب' کیسے لکھتے ہو؟"],["بِالْقَافِ","Bil-qaf","With Qaaf","قاف سے"]]],[],"س halka, ص bhaari. ك halka, ق halaq se."),
lvl("Kahani parho aur sawal ka jawab do.",
 [["حَدِيقَةٌ","Hadiqatun","Garden","باغ"],["شَجَرَةٌ","Shajaratun","Tree","درخت"],["زَهْرَةٌ","Zahratun","Flower","پھول"],["جَلَسَ","Jalasa","He sat","وہ بیٹھا"]],
 [[["أَيْنَ جَلَسَ أَحْمَدُ؟","Ayna jalasa Ahmad?","Where did Ahmad sit?","احمد کہاں بیٹھا؟"],["تَحْتَ الشَّجَرَةِ","Tahtash-shajarah","Under the tree","درخت کے نیچے"]]],
 [["ذَهَبَ أَحْمَدُ إِلَى الْحَدِيقَةِ وَجَلَسَ تَحْتَ الشَّجَرَةِ.","Dhahaba Ahmadu ilal-hadiqati wa jalasa tahtash-shajarah.","Ahmad went to the garden and sat under the tree.","احمد باغ گیا اور درخت کے نیچے بیٹھا۔"]]),
];
L.push(review("World 7 ka imtihan: parhna aur likhna.", L));

export default Object.fromEntries(L.map((l, i) => [61 + i, l]));