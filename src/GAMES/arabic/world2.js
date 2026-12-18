// World 2: Arabic Alphabet (10 levels)
// Format world1.js jaisa hi hai: intro, tip, items, examples, dialogue

const L1 = {
  intro:
    "Arabic mein 28 huroof (letters) hain. Aaj hum pehle 4 seekhte hain: Alif, Ba, Ta, Tha. Ba, Ta aur Tha ki shakal ek jaisi hai, bas nuqton ka farq hai.",
  tip: "Ba ke neeche 1 nuqta, Ta ke upar 2 nuqte, Tha ke upar 3 nuqte. Nuqte gin kar pehchano.",
  items: [
    { ar: "ا", tr: "Alif", en: "Alif (long 'aa')", ur: "الف", note: "Lambi 'aa' ki awaaz. Yeh agle harf se nahi judta." },
    { ar: "ب", tr: "Ba", en: "Ba ('b')", ur: "با", note: "Neeche ek nuqta." },
    { ar: "ت", tr: "Ta", en: "Ta ('t')", ur: "تا", note: "Upar do nuqte." },
    { ar: "ث", tr: "Tha", en: "Tha ('th' as in think)", ur: "ثا", note: "Upar teen nuqte. Urdu ke 'ث' jaisa, par zubaan daanton ke beech aati hai." },
  ],
  examples: [
    { ar: "ب ت ث", tr: "Ba Ta Tha", en: "Ba, Ta, Tha", ur: "با، تا، ثا" },
  ],
};

const L2 = {
  intro:
    "Ab teen aur huroof: Jim, Ha, Kha. Teeno ki bunyadi shakal ek hai, farq nuqte ka hai: Jim ke neeche nuqta, Ha mein koi nahi, Kha ke upar nuqta.",
  tip: "'ح' (Ha) gale ke beech se nikalti hai, 'ه' (Ha) se alag hai. Yeh 'ح' ki awaaz Arabic ki khaas awaaz hai.",
  items: [
    { ar: "ج", tr: "Jim", en: "Jim ('j')", ur: "جیم", note: "Neeche ek nuqta." },
    { ar: "ح", tr: "Ha", en: "Ha (breathy 'h' from the throat)", ur: "حا", note: "Koi nuqta nahi. Gale se halki saans ke saath." },
    { ar: "خ", tr: "Kha", en: "Kha ('kh')", ur: "خا", note: "Upar ek nuqta. Urdu ke 'خ' jaisa." },
  ],
  examples: [
    { ar: "ج ح خ", tr: "Jim Ha Kha", en: "Jim, Ha, Kha", ur: "جیم، حا، خا" },
  ],
};

const L3 = {
  intro:
    "Yeh chaar huroof Dal, Dhal, Ra, Zay hain. Inki khaasiyat hai ke yeh agle harf se judte nahi, isliye in ke baad naya harf alag se shuru hota hai.",
  tip: "Dal aur Dhal ki shakal ek hai, Dhal ke upar nuqta hai. Ra aur Zay ek jaise hain, Zay ke upar nuqta hai.",
  items: [
    { ar: "د", tr: "Dal", en: "Dal ('d')", ur: "دال" },
    { ar: "ذ", tr: "Dhal", en: "Dhal ('dh' as in 'this')", ur: "ذال", note: "Dal ke upar ek nuqta." },
    { ar: "ر", tr: "Ra", en: "Ra ('r')", ur: "را" },
    { ar: "ز", tr: "Zay", en: "Zay ('z')", ur: "زا", note: "Ra ke upar ek nuqta." },
  ],
  examples: [
    { ar: "د ذ ر ز", tr: "Dal Dhal Ra Zay", en: "Dal, Dhal, Ra, Zay", ur: "دال، ذال، را، زا" },
  ],
};

const L4 = {
  intro:
    "Ab Sin, Shin, Sad, Dad. Sin aur Shin halke huroof hain. Sad aur Dad 'bhaari' (moti awaaz wale) huroof hain, jin mein zubaan thodi peechay hoti hai.",
  tip: "Shin = Sin + 3 nuqte upar. Dad = Sad + 1 nuqta upar. Arabic ko 'lughatul Dad' (Dad ki zubaan) bhi kehte hain.",
  items: [
    { ar: "س", tr: "Sin", en: "Sin ('s')", ur: "سین" },
    { ar: "ش", tr: "Shin", en: "Shin ('sh')", ur: "شین", note: "Teen nuqte upar." },
    { ar: "ص", tr: "Sad", en: "Sad (heavy 's')", ur: "صاد", note: "Urdu ke 'ص' jaisa, moti awaaz." },
    { ar: "ض", tr: "Dad", en: "Dad (heavy 'd')", ur: "ضاد", note: "Sad ke upar ek nuqta. Arabic ka khaas harf." },
  ],
  examples: [
    { ar: "س ش ص ض", tr: "Sin Shin Sad Dad", en: "Sin, Shin, Sad, Dad", ur: "سین، شین، صاد، ضاد" },
  ],
};

