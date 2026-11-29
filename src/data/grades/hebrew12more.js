// More grades 1–2 Hebrew (2026 language & literacy program), from the curriculum gap map:
//  - grade 1: final letters (ך ם ן ף ץ) — "אותיות סופיות" in reading and spelling
//  - grade 1: short niqqud texts with a question (comprehension of what the child reads alone)
//  - grade 2: prefix letters (אותיות השימוש ו, ה, ב, ל, מ, ש): find the word without them
// All words and texts carry full niqqud; instructions are spoken with the 🔊 button.
import { HEBREW_VOCABULARY_BANK } from '../age5/hebrew.js';
import { shuffle } from '../../engine/random.js';

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const MARKS = /[֑-ׇ]/;
const FINAL_TO_REGULAR = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
const FINALS = Object.keys(FINAL_TO_REGULAR);
const baseLetters = word => [...word].filter(ch => !MARKS.test(ch));

// Bank words that end in a final letter (קוֹף, עֵץ, יָם, שָׁעוֹן…)
const FINAL_WORDS = HEBREW_VOCABULARY_BANK.filter(w => FINALS.includes(baseLetters(w.word).at(-1)));

// Splits a word into [everything before the last letter, the last letter with its marks]
function splitLast(word) {
  const chars = [...word];
  let i = chars.length - 1;
  while (i > 0 && MARKS.test(chars[i])) i--;
  return [chars.slice(0, i).join(''), chars[i], chars.slice(i + 1).join('')];
}

// ---- 1. Final letters (grade 1) ----
export function generateGrade1FinalLetter() {
  const target = pickRandom(FINAL_WORDS);
  const [start, last, marks] = splitLast(target.word);
  const regular = FINAL_TO_REGULAR[last];
  if (Math.random() < 0.5) {
    // Which spelling is right: עֵץ or עֵצ?
    const wrong = start + regular + marks;
    return {
      id: `heb_g1_final_spell_${target.word}`,
      category: 'hebrew',
      type: 'image_word_match',
      showOptionLabels: true,
      bigLabels: true,
      title: 'אותיות סופיות',
      instructionHebrew: 'איך כותבים נכון? בסוף מילה כותבים אות סופית.',
      targetWordVocalized: target.emoji,
      soundCue: target.sound,
      correctOptionId: target.word,
      feedbackNote: `${target.emoji} ${target.word} – בסוף המילה ${last} ולא ${regular}`,
      options: shuffle([target.word, wrong]).map(w => ({ id: w, emoji: '', label: w }))
    };
  }
  // Which letter is missing at the end? יָ_ → ם / מ / ן
  const otherFinal = pickRandom(FINALS.filter(f => f !== last));
  return {
    id: `heb_g1_final_missing_${target.word}`,
    category: 'hebrew',
    type: 'image_word_match',
    showOptionLabels: true,
    bigLabels: true,
    title: 'אותיות סופיות',
    instructionHebrew: 'איזו אות חסרה בסוף המילה?',
    targetWordVocalized: `${target.emoji} ${start}_`,
    soundCue: target.sound,
    correctOptionId: last,
    feedbackNote: `${target.emoji} ${target.word} – בסוף מילה כותבים ${last} (ולא ${regular})`,
    options: shuffle([last, regular, otherFinal]).map(l => ({ id: l, emoji: '', label: l }))
  };
}

// ---- 2. Short texts with a question (grade 1) ----
const GRADE1_TEXTS = [
  {
    id: 'cat', title: 'הֶחָתוּל שֶׁל רוֹנִי',
    text: 'לְרוֹנִי יֵשׁ חָתוּל. הֶחָתוּל לָבָן. הוּא אוֹהֵב חָלָב.',
    questions: [
      { prompt: 'מָה הַצֶּבַע שֶׁל הֶחָתוּל?', options: ['לָבָן', 'שָׁחֹר', 'צָהֹב'], correctIndex: 0 },
      { prompt: 'מָה הֶחָתוּל אוֹהֵב?', options: ['מַיִם', 'חָלָב', 'לֶחֶם'], correctIndex: 1 }
    ]
  },
  {
    id: 'garden', title: 'בַּגַּן',
    text: 'דָּנָה בַּגַּן. הִיא רוֹאָה פַּרְפַּר. הַפַּרְפַּר עָף עַל פֶּרַח.',
    questions: [
      { prompt: 'אֵיפֹה דָּנָה?', options: ['בַּבַּיִת', 'בַּיָּם', 'בַּגַּן'], correctIndex: 2 },
      { prompt: 'מָה דָּנָה רוֹאָה?', options: ['פַּרְפַּר', 'כֶּלֶב', 'דָּג'], correctIndex: 0 }
    ]
  },
  {
    id: 'birthday', title: 'יוֹם הֻלֶּדֶת',
    text: 'הַיּוֹם יוֹם הֻלֶּדֶת לְתָמָר. אִמָּא אָפְתָה עוּגָה. עַל הָעוּגָה יֵשׁ שֵׁשׁ נֵרוֹת.',
    questions: [
      { prompt: 'מָה אָפְתָה אִמָּא?', options: ['לֶחֶם', 'עוּגָה', 'פִּיתָה'], correctIndex: 1 },
      { prompt: 'כַּמָּה נֵרוֹת יֵשׁ עַל הָעוּגָה?', options: ['שָׁלוֹשׁ', 'עֶשֶׂר', 'שֵׁשׁ'], correctIndex: 2 }
    ]
  },
  {
    id: 'sea', title: 'בַּיָּם',
    text: 'אַבָּא וְגַל הוֹלְכִים לַיָּם. גַּל בּוֹנֶה אַרְמוֹן בַּחוֹל. אַבָּא שׂוֹחֶה בַּמַּיִם.',
    questions: [
      { prompt: 'מָה גַּל בּוֹנֶה?', options: ['אַרְמוֹן', 'מִגְדָּל', 'גֶּשֶׁר'], correctIndex: 0 },
      { prompt: 'מִי שׂוֹחֶה בַּמַּיִם?', options: ['גַּל', 'אַבָּא', 'אִמָּא'], correctIndex: 1 }
    ]
  },
  {
    id: 'ball', title: 'הַכַּדּוּר',
    text: 'עוֹמֶר מְשַׂחֵק בְּכַדּוּר. הַכַּדּוּר אָדֹם וְגָדוֹל. עוֹמֶר זוֹרֵק אֶת הַכַּדּוּר לְאַבָּא.',
    questions: [
      { prompt: 'אֵיזֶה כַּדּוּר יֵשׁ לְעוֹמֶר?', options: ['כָּחֹל וְקָטָן', 'צָהֹב וְקָטָן', 'אָדֹם וְגָדוֹל'], correctIndex: 2 },
      { prompt: 'לְמִי עוֹמֶר זוֹרֵק אֶת הַכַּדּוּר?', options: ['לְאַבָּא', 'לְאִמָּא', 'לַכֶּלֶב'], correctIndex: 0 }
    ]
  }
];

