// More grade 1–2 math (new program), from the curriculum gap map:
//  - the number line ("ישר המספרים": grade 1 to 100, grade 2 to 1,000)
//  - collecting and reading data (grade 1: a picture graph where each picture is 1; grade 2: bar charts)
//  - one-step word problems (grade 1 within 20 with a picture; grade 2 within 100)
//  - grade 2: money (coins and bills, change), the digital clock
//  - grade 1: how many whole hours passed
// Every generator returns `explanation` (steps) and `mistakes` (a hint per wrong option).
import { choiceExercise, numberChoices } from './procedural_math.js';
import { mistakesFor } from './explain.js';
import { shuffle } from './random.js';
import { randInt, pickRandom, ltr, rtlText, word, barChartSvg } from './grade3_math.js';
import { clockSvg } from './grade1_math.js';

const wordChoice = (args) => {
  const ex = choiceExercise({ ...args, choices: shuffle([args.correct, ...args.wrong]) });
  ex.options = ex.options.map(o => ({ id: o.id, label: word(o.id) }));
  return ex;
};

// ---------------- Number line ---------------- //
// Ticks from low to high every `step`; only the ends (and the middle on long lines) are labeled.
function numberLineTicksSvg(low, high, step, target) {
  const W = 320, x0 = 20, x1 = 300;
  const n = (high - low) / step;
  const x = v => x0 + ((v - low) / (high - low)) * (x1 - x0);
  let ticks = '';
  for (let k = 0; k <= n; k++) {
    const v = low + k * step;
    const labeled = k === 0 || k === n || 2 * k === n;
    ticks += `<line x1="${x(v)}" y1="${labeled ? 34 : 38}" x2="${x(v)}" y2="${labeled ? 56 : 52}" stroke="#312e81" stroke-width="${labeled ? 3 : 2}"/>`;
    if (labeled) ticks += `<text x="${x(v)}" y="74" text-anchor="middle" font-size="14" font-weight="bold" fill="#312e81">${v}</text>`;
  }
  const tx = x(target);
  return `<svg dir="ltr" viewBox="0 0 ${W} 80" width="${W}" height="80" style="display:inline-block;max-width:100%" aria-hidden="true">` +
    `<line x1="${x0 - 8}" y1="45" x2="${x1 + 8}" y2="45" stroke="#312e81" stroke-width="3"/>${ticks}` +
    `<path d="M${tx} 30 L${tx - 7} 14 L${tx + 7} 14 Z" fill="#dc2626"/>` +
    `<text x="${tx}" y="11" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">?</text></svg>`;
}

function numberLineExercise({ idPrefix, low, high, step }) {
  const n = (high - low) / step;
  const k = randInt(1, n - 1);
  const target = low + k * step;
  if (2 * k === n) return numberLineExercise({ idPrefix, low, high, step }); // the labeled middle is too easy
  const mirror = high - (target - low); // counted the ticks from the wrong end
  const tickAsOne = step > 1 ? low + k : null; // every tick counted as 1
  const traps = [mirror, tickAsOne, target + step, target - step].filter(v => v !== null && v !== target && v >= low && v <= high);
  const choices = shuffle([target, ...[...new Set(traps)].slice(0, 3)]);
  return choiceExercise({
    idPrefix,
    title: 'ישר המספרים',
    instructionHebrew: 'איזה מספר מסמן החץ על ישר המספרים?',
    formula: numberLineTicksSvg(low, high, step, target),
    soundCue: 'איזה מספר מסמן החץ על ישר המספרים?',
    correct: target,
    choices,
    explanation: [
      `כל קו קטן שווה ${step}${step > 1 ? ` (מ-${low} עד ${high} יש ${n} קווים)` : ''}.`,
      `מתחילים ב-${low} וסופרים ${k} קווים ימינה${step > 1 ? ` בקפיצות של ${step}` : ''}: ${target}`
    ],
    mistakes: mistakesFor(choices, target, c => {
      if (c === mirror) return `ספרתם מהצד של ${high}. במספרים, ${low} בצד שמאל וסופרים ימינה.`;
      if (c === tickAsOne) return `כל קו קטן שווה ${step}, לא 1.`;
      return 'ספרו שוב את הקווים מההתחלה, אחד-אחד.';
    })
  });
}