const L5 = {
  intro:
    "Yeh chaar huroof hain: Ta (bhaari), Zha (bhaari), Ayn aur Ghayn. 'ع' (Ayn) Arabic ka sab se mashhoor khaas harf hai, jis ki awaaz gale ke andar se nikalti hai.",
  tip: "'ط' aur 'ظ' ki shakal ek hai, 'ظ' ke upar nuqta hai. 'ع' aur 'غ' ek hain, 'غ' ke upar nuqta hai.",
  items: [
    { ar: "ط", tr: "Ta", en: "Ta (heavy 't')", ur: "طا", note: "Moti 't' ki awaaz, ت se alag." },
    { ar: "ظ", tr: "Zha", en: "Zha (heavy 'z')", ur: "ظا", note: "Ta ke upar ek nuqta." },
    { ar: "ع", tr: "Ayn", en: "Ayn (deep throat sound)", ur: "عین", note: "Gale ko dabate hue awaaz nikaalo." },
    { ar: "غ", tr: "Ghayn", en: "Ghayn ('gh')", ur: "غین", note: "Ayn ke upar ek nuqta. Urdu ke 'غ' jaisa." },
  ],
  examples: [
    { ar: "ط ظ ع غ", tr: "Ta Zha Ayn Ghayn", en: "Ta, Zha, Ayn, Ghayn", ur: "طا، ظا، عین، غین" },
  ],
};

const L6 = {
  intro:
    "Is level mein Fa, Qaf, Kaf, Lam hain. 'ق' (Qaf) gale ke bohat andar se nikalta hai, jab ke 'ك' (Kaf) halka 'k' hai.",
  tip: "Fa ke upar 1 nuqta, Qaf ke upar 2 nuqte. Kaf par chhota sa 'hamza' jaisa nishan hota hai.",
  items: [
    { ar: "ف", tr: "Fa", en: "Fa ('f')", ur: "فا", note: "Upar ek nuqta." },
    { ar: "ق", tr: "Qaf", en: "Qaf (deep 'q')", ur: "قاف", note: "Upar do nuqte. Gale ke andar se." },
    { ar: "ك", tr: "Kaf", en: "Kaf ('k')", ur: "کاف", note: "Halki 'k' ki awaaz." },
    { ar: "ل", tr: "Lam", en: "Lam ('l')", ur: "لام" },
  ],
  examples: [
    { ar: "ف ق ك ل", tr: "Fa Qaf Kaf Lam", en: "Fa, Qaf, Kaf, Lam", ur: "فا، قاف، کاف، لام" },
  ],
};

const L7 = {
  intro:
    "Aakhri paanch huroof: Mim, Nun, Ha, Waw, Ya. Ab aap ne Arabic ke saare 28 huroof dekh liye. Waw aur Ya kabhi 'vowel' (lambi awaaz) ka kaam bhi karte hain.",
  tip: "'و' ki awaaz 'w' ya lambi 'oo' ho sakti hai. 'ي' ki awaaz 'y' ya lambi 'ee' ho sakti hai.",
  items: [
    { ar: "م", tr: "Mim", en: "Mim ('m')", ur: "میم" },
    { ar: "ن", tr: "Nun", en: "Nun ('n')", ur: "نون", note: "Upar ek nuqta." },
    { ar: "ه", tr: "Ha", en: "Ha (light 'h')", ur: "ہا", note: "Halki 'h', ح se alag." },
    { ar: "و", tr: "Waw", en: "Waw ('w' / long 'oo')", ur: "واؤ" },
    { ar: "ي", tr: "Ya", en: "Ya ('y' / long 'ee')", ur: "یا", note: "Neeche do nuqte." },
  ],
  examples: [
    { ar: "م ن ه و ي", tr: "Mim Nun Ha Waw Ya", en: "Mim, Nun, Ha, Waw, Ya", ur: "میم، نون، ہا، واؤ، یا" },
  ],
};

