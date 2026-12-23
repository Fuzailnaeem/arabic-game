# Arabic Learning Game

A React game for learning Arabic, with lessons, quizzes, daily challenges and a vocabulary trainer. The interface is in Roman Urdu, and vocabulary includes Arabic, transliteration, English and Urdu.

## Features

- **World map:** 10 worlds with 10 levels each. Levels unlock in order.
- **Levels:** lesson, practice, then quiz.
- **Daily challenge:** questions built from the levels you have passed.
- **Vocabulary:** 83 words in 12 categories, with spaced repetition.
- **Rewards:** XP, coins, stars, badges, streaks and themes.
- **Stats and profile:** track progress, buy and equip themes, or reset.

## Worlds

| # | World | Focus |
|---|-------|-------|
| 1 | Arabic First Steps | Greetings and first conversations |
| 2 | Arabic Alphabet | Letters, vowel marks and reading |
| 3 | Everyday Vocabulary | Common words |
| 4 | Daily Conversations | Real-life talk |
| 5 | Arabic Grammar Basics | Grammar foundations |
| 6 | Travel Arabic | Arabic for travel |
| 7 | Reading & Writing | Reading and writing |
| 8 | Intermediate Arabic | Intermediate level |
| 9 | Advanced Arabic | Advanced level |
| 10 | Arabic Mastery | Full mastery |

## Usage

`ArabicGame` is a component meant to be mounted inside a host app (a "hub"):

```jsx
import ArabicGame from "./ArabicGame";

<ArabicGame
  storageKey="arabic-progress"
  playerName="Ali"
  onExit={() => goToHub()}
/>
```

| Prop | Purpose |
|------|---------|
| `storageKey` | Key under which progress is saved |
| `playerName` | Name shown in the game |
| `onExit` | Called when the player goes back to the hub |

Requires `react` and `lucide-react`.

## Project structure

| File | Role |
|------|------|
| `ArabicGame.jsx` | Main component: screens, navigation, promo codes |
| `data.js` | Worlds, level titles, unlock logic |
| `world1.js` to `world10.js` | Lesson content |
| `vocabData.js` | Vocabulary words and categories |
| `vocabEngine.js` | Spaced repetition, daily goals, question builder |
| `quiz.js`, `Quiz.jsx` | Question generation and quiz screen |
| `rewards.js` | XP, coins, themes, achievements |
| `useProgress.js` | Saving and loading progress |
| `speech.js` | Arabic text-to-speech |
| `Lesson`, `Screens`, `VocabScreens` | UI screens |
| `arabic.css`, `vocab.css`, `arabic-shell.css` | Styles |

## Vocabulary trainer

### Modes

| Mode | What you do |
|------|-------------|
| Learn Words | Study flashcards (up to 10) |
| Match the Meaning | Pair Arabic words with meanings |
| Guess the Word | See English, pick the Arabic |
| Listen & Identify | Hear a word, pick it (needs an Arabic voice on the device) |
| Complete the Word | Fill in a missing letter |
| Recall Challenge | Recall the meaning and mark yourself |
| Review Words | Mixed questions on words that are due |

### Spaced repetition

Words move through Leitner boxes 0 to 5.

| Box | 0 | 1 | 2 | 3 | 4 | 5 |
|-----|---|---|---|---|---|---|
| Next review (days) | 0 | 1 | 3 | 7 | 14 | 30 |

- A correct answer moves the word up one box.
- A wrong answer makes it due immediately. From box 3 or higher it drops two boxes, otherwise it returns to box 0.
- A word is **mastered** at box 4 or higher.
- A word is **difficult** when it has at least 2 wrong answers and wrong answers are not fewer than correct ones.

### Daily goals

| Goal | XP | Coins |
|------|----|-------|
| Learn 10 new words | 30 | 15 |
| Revise 5 learned words | 20 | 10 |
| Complete a matching challenge | 15 | 5 |
| Get 8 correct vocabulary answers | 25 | 10 |
| Listen to 5 words | 15 | 5 |

## Adding content

### A vocabulary word

Add one line to a category's `words` list in `vocabData.js`:

```js
[slug, arabic, transliteration, english, urdu, exampleArabic, exampleEnglish, difficulty]
```

Difficulty is 1 (easy) to 3 (hard). The slug must be unique within its category. **Never change an existing slug**, because saved progress depends on it.

### Level content

- `world1.js` to `world3.js` number their levels 1 to 10. `data.js` offsets worlds 2 and 3.
- `world4.js` to `world10.js` use global level numbers (31 to 100).
- A level without content is marked "soon".
- Level titles live in the `TITLES` array in `data.js`.

## Promo codes

| Code | Effect |
|------|--------|
| `WORLD2` | Completes World 1 and masters the everyday, greetings and family words |
| `UNLOCKALL` | Completes all levels that have content, in order |

Each code works once per saved progress. They are stored in the client code, so anyone who reads the source can find them.