export function generateGrade1NumberLine() {
  // A stretch of 10 numbers within 0–100, or 0–20 in steps of 2
  if (Math.random() < 0.3) return numberLineExercise({ idPrefix: 'math_g1_line', low: 0, high: 20, step: 2 });
  const low = 10 * randInt(0, 9);
  return numberLineExercise({ idPrefix: 'math_g1_line', low, high: low + 10, step: 1 });
}

export function generateGrade2NumberLine() {
  if (Math.random() < 0.5) {
    const low = 100 * randInt(0, 9);
    return numberLineExercise({ idPrefix: 'math_g2_line', low, high: low + 100, step: 10 });
  }
  return numberLineExercise({ idPrefix: 'math_g2_line', low: 0, high: 100, step: pickRandom([5, 10]) });
}

// ---------------- Data: picture graph (grade 1) and bar chart (grade 2) ---------------- //
const DATA_SETS = [
  { topic: 'הפרי האהוב בכיתה', items: [['🍎', 'תפוח'], ['🍌', 'בננה'], ['🍇', 'ענבים'], ['🍉', 'אבטיח']], unit: 'ילדים' },
  { topic: 'החיה האהובה', items: [['🐶', 'כלב'], ['🐱', 'חתול'], ['🐰', 'ארנב'], ['🐟', 'דג']], unit: 'ילדים' },
  { topic: 'איך מגיעים לבית הספר', items: [['🚶', 'ברגל'], ['🚌', 'אוטובוס'], ['🚗', 'רכב'], ['🚲', 'אופניים']], unit: 'ילדים' },
  { topic: 'מזג האוויר בשבועיים', items: [['☀️', 'שמש'], ['☁️', 'עננים'], ['🌧️', 'גשם']], unit: 'ימים' }
];

function pictureGraphHtml(items, values) {
  return `<div dir="rtl" style="display:inline-block;text-align:right;font-size:24px;line-height:1.45">` +
    items.map(([emoji, name], k) => `<div style="white-space:nowrap"><span style="display:inline-block;min-width:96px;font-size:18px;font-weight:bold">${name}</span>${emoji.repeat(values[k])}</div>`).join('') +
    `</div>`;
}