export function generateGrade1ShortText() {
  const t = pickRandom(GRADE1_TEXTS);
  const qi = Math.floor(Math.random() * t.questions.length);
  const q = t.questions[qi];
  return {
    id: `heb_g1_text_${t.id}_q${qi + 1}`,
    category: 'hebrew',
    type: 'reading_comprehension_question',
    title: 'קוראים ומבינים',
    passageTitle: t.title,
    passageText: t.text,
    instructionHebrew: 'קראו את הקטע וענו על השאלה:',
    prompt: q.prompt,
    options: q.options.map((label, idx) => ({ id: String(idx), label })),
    correctIndex: q.correctIndex
  };
}

// ---- 3. Prefix letters (grade 2): וְהַכֶּלֶב → כֶּלֶב ----
// p: the prefix letters as written; rest: the word as written after them (it may gain a dagesh); base: the word alone.
// The trap is the word with only the first prefix taken off (הַכֶּלֶב), which is still a real word.
const PREFIXED = [
  { p: ['וְ', 'הַ'], rest: 'כֶּלֶב', base: 'כֶּלֶב' },
  { p: ['וּ', 'בַ'], rest: 'בַּיִת', base: 'בַּיִת', partial: 'בַּבַּיִת' },
  { p: ['וְ', 'לַ'], rest: 'גַּן', base: 'גַּן' },
  { p: ['מֵ', 'הַ'], rest: 'יָּם', base: 'יָם' },
  { p: ['שֶׁ', 'הַ'], rest: 'יֶּלֶד', base: 'יֶלֶד' },
  { p: ['וּ', 'בַ'], rest: 'סֵּפֶר', base: 'סֵפֶר', partial: 'בַּסֵּפֶר' },
  { p: ['וְ', 'לַ'], rest: 'דָּג', base: 'דָּג' },
  { p: ['מֵ', 'הָ'], rest: 'עֵץ', base: 'עֵץ' },
  { p: ['וְ', 'הַ'], rest: 'שֶּׁמֶשׁ', base: 'שֶׁמֶשׁ' },
  { p: ['וְ', 'הַ'], rest: 'פִּיל', base: 'פִּיל' },
  { p: ['וּ', 'בַ'], rest: 'כִּתָּה', base: 'כִּתָּה', partial: 'בַּכִּתָּה' },
  { p: ['וְ', 'לַ'], rest: 'יַּלְדָּה', base: 'יַלְדָּה' }
];

export function generateGrade2PrefixLetters() {
  const item = pickRandom(PREFIXED);
  const word = item.p.join('') + item.rest;
  const partial = item.partial || item.p[1] + item.rest;
  const other = pickRandom(PREFIXED.filter(x => x.base !== item.base)).base;
  return {
    id: `heb_g2_prefix_${item.base}`,
    category: 'hebrew',
    type: 'image_word_match',
    showOptionLabels: true,
    bigLabels: true,
    hideWordAudio: true,
    title: 'אותיות השימוש',
    instructionHebrew: 'בתחילת המילה יש אותיות שימוש (ו, ה, ב, ל, מ, ש). מהי המילה בלי אותיות השימוש?',
    targetWordVocalized: word,
    correctOptionId: item.base,
    feedbackNote: `${word} = ${item.p.join(' + ')} + ${item.base}`,
    options: shuffle([item.base, partial, other]).map(w => ({ id: w, emoji: '', label: w }))
  };
}
