// More גן חובה math (preschool math program, end-of-gan goals that were still missing):
//  - numeral ↔ amount 0–10 ("הכרת הסמלים של המספרים 0–10 וייצוגם")
//  - counting back from 10 ("ספירה לאחור מ-10")
//  - direct comparison of length, weight and volume ("השוואה ישירה של אורך, משקל ונפח")
//  - sharing equally ("חלוקה שווה של עד 10 פריטים")
// Everything is a picture; the question is spoken with the 🔊 button.
import { shuffle } from './random.js';

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randInt(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

// n items in rows of 5 (the way the counting questions show them), sized to fit an answer card
function group(emoji, n, size = 22) {
  const rows = [];
  for (let start = 0; start < n; start += 5) rows.push(emoji.repeat(Math.min(5, n - start)));
  return `<span style="display:inline-flex;flex-direction:column;align-items:center;gap:2px;font-size:${size}px;line-height:1.1;direction:ltr">` +
    rows.map(r => `<span style="white-space:nowrap">${r}</span>`).join('') + '</span>';
}

// 3 different numbers in 1..max: the target and two near it
function nearNumbers(target, max = 10) {
  const near = shuffle([-2, -1, 1, 2].map(d => target + d).filter(n => n >= 1 && n <= max));
  return [target, near[0], near[1]];
}

const COUNTABLE = ['🍎', '⭐', '🎈', '🐟', '🌸', '🚗', '🍪', '⚽'];

// See the numeral 7 (and hear it) → tap the picture with 7 things
export function generateGanNumeralToAmount() {
  const n = randInt(1, 10);
  const emoji = pickRandom(COUNTABLE);
  return {
    id: `math_5_numeral_${n}`,
    category: 'math',
    type: 'image_word_match',
    title: 'מספר וכמות',
    instructionHebrew: `באיזו תמונה יש ${n}?`,
    targetWordVocalized: String(n),
    soundCue: `באיזו תמונה יש ${n}?`,
    correctOptionId: String(n),
    feedbackNote: `${n} = ${group(emoji, n, 22)}`,
    options: shuffle(nearNumbers(n)).map(k => ({ id: String(k), emoji: group(emoji, k) }))
  };
}

// "10, 9, 8, ?" — counting back, the answer is the next number down
export function generateGanCountBack() {
  const start = randInt(4, 10);
  const shown = [start, start - 1, start - 2];
  const answer = start - 3;
  const options = shuffle([answer, answer + 1, answer + 2 <= 10 ? answer + 2 : answer + 4].filter((v, i, a) => a.indexOf(v) === i));
  return {
    id: `math_5_countback_${start}`,
    category: 'math',
    type: 'image_word_match',
    title: 'סופרים לאחור',
    instructionHebrew: 'סופרים לאחור. איזה מספר בא עכשיו?',
    targetWordVocalized: `<span dir="ltr">${shown.join(', ')}, ?</span>`,
    soundCue: `${shown.join(', ')}... איזה מספר בא עכשיו?`,
    correctOptionId: String(answer),
    feedbackNote: `<span dir="ltr">${[...shown, answer].join(', ')}</span>`,
    options: options.map(k => ({ id: String(k), emoji: String(k) }))
  };
}

// --- Length: which ribbon is longer / shorter (2 or 3 ribbons, clearly different) ---
function ribbonSvg(len, color) {
  return `<svg viewBox="0 0 110 30" width="132" height="36" aria-hidden="true" style="display:inline-block">` +
    `<rect x="${(110 - len) / 2}" y="9" width="${len}" height="12" rx="6" fill="${color}" stroke="#1e293b" stroke-width="2"/></svg>`;
}

export function generateGanLength() {
  const lengths = shuffle([28, 58, 100]).slice(0, randInt(2, 3));
  const colors = shuffle(['#ef4444', '#3b82f6', '#22c55e', '#a855f7', '#f97316']);
  const askLonger = Math.random() < 0.5;
  const target = askLonger ? Math.max(...lengths) : Math.min(...lengths);
  const question = askLonger ? 'איזה סרט הכי ארוך?' : 'איזה סרט הכי קצר?';
  return {
    id: `math_5_length_${askLonger ? 'long' : 'short'}_${lengths.length}`,
    category: 'math',
    type: 'image_word_match',
    title: 'ארוך וקצר',
    instructionHebrew: question,
    targetWordVocalized: askLonger ? 'אָרֹךְ' : 'קָצָר',
    soundCue: question,
    correctOptionId: String(target),
    options: lengths.map((len, i) => ({ id: String(len), emoji: ribbonSvg(len, colors[i]) }))
  };
}

// --- Weight: a balance scale; the lower pan holds the heavier thing ---
// Pairs whose real weights agree with the scale, so the picture never contradicts what the child knows
const WEIGHT_PAIRS = [
  ['🍉', '🍒'], ['🐘', '🐭'], ['🎃', '🍓'], ['🐻', '🐦'], ['📺', '✏️'], ['🍍', '🍇'], ['🚗', '⚽']
];

function scaleSvg(heavyEmoji, lightEmoji, heavyOnLeft) {
  // The beam tilts 14° towards the heavy side
  const tilt = heavyOnLeft ? -14 : 14;
  const left = heavyOnLeft ? heavyEmoji : lightEmoji;
  const right = heavyOnLeft ? lightEmoji : heavyEmoji;
  const dy = 70 * Math.sin(Math.abs(tilt) * Math.PI / 180);
  const leftY = heavyOnLeft ? 60 + dy : 60 - dy;
  const rightY = heavyOnLeft ? 60 - dy : 60 + dy;
  const pan = (x, y, emoji) =>
    `<line x1="${x}" y1="${y}" x2="${x - 22}" y2="${y + 24}" stroke="#64748b" stroke-width="2"/>` +
    `<line x1="${x}" y1="${y}" x2="${x + 22}" y2="${y + 24}" stroke="#64748b" stroke-width="2"/>` +
    `<path d="M${x - 28} ${y + 24} Q${x} ${y + 40} ${x + 28} ${y + 24} Z" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>` +
    `<text x="${x}" y="${y + 20}" font-size="44" text-anchor="middle">${emoji}</text>`;
  return `<svg viewBox="0 0 220 150" width="260" height="177" aria-hidden="true" style="display:inline-block;max-width:100%">` +
    `<path d="M95 145 L125 145 L110 62 Z" fill="#94a3b8" stroke="#475569" stroke-width="2"/>` +
    `<g transform="rotate(${tilt} 110 60)"><rect x="38" y="57" width="144" height="6" rx="3" fill="#475569"/></g>` +
    `<circle cx="110" cy="60" r="5" fill="#1e293b"/>` +
    pan(110 - 70 * Math.cos(tilt * Math.PI / 180), leftY, left) +
    pan(110 + 70 * Math.cos(tilt * Math.PI / 180), rightY, right) +
    `</svg>`;
}

export function generateGanWeight() {
  const [heavy, light] = pickRandom(WEIGHT_PAIRS);
  const askHeavy = Math.random() < 0.5;
  const question = askHeavy ? 'מה יותר כבד?' : 'מה יותר קל?';
  const answer = askHeavy ? heavy : light;
  return {
    id: `math_5_weight_${heavy}_${askHeavy ? 'h' : 'l'}`,
    category: 'math',
    type: 'image_word_match',
    title: 'כבד וקל',
    instructionHebrew: `${question} הצד של המאזניים שיורד למטה – שם הדבר הכבד.`,
    targetWordVocalized: scaleSvg(heavy, light, Math.random() < 0.5),
    soundCue: question,
    correctOptionId: answer,
    feedbackNote: `${heavy} כבד יותר, ${light} קל יותר`,
    options: shuffle([heavy, light]).map(e => ({ id: e, emoji: e }))
  };
}

// --- Volume: 3 identical glasses, different water levels ---
function glassSvg(level) {
  const top = 92 - level; // water surface y
  return `<svg viewBox="0 0 80 100" width="84" height="105" aria-hidden="true" style="display:inline-block">` +
    `<path d="M14 ${top} L66 ${top} L60 94 L20 94 Z" fill="#7dd3fc"/>` +
    `<path d="M10 6 L70 6 L60 94 L20 94 Z" fill="none" stroke="#334155" stroke-width="3" stroke-linejoin="round"/></svg>`;
}

export function generateGanVolume() {
  const levels = shuffle([14, 44, 76]);
  const askMore = Math.random() < 0.5;
  const target = askMore ? Math.max(...levels) : Math.min(...levels);
  const question = askMore ? 'באיזו כוס יש הכי הרבה מים?' : 'באיזו כוס יש הכי מעט מים?';
  return {
    id: `math_5_volume_${askMore ? 'more' : 'less'}`,
    category: 'math',
    type: 'image_word_match',
    title: 'הרבה ומעט',
    instructionHebrew: question,
    targetWordVocalized: askMore ? 'הֲכִי הַרְבֵּה' : 'הֲכִי מְעַט',
    soundCue: question,
    correctOptionId: String(target),
    options: levels.map(l => ({ id: String(l), emoji: glassSvg(l) }))
  };
}

// --- Sharing equally: 6 apples for 2 children → how many does each child get? ---
const SHARE_ITEMS = [['🍎', 'תפוחים'], ['🍪', 'עוגיות'], ['🍬', 'סוכריות'], ['🎈', 'בלונים'], ['🍓', 'תותים']];
const CHILDREN = ['👦', '👧', '🧒'];

export function generateGanSharing() {
  const kids = Math.random() < 0.6 ? 2 : 3;
  const each = randInt(1, kids === 2 ? 5 : 3);
  const total = kids * each;
  const [emoji, plural] = pickRandom(SHARE_ITEMS);
  const options = shuffle(nearNumbers(each, 6));
  const question = `יש ${total} ${plural} ל-${kids} ילדים. כל ילד מקבל אותו מספר. כמה יקבל כל ילד?`;
  return {
    id: `math_5_share_${total}_${kids}`,
    category: 'math',
    type: 'image_word_match',
    title: 'מחלקים שווה בשווה',
    instructionHebrew: question,
    targetWordVocalized: `<span style="display:inline-flex;flex-direction:column;align-items:center;gap:4px">` +
      `<span style="font-size:0.9em">${shuffle(CHILDREN).slice(0, kids).join(' ')}</span>${group(emoji, total, 30)}</span>`,
    soundCue: question,
    correctOptionId: String(each),
    feedbackNote: `${Array(kids).fill(emoji.repeat(each)).join(' | ')}`,
    options: options.map(k => ({ id: String(k), emoji: group(emoji, k) }))
  };
}