function dataQuestion({ idPrefix, grade }) {
  const set = pickRandom(DATA_SETS);
  const items = grade === 1 ? set.items.slice(0, 3) : set.items;
  const step = grade === 1 ? 1 : pickRandom([1, 2]);
  let values;
  do { values = items.map(() => step * randInt(1, grade === 1 ? 8 : 9)); } while (new Set(values).size < items.length);
  const chart = grade === 1
    ? pictureGraphHtml(items, values)
    : barChartSvg(items, values, step) + `<div dir="rtl" style="font-size:15px;font-weight:bold">${items.map(([e, n]) => `${e} ${n}`).join(' · ')}</div>`;
  const formula = `<span style="display:inline-block;white-space:normal">${chart}</span>`;
  const title = grade === 1 ? 'קריאת גרף תמונות' : 'קריאת דיאגרמת עמודות';
  const reading = grade === 1
    ? 'כל תמונה היא ילד אחד (או יום אחד). סופרים את התמונות בכל שורה.'
    : `בודקים לאיזה גובה מגיע כל עמוד, לפי המספרים בצד${step > 1 ? ` (בקפיצות של ${step})` : ''}.`;
  const valueLines = items.map(([e, n], k) => `${e} ${n}: ${values[k]}`).join(' · ');
  const kinds = grade === 1 ? ['most', 'howMany', 'diff'] : ['most', 'howMany', 'diff', 'total'];
  const kind = pickRandom(kinds);
  const idBase = `${idPrefix}_${kind}`;
  if (kind === 'most') {
    const askMost = Math.random() < 0.6;
    const target = askMost ? Math.max(...values) : Math.min(...values);
    const k = values.indexOf(target);
    const correct = items[k][1];
    return wordChoice({
      idPrefix: idBase, title, formula,
      instructionHebrew: `${set.topic}: מה ${askMost ? 'הכי הרבה' : 'הכי מעט'}?`,
      soundCue: `${set.topic}. מה ${askMost ? 'הכי הרבה' : 'הכי מעט'}?`,
      correct,
      wrong: items.map(i => i[1]).filter(n => n !== correct),
      explanation: [reading, valueLines, `${askMost ? 'הכי הרבה' : 'הכי מעט'}: ${correct} (${target})`],
      mistakes: Object.fromEntries(items.map(([, n], j) => [n, `ל${n} יש ${values[j]}. השוו לשאר.`]).filter(([n]) => n !== correct))
    });
  }
  const [i, j] = shuffle(items.map((_, k) => k)).slice(0, 2);
  let correct, instruction, steps, choices, hint = () => 'ספרו שוב בעיון.';
  if (kind === 'howMany') {
    correct = values[i];
    instruction = `${set.topic}: כמה ${set.unit} בחרו ${items[i][1]}?`;
    if (set.unit === 'ימים') instruction = `${set.topic}: כמה ימים היו ${items[i][1]}?`;
    steps = [reading, `${items[i][0]} ${items[i][1]}: ${correct}`];
    choices = numberChoices(correct, [-step, step, 2 * step], grade === 1 ? 3 : 4, 1);
  } else if (kind === 'diff') {
    const [big, small] = values[i] >= values[j] ? [i, j] : [j, i];
    correct = values[big] - values[small];
    instruction = `${set.topic}: בכמה ${items[big][1]} יותר מ${items[small][1]}?`;
    steps = [reading, `${items[big][1]}: ${values[big]} , ${items[small][1]}: ${values[small]}`, ltr(`${values[big]} - ${values[small]} = ${correct}`)];
    const traps = [values[big] + values[small], values[big], correct + step, correct - step].filter(v => v > 0 && v !== correct);
    choices = shuffle([correct, ...[...new Set(traps)].slice(0, grade === 1 ? 2 : 3)]);
    hint = c => (c === values[big] + values[small] ? 'חיברתם. "בכמה יותר" – מחסרים את הקטן מהגדול!'
      : c === values[big] ? `זה רק המספר של ${items[big][1]}. כמה יותר הוא מ${items[small][1]}?` : 'ספרו שוב בעיון.');
  } else {
    correct = values.reduce((s, v) => s + v, 0);
    instruction = `${set.topic}: כמה ${set.unit} בסך הכל?`;
    steps = [reading, valueLines, ltr(`${values.join(' + ')} = ${correct}`)];
    choices = numberChoices(correct, [step, -step, 2 * step, -2 * step], 4, 1);
  }
  return choiceExercise({
    idPrefix: idBase, title, formula,
    instructionHebrew: instruction,
    soundCue: instruction,
    correct,
    choices,
    explanation: steps,
    mistakes: mistakesFor(choices, correct, hint)
  });
}

export const generateGrade1Data = () => dataQuestion({ idPrefix: 'math_g1_data', grade: 1 });
export const generateGrade2Data = () => dataQuestion({ idPrefix: 'math_g2_data', grade: 2 });

// ---------------- One-step word problems ---------------- //
// n pictures in rows of 5, so they are easy to count and never overflow the card
const groupPic = (emoji, n) => {
  const rows = [];
  for (let s = 0; s < n; s += 5) rows.push(`<span style="white-space:nowrap">${emoji.repeat(Math.min(5, n - s))}</span>`);
  return `<span dir="ltr" style="display:inline-flex;flex-direction:column;align-items:flex-start;vertical-align:middle;font-size:24px;line-height:1.15">${rows.join('')}</span>`;
};

