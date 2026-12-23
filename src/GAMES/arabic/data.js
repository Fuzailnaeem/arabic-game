import world1 from "./world1";
import world2 from "./world2";
import world3 from "./world3";
import world4 from "./world4";
import world5 from "./world5";
import world6 from "./world6";
import world7 from "./world7";
import world8 from "./world8";
import world9 from "./world9";
import world10 from "./world10";

export const WORLDS = [
  { id: 1, name: "Arabic First Steps", tagline: "Salam aur pehli baat-cheet", color: "#34d399", icon: "Sparkles" },
  { id: 2, name: "Arabic Alphabet", tagline: "Huroof, harakat aur parhna", color: "#fbbf24", icon: "BookOpen" },
  { id: 3, name: "Everyday Vocabulary", tagline: "Rozmarra ke alfaaz", color: "#38bdf8", icon: "Home" },
  { id: 4, name: "Daily Conversations", tagline: "Asli zindagi ki baat-cheet", color: "#fb7185", icon: "MessageCircle" },
  { id: 5, name: "Arabic Grammar Basics", tagline: "Qawaid ki buniyad", color: "#2dd4bf", icon: "Layers" },
  { id: 6, name: "Travel Arabic", tagline: "Safar ke liye Arabic", color: "#fb923c", icon: "Plane" },
  { id: 7, name: "Reading & Writing", tagline: "Parhna aur likhna", color: "#a3e635", icon: "Pencil" },
  { id: 8, name: "Intermediate Arabic", tagline: "Darmiyani level", color: "#22d3ee", icon: "TrendingUp" },
  { id: 9, name: "Advanced Arabic", tagline: "Ooncha level", color: "#f87171", icon: "Award" },
  { id: 10, name: "Arabic Mastery", tagline: "Mukammal maharat", color: "#facc15", icon: "Trophy" },
];

const TITLES = [
  // World 1
  "Assalamu Alaikum – Basic Salam",
  "Wa Alaikum Assalam – Replying to Salam",
  "Marhaba – Hello and Welcome",
  "Kayfa Haluk? – How Are You?",
  "Ana Bikhayr – I Am Fine",
  "Shukran – Thank You",
  "Afwan – You're Welcome",
  "Min Fadlik – Please",
  "Na'am and La – Yes and No",
  "First Conversation Challenge",
  // World 2 (titles world2.js ke content ke mutabiq)
  "Letters 1: Alif, Baa, Taa, Thaa",
  "Letters 2: Jeem, Haa, Khaa",
  "Letters 3: Daal, Dhaal, Raa, Zaay",
  "Letters 4: Seen, Sheen, Saad, Daad",
  "Letters 5: Taa, Zaa, Ayn, Ghayn",
  "Letters 6: Faa, Qaaf, Kaaf, Laam",
  "Letters 7: Meem, Noon, Haa, Waaw, Yaa",
  "Short Vowels: Fatha, Damma, Kasra",
  "Long Vowels, Sukoon, Shaddah and Tanween",
  "Alphabet Recognition Challenge",
  // World 3 (titles world3.js ke content ke mutabiq)
  "Family Members",
  "Numbers 1–5",
  "Numbers 6–10",
  "Colors",
  "Food and Drinks",
  "Home and Places",
  "Your Name and Where You Are From",
  "Time Words: Today and Tomorrow",
  "Asking Questions: What, Where, How Much",
  "Vocabulary Mastery Challenge",
  // World 4 (titles world4.js ke content ke mutabiq)
  "What Is Your Name?",
  "Where Are You From?",
  "Talking About Your Work",
  "Introducing Your Family",
  "Asking the Time",
  "Hungry and Thirsty",
  "Phone Conversations",
  "Do You Understand?",
  "Saying Goodbye",
  "Real-Life Conversation Challenge",
  // World 5 (titles world5.js ke content ke mutabiq)
  "The Article 'Al'",
  "Sun and Moon Letters",
  "Demonstratives: This and That",
  "Masculine and Feminine",
  "Arabic Pronouns",
  "My, Your, His, Her",
  "Prepositions of Place",
  "Question Words",
  "Present Tense",
  "Grammar Challenge",
  // World 6 (titles world6.js ke content ke mutabiq)
  "At the Airport",
  "Taxi and Transportation",
  "Hotel Conversations",
  "Asking for Directions",
  "Restaurant Conversations",
  "Shopping in Arabic",
  "At the Mosque",
  "Emergency Phrases",
  "When You Are Lost",
  "Travel Simulation Challenge",
  // World 7
  "Reading Short Words",
  "Reading Simple Sentences",
  "Writing Arabic Words",
  "Connecting Sentences",
  "Understanding Short Paragraphs",
  "Reading Dialogues",
  "Common Arabic Expressions",
  "Dictation Exercises",
  "Reading Comprehension",
  "Reading and Writing Challenge",
  // World 8
  "Advanced Vocabulary",
  "Complex Sentence Structures",
  "Past and Future Tense",
  "Verb Conjugation",
  "Prepositions",
  "Connectors and Conjunctions",
  "Describing People",
  "Expressing Feelings",
  "Expressing Opinions",
  "Intermediate Conversation Challenge",
  // World 9
  "Advanced Conversations",
  "Longer Arabic Paragraphs",
  "Understanding Spoken Arabic",
  "Advanced Grammar",
  "Formal Arabic Expressions",
  "News and General Vocabulary",
  "Complex Sentence Construction",
  "Story Comprehension",
  "Translation Exercises",
  "Advanced Arabic Challenge",
  // World 10 (titles world10.js ke content ke mutabiq)
  "Complete Conversation Simulation",
  "Native-Style Dialogues",
  "Advanced Listening Tests",
  "Advanced Reading Comprehension",
  "Writing Paragraphs",
  "Real-Life Scenario Simulations",
  "Translation Mastery",
  "Grammar Examination",
  "Final Speaking Challenge",
  "Arabic Master Certification",
];

