// More grade 3 English (Pre-A1, "Pre-foundation"), from the curriculum gap map:
//  - rhymes / word families (phonemic awareness: "words that rhyme: cat, hat")
//  - sight words (high-frequency words read as a whole: the, is, you, can…)
//  - numbers by ear ("Can recognize numbers… delivered slowly and clearly")
//  - days of the week by ear ("…dates and days of the week")
import { shuffle } from '../../engine/random.js';

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ---- 1. Rhymes: "Which word rhymes with cat?" ----
// Families of picturable rhyming words (emojis that render on Android and Windows 10)
const RHYME_FAMILIES = [
  [['cat', '🐱'], ['hat', '🎩'], ['bat', '🦇']],
  [['goat', '🐐'], ['boat', '⛵'], ['coat', '🧥']],
  [['bee', '🐝'], ['tree', '🌳'], ['key', '🔑']],
  [['car', '🚗'], ['star', '⭐']],
  [['mouse', '🐭'], ['house', '🏠']],
  [['snake', '🐍'], ['cake', '🎂']],
  [['moon', '🌙'], ['spoon', '🥄']],
  [['clock', '⏰'], ['sock', '🧦']],
  [['bear', '🐻'], ['pear', '🍐']],
  [['dog', '🐶'], ['frog', '🐸']],
  [['ring', '💍'], ['king', '🤴']],
  [['fish', '🐟'], ['dish', '🍽️']]
];

export function generateEnglishRhyme() {
  const famIndex = Math.floor(Math.random() * RHYME_FAMILIES.length);
  const [target, rhyme] = shuffle(RHYME_FAMILIES[famIndex]);
  const others = shuffle(RHYME_FAMILIES.filter((_, i) => i !== famIndex)).slice(0, 2).map(f => pickRandom(f));
  return {
    id: `eng_g3_rhyme_${target[0]}_${rhyme[0]}`,
    category: 'english',
    type: 'image_word_match',
    showOptionLabels: true,
    title: 'Rhymes (מילים מתחרזות)',
    instructionHebrew: 'איזו מילה מתחרזת עם המילה שלמעלה? (נשמעת דומה בסוף)',
    instructionEnglish: `Which word rhymes with ${target[0]}?`,
    targetWordVocalized: `${target[1]} ${target[0]}`,
    soundCue: `Which word rhymes with ${target[0]}?`,
    lang: 'en-US',
    correctOptionId: rhyme[0],
    feedbackNote: `${target[1]} ${target[0]} – ${rhyme[1]} ${rhyme[0]}`,
    options: shuffle([rhyme, ...others]).map(([w, e]) => ({ id: w, emoji: e, label: w }))
  };
}

// ---- 2. Sight words: hear the word, find it among look-alikes ----
const SIGHT_SETS = [
  ['the', 'they', 'then'], ['is', 'it', 'in'], ['and', 'an', 'am'], ['you', 'your', 'yes'],
  ['he', 'she', 'we'], ['my', 'me', 'by'], ['was', 'saw', 'has'], ['what', 'that', 'want'],
  ['have', 'has', 'had'], ['like', 'look', 'lake'], ['can', 'cat', 'car'], ['this', 'his', 'the'],
  ['go', 'no', 'so'], ['come', 'some', 'came'], ['here', 'there', 'her'], ['are', 'ate', 'art'],
  ['said', 'sad', 'sand'], ['where', 'were', 'when']
];

export function generateSightWord() {
  const set = pickRandom(SIGHT_SETS);
  const target = set[0];
  return {
    id: `eng_g3_sight_${target}`,
    category: 'english',
    type: 'image_word_match',
    showOptionLabels: true,
    bigLabels: true,
    title: 'Sight Words (מילים שכיחות)',
    instructionHebrew: 'הקשיבו למילה ובחרו איך כותבים אותה:',
    instructionEnglish: 'Listen and choose the word:',
    targetWordVocalized: '👂 ?',
    soundCue: target,
    autoSpeak: true,
    lang: 'en-US',
    correctOptionId: target,
    revealWord: target,
    feedbackNote: `<span dir="ltr">${target}</span>`,
    options: shuffle(set).map(w => ({ id: w, emoji: '', label: w }))
  };
}

// ---- 3. Numbers by ear: "fifteen" → 15 (the traps: 50 and 16, the teen/ten mix-up) ----
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
export const numberWord = (n) => n < 20 ? ONES[n] : n === 100 ? 'one hundred' : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');

export function generateNumberByEar() {
  let n;
  const kind = Math.random();
  if (kind < 0.45) n = 13 + Math.floor(Math.random() * 7); // 13–19, mixed up with 30–90
  else if (kind < 0.7) n = 3 + Math.floor(Math.random() * 7) * 10; // 30–90
  else n = 1 + Math.floor(Math.random() * 99);
  const traps = [];
  if (n >= 13 && n <= 19) traps.push((n - 10) * 10); // fifteen ↔ fifty
  if (n >= 30 && n % 10 === 0) traps.push(n / 10 + 10); // fifty ↔ fifteen
  traps.push(n + 1, n - 1, n + 10);
  const wrong = [...new Set(traps)].filter(v => v > 0 && v <= 100 && v !== n).slice(0, 2);
  return {
    id: `eng_g3_num_${n}`,
    category: 'english',
    type: 'image_word_match',
    title: 'Numbers (מספרים באנגלית)',
    instructionHebrew: 'הקשיבו למספר באנגלית ובחרו אותו:',
    instructionEnglish: 'Listen and choose the number:',
    targetWordVocalized: '👂 ?',
    soundCue: numberWord(n),
    autoSpeak: true,
    lang: 'en-US',
    correctOptionId: String(n),
    revealWord: numberWord(n),
    feedbackNote: `<span dir="ltr">${n} = ${numberWord(n)}</span>`,
    options: shuffle([n, ...wrong]).map(v => ({ id: String(v), emoji: String(v) }))
  };
}

// ---- 4. Days of the week by ear → the Hebrew day ----
const DAYS = [['Sunday', 'יום ראשון'], ['Monday', 'יום שני'], ['Tuesday', 'יום שלישי'], ['Wednesday', 'יום רביעי'],
  ['Thursday', 'יום חמישי'], ['Friday', 'יום שישי'], ['Saturday', 'שבת']];

export function generateDayByEar() {
  const [day, he] = pickRandom(DAYS);
  // Tuesday/Thursday and Saturday/Sunday sound alike at the start, so they are offered together when possible
  const lookalike = { Tuesday: 'Thursday', Thursday: 'Tuesday', Saturday: 'Sunday', Sunday: 'Saturday' }[day];
  const rest = shuffle(DAYS.filter(([d]) => d !== day && d !== lookalike));
  const wrong = [...(lookalike ? [DAYS.find(([d]) => d === lookalike)] : []), ...rest].slice(0, 2);
  return {
    id: `eng_g3_day_${day}`,
    category: 'english',
    type: 'image_word_match',
    showOptionLabels: true,
    bigLabels: true,
    title: 'Days of the Week (ימי השבוע)',
    instructionHebrew: 'הקשיבו ליום באנגלית. איזה יום זה?',
    instructionEnglish: 'Listen. Which day is it?',
    targetWordVocalized: '👂 ?',
    soundCue: day,
    autoSpeak: true,
    lang: 'en-US',
    correctOptionId: day,
    revealWord: day,
    feedbackNote: `<span dir="ltr">${day}</span> = ${he}`,
    options: shuffle([[day, he], ...wrong]).map(([d, h]) => ({ id: d, emoji: '', label: h }))
  };
}