// Grade 1, within 20, with a picture. Each returns the text, the picture, the answer, the right operation
// and the "wrong operation" answer (adding instead of subtracting, and back).
const G1_PROBLEMS = [
  () => {
    const a = randInt(3, 9), b = randInt(2, 9);
    return { text: `על העץ ישבו ${a} ציפורים. הגיעו עוד ${b} ציפורים. כמה ציפורים יש עכשיו על העץ?`,
      pic: `${groupPic('🐦', a)} + ${groupPic('🐦', b)}`, answer: a + b, step: `${a} + ${b} = ${a + b}`, wrongOp: Math.abs(a - b) };
  },
  () => {
    const a = randInt(6, 15), b = randInt(2, a - 2);
    return { text: `לנועה היו ${a} בלונים. ${b} בלונים התפוצצו. כמה בלונים נשארו לנועה?`,
      pic: groupPic('🎈', a), answer: a - b, step: `${a} - ${b} = ${a - b}`, wrongOp: a + b };
  },
  () => {
    const a = randInt(5, 12), b = randInt(2, a - 1);
    return { text: `לדני יש ${a} מדבקות, ולתמר יש ${b} מדבקות. בכמה מדבקות יש לדני יותר?`,
      pic: `${groupPic('⭐', a)}<span style="display:inline-block;width:24px"></span>${groupPic('⭐', b)}`, answer: a - b, step: `${a} - ${b} = ${a - b}`, wrongOp: a + b };
  },
  () => {
    const a = randInt(4, 10), b = randInt(3, 9);
    return { text: `בסל יש ${a} תפוחים ו-${b} אגסים. כמה פירות יש בסל?`,
      pic: `${groupPic('🍎', a)} ${groupPic('🍐', b)}`, answer: a + b, step: `${a} + ${b} = ${a + b}`, wrongOp: Math.abs(a - b) };
  },
  () => {
    const all = randInt(8, 18), out = randInt(2, all - 3);
    return { text: `בבריכה שחו ${all} דגים. ${out} דגים שחו משם. כמה דגים נשארו בבריכה?`,
      pic: groupPic('🐟', all), answer: all - out, step: `${all} - ${out} = ${all - out}`, wrongOp: all + out };
  }
];

export function generateGrade1WordProblem() {
  const p = pickRandom(G1_PROBLEMS)();
  const traps = [p.wrongOp, p.answer + 1, p.answer - 1].filter(v => v >= 0 && v !== p.answer);
  const choices = shuffle([p.answer, ...[...new Set(traps)].slice(0, 2)]);
  return choiceExercise({
    idPrefix: 'math_g1_story',
    title: 'בעיה מילולית',
    instructionHebrew: p.text,
    formula: `<span dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-size:28px">${p.pic}</span>`,
    soundCue: p.text,
    correct: p.answer,
    choices,
    explanation: [ltr(p.step)],
    mistakes: mistakesFor(choices, p.answer, c => (c === p.wrongOp
      ? 'בחרתם את הפעולה ההפוכה. האם נוספו דברים, או שחלק הלכו?'
      : 'ספרו שוב, או בדקו את החישוב.'))
  });
}