// World 1, 2, 3 ki files mein levels 1 se 10 hote hain, is liye 2 aur 3 par offset lagta hai.
// World 4 se 10 ki files mein pehle se global ids hain (31..100), in par offset NAHI lagana.
const offset = (world, start) =>
  Object.fromEntries(Object.entries(world).map(([k, v]) => [Number(k) + start, v]));

const CONTENT = {
  ...world1,
  ...offset(world2, 10),
  ...offset(world3, 20),
  ...world4,
  ...world5,
  ...world6,
  ...world7,
  ...world8,
  ...world9,
  ...world10,
};

export const LEVELS = TITLES.map((title, i) => ({
  id: i + 1,
  world: Math.floor(i / 10) + 1,
  title,
  content: CONTENT[i + 1] || null,
}));

export const levelsOfWorld = (wid) => LEVELS.filter((l) => l.world === wid);
export const isCompleted = (p, id) => (p.levels[id]?.stars || 0) > 0;
export const isUnlocked = (p, id) => id === 1 || isCompleted(p, id - 1);

// "soon" = content abhi nahi bana, "done", "open" (khel sakte ho), "locked"
export const levelState = (p, lv) =>
  !lv.content ? "soon" : isCompleted(p, lv.id) ? "done" : isUnlocked(p, lv.id) ? "open" : "locked";

export const completedCount = (p) => LEVELS.filter((l) => isCompleted(p, l.id)).length;
export const totalStars = (p) =>
  Object.values(p.levels).reduce((sum, l) => sum + (l.stars || 0), 0);
export const worldDone = (p, wid) => levelsOfWorld(wid).every((l) => isCompleted(p, l.id));
export const worldCount = (p, wid) =>
  levelsOfWorld(wid).filter((l) => isCompleted(p, l.id)).length;

// Agla level jo abhi khelna hai (null = jitna content hai sab ho gaya)
export function nextLevelFor(p) {
  const lv = LEVELS.find((l) => !isCompleted(p, l.id));
  return lv && lv.content ? lv.id : null;
}

// Is level tak ke saare alfaaz (quiz ke ghalat options aur review ke liye)
export function itemsUpTo(levelId) {
  const seen = new Set();
  const out = [];
  for (const lv of LEVELS) {
    if (lv.id > levelId) break;
    if (!lv.content) continue;
    for (const it of lv.content.items) {
      if (seen.has(it.ar)) continue;
      seen.add(it.ar);
      out.push({ ...it, level: lv.id });
    }
  }
  return out;
}

// Jo levels pass ho chuke hain unke alfaaz (daily challenge ke liye)
export function learnedItems(p) {
  const seen = new Set();
  const out = [];
  for (const lv of LEVELS) {
    if (!lv.content || !isCompleted(p, lv.id)) continue;
    for (const it of lv.content.items) {
      if (seen.has(it.ar)) continue;
      seen.add(it.ar);
      out.push(it);
    }
  }
  return out;
}