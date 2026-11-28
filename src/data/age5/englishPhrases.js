// Two-word phrases — colour + thing ("orange book") — for grades 2–3: the colour word comes first in English,
// the other way round from Hebrew (ספר כתום). Built only from things whose emoji exists in several colours,
// so the picture really shows the phrase. (No cars: 🚙 is blue on Android but green on Windows.)
// Two question kinds:
//  - hear + read the phrase → tap the picture (grade 2 and 3)
//  - see the picture → choose the written phrase (grade 3, who read English)
// Distractors are the near misses: the same thing in another colour, and the same colour on another thing.
import { shuffle } from '../../engine/random.js';

// Hebrew colour, masculine and feminine (for a feminine thing; all current things are masculine)
const COLORS = {
  red: ['אדום', 'אדומה'], orange: ['כתום', 'כתומה'], yellow: ['צהוב', 'צהובה'], green: ['ירוק', 'ירוקה'],
  blue: ['כחול', 'כחולה'], purple: ['סגול', 'סגולה'], brown: ['חום', 'חומה'], black: ['שחור', 'שחורה'], white: ['לבן', 'לבנה']
};

// thing: [Hebrew, feminine?, { colour: emoji }]
const THINGS = {
  book: ['ספר', false, { red: '📕', green: '📗', blue: '📘', orange: '📙' }],
  heart: ['לב', false, { red: '❤️', orange: '🧡', yellow: '💛', green: '💚', blue: '💙', purple: '💜', black: '🖤' }],
  apple: ['תפוח', false, { red: '🍎', green: '🍏' }],
  square: ['ריבוע', false, { red: '🟥', orange: '🟧', yellow: '🟨', green: '🟩', blue: '🟦', purple: '🟪', brown: '🟫', black: '⬛', white: '⬜' }]
};

export const COLOR_PHRASES = Object.entries(THINGS).flatMap(([thing, [he, feminine, byColor]]) =>
  Object.entries(byColor).map(([color, emoji]) => ({
    color, thing, emoji,
    phrase: `${color} ${thing}`,
    he: `${he} ${COLORS[color][feminine ? 1 : 0]}`
  })));

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// The target plus 2 near misses: same thing / other colour, and same colour / other thing
// (falls back to any other phrase when the target's colour or thing has no partner)
function nearMisses(target) {
  const sameThing = shuffle(COLOR_PHRASES.filter(p => p.thing === target.thing && p !== target));
  const sameColor = shuffle(COLOR_PHRASES.filter(p => p.color === target.color && p !== target));
  const picked = [];
  for (const p of [sameThing[0], sameColor[0], ...sameThing.slice(1), ...shuffle(COLOR_PHRASES)]) {
    if (picked.length === 2) break;
    if (p && p !== target && !picked.includes(p)) picked.push(p);
  }
  return picked;
}

// Hear + read "orange book" → tap 📙 (not 📘 or 🧡)
export function generateColorPhraseMatch(target = pickRandom(COLOR_PHRASES)) {
  return {
    id: `eng_phrase_${target.phrase.replace(/\s+/g, '_')}`,
    category: 'english',
    type: 'image_word_match',
    title: 'Two Words (שתי מילים: צבע + חפץ)',
    instructionHebrew: 'הקשיבו וקראו: צבע ואז חפץ. בחרו את התמונה המתאימה:',
    instructionEnglish: `Listen and choose: ${target.phrase}`,
    targetWordVocalized: target.phrase.toUpperCase(),
    soundCue: target.phrase,
    lang: 'en-US',
    correctOptionId: target.phrase,
    correctAnswerHebrew: target.he,
    options: shuffle([target, ...nearMisses(target)]).map(p => ({ id: p.phrase, emoji: p.emoji }))
  };
}

// See 📙 → choose the written "orange book" (not "blue book" or "orange heart")
export function generateColorPhraseReading(target = pickRandom(COLOR_PHRASES)) {
  return {
    id: `eng_phrase_read_${target.phrase.replace(/\s+/g, '_')}`,
    category: 'english',
    type: 'image_word_match',
    showOptionLabels: true,
    hideWordAudio: true, // hearing the phrase would give the answer away
    title: 'Two Words (שתי מילים: צבע + חפץ)',
    instructionHebrew: 'מה רואים בתמונה? קראו ובחרו (באנגלית הצבע בא קודם):',
    instructionEnglish: 'What is it? Read and choose:',
    targetWordVocalized: `<span style="font-size:1.8em;line-height:1">${target.emoji}</span>`,
    lang: 'en-US',
    correctOptionId: target.phrase,
    revealWord: target.phrase,
    correctAnswerHebrew: target.he,
    options: shuffle([target, ...nearMisses(target)]).map(p => ({ id: p.phrase, emoji: '', label: p.phrase }))
  };
}