// Grade 2, within 100: add, take away, compare, equal groups
const G2_PROBLEMS = [
  () => {
    const a = randInt(15, 60), b = randInt(8, 35);
    return { text: `בספרייה של הכיתה היו ${a} ספרים. המורה הביאה עוד ${b} ספרים. כמה ספרים יש עכשיו?`,
      answer: a + b, step: `${a} + ${b} = ${a + b}`, wrongOp: a - b };
  },
  () => {
    const a = randInt(40, 95), b = randInt(12, a - 10);
    return { text: `בחנות היו ${a} כדורים. מכרו ${b} כדורים. כמה כדורים נשארו בחנות?`,
      answer: a - b, step: `${a} - ${b} = ${a - b}`, wrongOp: a + b };
  },
  () => {
    const a = randInt(30, 90), b = randInt(10, a - 5);
    return { text: `יואב קפץ בחבל ${a} פעמים, ומאיה קפצה ${b} פעמים. בכמה פעמים קפץ יואב יותר?`,
      answer: a - b, step: `${a} - ${b} = ${a - b}`, wrongOp: a + b };
  },
  () => {
    const boxes = randInt(2, 9), per = pickRandom([2, 4, 5, 10]);
    return { text: `יש ${boxes} קופסאות, ובכל קופסה ${per} עפרונות. כמה עפרונות יש בכל הקופסאות?`,
      answer: boxes * per, step: `${boxes} × ${per} = ${boxes * per}`, wrongOp: boxes + per };
  },
  () => {
    const per = pickRandom([2, 5, 10]), kids = randInt(2, 9);
    const all = per * kids;
    return { text: `המורה חילקה ${all} מדבקות שווה בשווה ל-${kids} ילדים. כמה מדבקות קיבל כל ילד?`,
      answer: per, step: `${all} ÷ ${kids} = ${per}`, wrongOp: all - kids };
  }
];

export function generateGrade2WordProblem() {
  const p = pickRandom(G2_PROBLEMS)();
  const traps = [p.wrongOp, p.answer + 10, p.answer - 10, p.answer + 1].filter(v => v > 0 && v !== p.answer);
  const choices = shuffle([p.answer, ...[...new Set(traps)].slice(0, 3)]);
  return choiceExercise({
    idPrefix: 'math_g2_story',
    title: 'בעיה מילולית',
    instructionHebrew: 'קראו את הבעיה ופתרו אותה:',
    formula: rtlText(p.text),
    soundCue: p.text,
    correct: p.answer,
    choices,
    explanation: [ltr(p.step)],
    mistakes: mistakesFor(choices, p.answer, c => (c === p.wrongOp
      ? 'בחרתם פעולה לא נכונה. קראו שוב: נוסף, נשאר, כמה יותר, או קבוצות שוות?'
      : 'בדקו שוב את החישוב.'))
  });
}

// ---------------- Money (grade 2): coins and bills ---------------- //
function coinSvg(v) {
  const gold = v === 10;
  const r = { 1: 15, 2: 17, 5: 19, 10: 19 }[v];
  return `<svg viewBox="0 0 44 44" width="44" height="44" style="display:inline-block;vertical-align:middle" aria-hidden="true">` +
    `<circle cx="22" cy="22" r="${r}" fill="${gold ? '#fcd34d' : '#e2e8f0'}" stroke="${gold ? '#b45309' : '#64748b'}" stroke-width="2.5"/>` +
    `<text x="22" y="27" text-anchor="middle" font-size="${v === 10 ? 13 : 14}" font-weight="bold" fill="#1e293b">${v}₪</text></svg>`;
}
function billSvg(v) {
  const color = { 20: '#fca5a5', 50: '#86efac', 100: '#fdba74' }[v];
  return `<svg viewBox="0 0 76 42" width="76" height="42" style="display:inline-block;vertical-align:middle" aria-hidden="true">` +
    `<rect x="2" y="2" width="72" height="38" rx="4" fill="${color}" stroke="#334155" stroke-width="2"/>` +
    `<text x="38" y="28" text-anchor="middle" font-size="17" font-weight="bold" fill="#1e293b">${v}₪</text></svg>`;
}
const moneySvg = v => (v >= 20 ? billSvg(v) : coinSvg(v));