const L8 = {
  intro:
    "Huroof ke upar ya neeche chhote nishaan lagte hain jinhein harakat kehte hain. Teen buniyadi harakat hain: Fatha (zabar), Damma (pesh), Kasra (zer). Inhi se pata chalta hai harf kaise parhna hai.",
  tip: "Fatha upar chhoti lakeer 'ـَ' (a), Damma upar chhota 'و' 'ـُ' (u), Kasra neeche chhoti lakeer 'ـِ' (i).",
  items: [
    { ar: "بَ", tr: "Ba", en: "Ba (fatha, 'a')", ur: "بَ (زبر)", note: "Upar tirchi lakeer." },
    { ar: "بُ", tr: "Bu", en: "Bu (damma, 'u')", ur: "بُ (پیش)", note: "Upar chhota 'waw' jaisa nishan." },
    { ar: "بِ", tr: "Bi", en: "Bi (kasra, 'i')", ur: "بِ (زیر)", note: "Neeche tirchi lakeer." },
    { ar: "كَتَبَ", tr: "Kataba", en: "He wrote", ur: "اس نے لکھا", note: "Teeno huroof par fatha." },
  ],
  examples: [
    { ar: "بَ بُ بِ", tr: "Ba Bu Bi", en: "Ba, Bu, Bi", ur: "با، بُ، بِ" },
  ],
};

const L9 = {
  intro:
    "Lambi awaaz (madd) aur khaas nishaan: Alif, Waw, Ya harakat ke saath lambi awaaz banate hain. Phir Sukun (ruka hua harf), Shadda (double harf), aur Tanween (an/un/in) hain.",
  tip: "Fatha + Alif = 'aa', Damma + Waw = 'oo', Kasra + Ya = 'ee'. Sukun = koi harkat nahi. Shadda = harf do baar.",
  items: [
    { ar: "بَا", tr: "Baa", en: "Baa (long 'aa')", ur: "بَا (لمبی آ)" },
    { ar: "بُو", tr: "Boo", en: "Boo (long 'oo')", ur: "بُو (لمبی او)" },
    { ar: "بِي", tr: "Bee", en: "Bee (long 'ee')", ur: "بِي (لمبی ای)" },
    { ar: "أَبْ", tr: "Ab", en: "Ab (sukun on Ba)", ur: "اَب (سکون کے ساتھ)", note: "Sukun 'ـْ' ka matlab harf par koi harkat nahi." },
    { ar: "رَبَّ", tr: "Rabba", en: "Rabba (shadda on Ba)", ur: "رَبَّ (شدّ کے ساتھ)", note: "Shadda 'ـّ' se Ba do baar parha jata hai." },
    { ar: "كِتَابًا", tr: "Kitaban", en: "A book (tanween fatha)", ur: "ایک کتاب (تنوین)", note: "Tanween se akhir mein 'an' ki awaaz aati hai." },
  ],
  examples: [
    { ar: "بَا بُو بِي", tr: "Baa Boo Bee", en: "Baa, Boo, Bee", ur: "با، بو، بی" },
  ],
};

const L10 = {
  intro:
    "Ab tak jo huroof aur harakat seekhe, unhein jod kar asli alfaaz parho. Yeh World 2 ka aakhri imtihan hai. Har lafz ko huroof mein tod kar phir jod kar parho.",
  tip: "Alfaaz ko dayen se bayen (right to left) parho aur harakat ka dhyan rakho.",
  items: [
    { ar: "كِتَاب", tr: "Kitab", en: "Book", ur: "کتاب" },
    { ar: "بَاب", tr: "Bab", en: "Door", ur: "دروازہ" },
    { ar: "قَلَم", tr: "Qalam", en: "Pen", ur: "قلم" },
    { ar: "مَاء", tr: "Maa", en: "Water", ur: "پانی" },
    { ar: "بَيْت", tr: "Bayt", en: "House", ur: "گھر" },
    { ar: "شَمْس", tr: "Shams", en: "Sun", ur: "سورج" },
    { ar: "قَمَر", tr: "Qamar", en: "Moon", ur: "چاند" },
    { ar: "نُور", tr: "Nur", en: "Light", ur: "روشنی" },
  ],
  examples: [
    { ar: "الشَّمْسُ وَالْقَمَرُ", tr: "Ash-shamsu wal-qamar", en: "The sun and the moon", ur: "سورج اور چاند" },
  ],
};

export default { 1: L1, 2: L2, 3: L3, 4: L4, 5: L5, 6: L6, 7: L7, 8: L8, 9: L9, 10: L10 };