export function generateGrade2Money() {
  if (Math.random() < 0.5) {
    // How much money is here? Bills first, then coins, biggest to smallest
    let pieces;
    do {
      pieces = Array.from({ length: randInt(3, 6) }, () => pickRandom([1, 2, 5, 10, 10, 20, 50]));
    } while (pieces.reduce((s, v) => s + v, 0) > 100);
    pieces.sort((a, b) => b - a);
    const total = pieces.reduce((s, v) => s + v, 0);
    const traps = [pieces.length, total + 1, total - 1, total + 10, total - 5].filter(v => v > 0 && v !== total);
    const choices = shuffle([total, ...[...new Set(traps)].slice(0, 3)]);
    return choiceExercise({
      idPrefix: 'math_g2_money_sum',
      title: 'כסף: כמה שקלים?',
      instructionHebrew: 'כמה שקלים יש כאן בסך הכל?',
      formula: `<span dir="ltr" style="display:inline-flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:320px">${pieces.map(moneySvg).join('')}</span>`,
      soundCue: 'כמה שקלים יש כאן בסך הכל?',
      correct: total,
      choices,
      explanation: ['מתחילים מהשטר או המטבע הגדול, ומוסיפים את השאר:', ltr(`${pieces.join(' + ')} = ${total}`)],
      mistakes: mistakesFor(choices, total, c => (c === pieces.length
        ? 'ספרתם כמה מטבעות יש. צריך לחבר כמה כל אחד שווה!'
        : 'חברו שוב: כל מטבע ושטר שווה את המספר שכתוב עליו.'))
    });
  }
  // Change from a bill
  const ITEMS = [['📒', 'מחברת'], ['🧃', 'מיץ'], ['🍦', 'גלידה'], ['🧸', 'דובי'], ['⚽', 'כדור'], ['📕', 'ספר']];
  const [emoji, name] = pickRandom(ITEMS);
  const bill = pickRandom([20, 50, 100]);
  const price = randInt(Math.round(bill * 0.3), bill - 2);
  const change = bill - price;
  const traps = [bill + price, price, change + 10, change - 10, change + 1].filter(v => v > 0 && v !== change);
  const choices = shuffle([change, ...[...new Set(traps)].slice(0, 3)]);
  const text = `${name} עולה ${price} ₪. שילמתי בשטר של ${bill} ₪. כמה עודף אקבל?`;
  return choiceExercise({
    idPrefix: 'math_g2_money_change',
    title: 'כסף: עודף',
    instructionHebrew: text,
    formula: `<span dir="ltr" style="display:inline-flex;align-items:center;gap:10px;font-size:40px">${emoji}<span dir="ltr" style="font-size:22px;font-weight:bold">${price} ₪</span>${billSvg(bill)}</span>`,
    soundCue: text,
    correct: change,
    choices,
    explanation: ['העודף הוא מה שנשאר מהשטר אחרי שמשלמים:', ltr(`${bill} - ${price} = ${change}`)],
    mistakes: mistakesFor(choices, change, c => (c === bill + price ? 'חיברתם. עודף זה מה שנשאר – מחסרים!'
      : c === price ? 'זה המחיר. כמה נשאר מהשטר?' : 'בדקו שוב את החיסור.'))
  });
}

// ---------------- Digital clock (grade 2): 7:30 → which clock? ---------------- //
const smallClock = (h, m) => clockSvg(h, m).replace('width="150" height="150"', 'width="96" height="96"');

export function generateGrade2DigitalClock() {
  const wrap = h => ((h - 1 + 12) % 12) + 1;
  const hour = randInt(1, 12);
  const minute = Math.random() < 0.6 ? 30 : 0;
  const key = (h, m) => `${h}:${m === 0 ? '00' : '30'}`;
  const correct = key(hour, minute);
  const cands = minute === 30
    ? [[wrap(hour + 1), 30], [hour, 0], [6, hour === 6 ? 0 : 30]] // hour hand past the next number; :00; hands swapped
    : [[hour, 30], [wrap(hour + 1), 0], [12, hour === 12 ? 30 : 0]];
  const wrong = [...new Map(cands.map(([h, m]) => [key(h, m), [h, m]])).values()].filter(([h, m]) => key(h, m) !== correct).slice(0, 2);
  const all = shuffle([[hour, minute], ...wrong]);
  return {
    id: `math_g2_digital_${correct}`,
    category: 'math',
    type: 'image_word_match',
    title: 'שעון דיגיטלי',
    instructionHebrew: 'איזה שעון מראה את השעה שעל השעון הדיגיטלי?',
    targetWordVocalized: `<span dir="ltr" style="display:inline-block;background:#0f172a;color:#4ade80;font-family:monospace;font-weight:bold;padding:4px 18px;border-radius:10px;letter-spacing:2px">${correct}</span>`,
    soundCue: 'איזה שעון מראה את השעה שעל השעון הדיגיטלי?',
    hideWordAudio: true,
    correctOptionId: correct,
    feedbackNote: minute === 30
      ? `${ltr(correct)}: המחוג הארוך על 6, והקצר בין ${hour} ל-${wrap(hour + 1)}`
      : `${ltr(correct)}: המחוג הארוך על 12, והקצר על ${hour}`,
    options: all.map(([h, m]) => ({ id: key(h, m), emoji: smallClock(h, m) }))
  };
}

// ---------------- Whole hours passed (grade 1) ---------------- //
const hourWord = n => (n === 1 ? 'שעה אחת' : n === 2 ? 'שעתיים' : `${n} שעות`);

export function generateGrade1HoursPassed() {
  const wrap = h => ((h - 1 + 12) % 12) + 1;
  const start = randInt(7, 12);
  const span = randInt(1, 4);
  const end = wrap(start + span);
  if (Math.random() < 0.5) {
    // Two clocks: how long did it take?
    const text = `הטיול התחיל ב-${start}:00 ונגמר ב-${end}:00. כמה זמן נמשך הטיול?`;
    const traps = [span + 1, span - 1, end].filter(v => v > 0 && v !== span && v <= 12);
    const choices = shuffle([span, ...[...new Set(traps)].slice(0, 2)]);
    const ex = choiceExercise({
      idPrefix: 'math_g1_hours',
      title: 'כמה שעות עברו?',
      instructionHebrew: text,
      formula: `<span dir="ltr" style="display:inline-flex;align-items:center;gap:8px">${smallClock(start, 0)}<span style="font-size:30px">→</span>${smallClock(end, 0)}</span>`,
      soundCue: text,
      correct: span,
      choices,
      explanation: [`סופרים שעה-שעה מ-${start} עד ${end}:`, ltr(Array.from({ length: span + 1 }, (_, k) => `${wrap(start + k)}:00`).join(' → ')), `עברו ${hourWord(span)}.`],
      mistakes: mistakesFor(choices, span, c => (c === end ? `${end} זו השעה שבה הטיול נגמר. כמה שעות עברו מ-${start}?` : 'ספרו שוב את הקפיצות, שעה אחרי שעה.'))
    });
    ex.options = ex.options.map(o => ({ id: o.id, label: word(hourWord(Number(o.id))) }));
    return ex;
  }
  // What time will it be in N hours?
  const text = `עכשיו השעה ${start}:00. מה תהיה השעה בעוד ${hourWord(span)}?`;
  const traps = [wrap(end + 1), wrap(end - 1), wrap(start - span)].filter(v => v !== end);
  const choices = shuffle([end, ...[...new Set(traps)].slice(0, 2)]);
  const ex = choiceExercise({
    idPrefix: 'math_g1_later',
    title: 'מה תהיה השעה?',
    instructionHebrew: text,
    formula: smallClock(start, 0),
    soundCue: text,
    correct: end,
    choices,
    explanation: [`מ-${start} סופרים ${span} קדימה:`, ltr(Array.from({ length: span + 1 }, (_, k) => `${wrap(start + k)}:00`).join(' → '))],
    mistakes: mistakesFor(choices, end, c => (c === wrap(start - span) ? '"בעוד" זה קדימה בזמן – סופרים קדימה, לא אחורה.' : 'ספרו שוב שעה-שעה קדימה.'))
  });
  ex.options = ex.options.map(o => ({ id: o.id, label: `${o.id}:00` }));
  return ex;
}
