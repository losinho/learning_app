// More grade 4 math (כיתה ד'), from the curriculum gap map:
//  - multi-step word problems ("בעיות מילוליות רב-שלביות")
//  - adding/subtracting fractions when one denominator is a multiple of the other (½ + ¼)
//  - properties of quadrilaterals (sides, angles, diagonals) and diagonals from one corner of a polygon
//  - length units km, m, dm, cm, mm
// Every generator returns `explanation` (steps) and `mistakes` (a hint per wrong option).
import { choiceExercise } from './procedural_math.js';
import { mistakesFor } from './explain.js';
import { shuffle } from './random.js';
import { randInt, pickRandom, ltr, rtlText, fmt, word } from './grade3_math.js';
import { frac } from './grade4_math.js';

const wordChoice = (args) => {
  const ex = choiceExercise({ ...args, choices: shuffle([args.correct, ...args.wrong]) });
  ex.options = ex.options.map(o => ({ id: o.id, label: word(o.id) }));
  return ex;
};

// ---------------- Multi-step word problems ---------------- //
// Each template returns the story, the steps, the answer, and two typical wrong answers:
// stopping one step early, and a wrong operation in the last step.
const WORD_PROBLEMS = [
  () => {
    const classes = randInt(3, 6), kids = randInt(24, 32), bus = pickRandom([40, 50, 55]);
    const all = classes * kids, buses = Math.ceil(all / bus);
    if (all % bus === 0) return null;
    return {
      text: `לטיול יוצאות ${classes} כיתות, ובכל כיתה ${kids} תלמידים. בכל אוטובוס יש ${bus} מקומות. כמה אוטובוסים צריך להזמין?`,
      steps: [`כמה תלמידים: ${ltr(`${classes} × ${kids} = ${all}`)}`, `${ltr(`${all} ÷ ${bus} = ${Math.floor(all / bus)}`)} (שארית ${all % bus})`, `גם ל-${all % bus} התלמידים שנשארו צריך אוטובוס: ${buses} אוטובוסים`],
      answer: buses, early: Math.floor(all / bus), wrongOp: null
    };
  },
  () => {
    const price = randInt(12, 35), n = randInt(3, 6), discount = pickRandom([5, 10, 15]), paid = 200;
    const cost = price * n - discount;
    if (cost >= paid || cost <= 0) return null;
    return {
      text: `רונית קנתה ${n} ספרים, כל ספר ב-${price} ₪. בקופה קיבלה הנחה של ${discount} ₪ על כל הקנייה. היא שילמה בשטר של ${paid} ₪. כמה עודף קיבלה?`,
      steps: [`מחיר הספרים: ${ltr(`${n} × ${price} = ${price * n}`)}`, `אחרי ההנחה: ${ltr(`${price * n} - ${discount} = ${cost}`)}`, `העודף: ${ltr(`${paid} - ${cost} = ${paid - cost}`)}`],
      answer: paid - cost, early: cost, wrongOp: paid - price * n - discount
    };
  },
  () => {
    const perDay = randInt(25, 60), days = 7, weeks = randInt(2, 4), goal = perDay * days * weeks + randInt(1, 9) * 50;
    const done = perDay * days * weeks;
    return {
      text: `נועם רוצה לקרוא ${fmt(goal)} עמודים. הוא קורא ${perDay} עמודים בכל יום, במשך ${weeks} שבועות. כמה עמודים יישארו לו לקרוא?`,
      steps: [`כמה ימים: ${ltr(`${weeks} × 7 = ${weeks * 7}`)}`, `כמה עמודים קרא: ${ltr(`${weeks * 7} × ${perDay} = ${fmt(done)}`)}`, `כמה נשארו: ${ltr(`${fmt(goal)} - ${fmt(done)} = ${fmt(goal - done)}`)}`],
      answer: goal - done, early: done, wrongOp: goal - perDay * weeks
    };
  },
  () => {
    const boxes = randInt(4, 9), per = pickRandom([12, 24, 30]), kids = pickRandom([6, 8, 10, 12]);
    const all = boxes * per;
    if (all % kids !== 0) return null;
    return {
      text: `למסיבה קנו ${boxes} חבילות עוגיות, ובכל חבילה ${per} עוגיות. את כל העוגיות חילקו שווה בשווה בין ${kids} שולחנות. כמה עוגיות יש בכל שולחן?`,
      steps: [`כמה עוגיות: ${ltr(`${boxes} × ${per} = ${all}`)}`, `בכל שולחן: ${ltr(`${all} ÷ ${kids} = ${all / kids}`)}`],
      answer: all / kids, early: all, wrongOp: all - kids
    };
  },
  () => {
    const a = randInt(1200, 4800), b = randInt(800, 3000), c = randInt(500, 2000);
    return {
      text: `בעיר נמכרו ${fmt(a)} כרטיסים להופעה ביום ראשון ו-${fmt(b)} כרטיסים ביום שני. ${fmt(c)} כרטיסים בוטלו. כמה כרטיסים נשארו?`,
      steps: [`נמכרו: ${ltr(`${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}`)}`, `נשארו: ${ltr(`${fmt(a + b)} - ${fmt(c)} = ${fmt(a + b - c)}`)}`],
      answer: a + b - c, early: a + b, wrongOp: a + b + c
    };
  },
  () => {
    const rows = randInt(6, 12), perRow = randInt(8, 15), broken = randInt(3, 9), price = pickRandom([20, 25, 30]);
    const seats = rows * perRow - broken;
    return {
      text: `באולם יש ${rows} שורות, ובכל שורה ${perRow} כיסאות. ${broken} כיסאות שבורים. כרטיס עולה ${price} ₪. כמה כסף יקבלו אם ימכרו כרטיס לכל כיסא תקין?`,
      steps: [`כמה כיסאות: ${ltr(`${rows} × ${perRow} = ${rows * perRow}`)}`, `כיסאות תקינים: ${ltr(`${rows * perRow} - ${broken} = ${seats}`)}`, `כסף: ${ltr(`${seats} × ${price} = ${fmt(seats * price)}`)}`],
      answer: seats * price, early: seats, wrongOp: rows * perRow * price
    };
  }
];

export function generateGrade4WordProblem() {
  let p = null;
  while (!p) p = pickRandom(WORD_PROBLEMS)();
  const near = [p.answer + 10, p.answer - 10, p.answer + 1].filter(v => v > 0);
  const wrong = [...new Set([p.early, p.wrongOp, ...near])].filter(v => v !== null && v !== p.answer && v > 0);
  const choices = shuffle([p.answer, ...wrong.slice(0, 3)]);
  return choiceExercise({
    idPrefix: 'math_g4_story',
    title: 'בעיה מילולית רב-שלבית',
    instructionHebrew: 'קראו את הבעיה ופתרו אותה שלב אחרי שלב:',
    formula: rtlText(p.text),
    soundCue: p.text,
    correct: p.answer,
    choices,
    explanation: p.steps,
    mistakes: mistakesFor(choices, p.answer, c => {
      if (c === p.early) return 'עצרתם שלב אחד מוקדם מדי. מה בדיוק שואלים?';
      if (c === p.wrongOp) return 'באחד השלבים בחרתם פעולה לא נכונה. קראו שוב כל משפט.';
      return 'בדקו את החישוב של כל שלב.';
    })
  });
}

// ---------------- Fractions with related denominators: ½ + ¼ ---------------- //
const gcd = (x, y) => (y ? gcd(y, x % y) : x);
const PAIRS = [[2, 4], [2, 6], [2, 8], [2, 10], [3, 6], [3, 9], [3, 12], [4, 8], [4, 12], [5, 10]];

export function generateGrade4FractionUnlike() {
  const [d1, d2] = pickRandom(PAIRS);
  const k = d2 / d1;
  const add = Math.random() < 0.65;
  let a, b, n;
  do {
    a = randInt(1, d1 - 1); b = randInt(1, d2 - 1);
    n = add ? a * k + b : a * k - b;
  } while (n <= 0 || n > d2 || (!add && a * k === b) || gcd(a, d1) > 1 || gcd(b, d2) > 1);
  const sign = add ? '+' : '-';
  const naive = add ? a + b : Math.abs(a - b);
  const correctId = `${n}/${d2}`;
  // Wrong answers: adding tops and bottoms; forgetting to enlarge the numerator; an off-by-one numerator
  const cands = [[naive, d1 + d2], [naive, d2], [n + 1, d2], [n - 1, d2]];
  const val = (x, y) => x / y;
  const wrong = [];
  for (const [x, y] of cands) {
    const id = `${x}/${y}`;
    if (x > 0 && id !== correctId && val(x, y) !== n / d2 && !wrong.some(w => w[2] === id)) wrong.push([x, y, id]);
  }
  const options = shuffle([[n, d2, correctId], ...wrong.slice(0, 3)]);
  const hints = {
    [`${naive}/${d1 + d2}`]: 'חיברתם גם את המכנים. קודם מביאים למכנה משותף, ומחברים רק את המונים.',
    [`${naive}/${d2}`]: `שכחתם להרחיב את ${frac(a, d1)}: כשהמכנה גדל פי ${k}, גם המונה גדל פי ${k}.`
  };
  return {
    id: `math_g4_funlike_${Date.now()}_${Math.random()}`,
    category: 'math',
    type: 'arithmetic_choice',
    title: add ? 'חיבור שברים (מכנה משותף)' : 'חיסור שברים (מכנה משותף)',
    instructionHebrew: 'פתרו. קודם מביאים את השברים לאותו מכנה:',
    formula: `${frac(a, d1)} ${sign} ${frac(b, d2)} = ?`,
    soundCue: `כמה זה ${a} חלקי ${d1} ${add ? 'ועוד' : 'פחות'} ${b} חלקי ${d2}?`,
    expectedAnswer: correctId,
    correctOptionId: correctId,
    explanation: [
      `${d2} מתחלק ב-${d1}, אז מרחיבים את ${frac(a, d1)} פי ${k}: ${frac(a, d1)} = ${frac(a * k, d2)}`,
      `${frac(a * k, d2)} ${sign} ${frac(b, d2)} = ${frac(n, d2)}${n === d2 ? ' = 1' : ''}`
    ],
    mistakes: Object.fromEntries(options.filter(o => o[2] !== correctId).map(o => [o[2], hints[o[2]] || 'בדקו שוב את ההרחבה ואת החיבור או החיסור.'])),
    options: options.map(([x, y, id]) => ({ id, label: frac(x, y) }))
  };
}

// ---------------- Properties of quadrilaterals ---------------- //
// What is true for EVERY shape of the kind
const SHAPES = {
  'ריבוע': ['allSides', 'allRight', 'twoPairs', 'diagEqual', 'diagPerp'],
  'מלבן': ['allRight', 'twoPairs', 'diagEqual'],
  'מעוין': ['allSides', 'twoPairs', 'diagPerp'],
  'מקבילית': ['twoPairs'],
  'טרפז': ['onePair']
};
const PROPS = {
  allSides: 'כל 4 הצלעות שוות',
  allRight: 'כל 4 הזוויות ישרות',
  twoPairs: 'שני זוגות של צלעות מקבילות',
  diagEqual: 'האלכסונים שווים באורכם',
  diagPerp: 'האלכסונים מאונכים זה לזה',
  onePair: 'רק זוג אחד של צלעות מקבילות'
};

export function generateGrade4QuadProperty() {
  if (Math.random() < 0.5) {
    // Which shape has the property, while the others do not?
    const prop = pickRandom(Object.keys(PROPS));
    const has = Object.keys(SHAPES).filter(s => SHAPES[s].includes(prop));
    const hasnt = Object.keys(SHAPES).filter(s => !SHAPES[s].includes(prop));
    if (hasnt.length < 2) return generateGrade4QuadProperty();
    const correct = pickRandom(has);
    const wrong = shuffle(hasnt).slice(0, 3);
    const text = `באיזה מרובע תמיד: ${PROPS[prop]}?`;
    return wordChoice({
      idPrefix: 'math_g4_qprop',
      title: 'תכונות של מרובעים',
      instructionHebrew: text,
      formula: rtlText(PROPS[prop]),
      soundCue: text,
      correct,
      wrong,
      explanation: [`${PROPS[prop]}: ${has.join(', ')}.`, ...has.map(s => `${s}: ${SHAPES[s].map(x => PROPS[x]).join(' · ')}`)],
      mistakes: Object.fromEntries(wrong.map(w => [w, `ב${w} לא תמיד ${PROPS[prop]}. ל${w} יש: ${SHAPES[w].map(x => PROPS[x]).join(' · ')}.`]))
    });
  }
  // True or false for a given shape?
  const shape = pickRandom(Object.keys(SHAPES));
  const prop = pickRandom(Object.keys(PROPS).filter(p => p !== 'onePair' || shape === 'טרפז'));
  const truth = SHAPES[shape].includes(prop);
  const correct = truth ? 'נכון' : 'לא נכון';
  const text = `בכל ${shape}: ${PROPS[prop]}. נכון או לא נכון?`;
  return wordChoice({
    idPrefix: 'math_g4_qtf',
    title: 'תכונות של מרובעים',
    instructionHebrew: 'נכון או לא נכון?',
    formula: rtlText(`בכל ${shape}: ${PROPS[prop]}.`),
    soundCue: text,
    correct,
    wrong: [truth ? 'לא נכון' : 'נכון'],
    explanation: [`ל${shape} יש: ${SHAPES[shape].map(x => PROPS[x]).join(' · ')}.`],
    mistakes: { [truth ? 'לא נכון' : 'נכון']: truth ? `זה כן נכון לכל ${shape}.` : `לא בכל ${shape}. ל${shape} יש: ${SHAPES[shape].map(x => PROPS[x]).join(' · ')}.` }
  });
}

// How many diagonals from one corner of a polygon? (n − 3)
const POLYGON_NAMES = { 4: 'מרובע', 5: 'מחומש', 6: 'משושה', 7: 'משובע', 8: 'מתומן' };

function polygonSvg(n) {
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2;
    return [(80 + 62 * Math.cos(a)).toFixed(1), (78 + 62 * Math.sin(a)).toFixed(1)];
  });
  return `<svg viewBox="0 0 160 156" width="170" height="166" style="display:inline-block" aria-hidden="true">` +
    `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="#e0e7ff" stroke="#312e81" stroke-width="4" stroke-linejoin="round"/>` +
    `<circle cx="${pts[0][0]}" cy="${pts[0][1]}" r="7" fill="#dc2626"/></svg>`;
}

export function generateGrade4Diagonals() {
  const n = randInt(4, 8);
  const correct = n - 3;
  const choices = shuffle([correct, ...[n - 1, n - 2, n].filter(v => v !== correct)].slice(0, 4));
  const text = `כמה אלכסונים אפשר לשרטט מהקודקוד האדום של ה${POLYGON_NAMES[n]}?`;
  return choiceExercise({
    idPrefix: 'math_g4_diag',
    title: 'אלכסונים',
    instructionHebrew: text,
    formula: polygonSvg(n),
    soundCue: text,
    correct,
    choices,
    explanation: [
      `ל${POLYGON_NAMES[n]} יש ${n} קודקודים. אלכסון מחבר את הקודקוד לקודקוד שאינו שכן שלו.`,
      `לא סופרים את הקודקוד עצמו ואת שני השכנים שלו (אליהם יש צלעות): ${ltr(`${n} - 3 = ${correct}`)}`
    ],
    mistakes: mistakesFor(choices, correct, c => (c === n - 1
      ? 'ספרתם גם את הקווים לשני השכנים – אבל אלה צלעות, לא אלכסונים.'
      : c === n - 2 ? 'אחד השכנים נספר. לשני השכנים יש צלעות, לא אלכסונים.' : 'אלכסון לא יוצא אל הקודקוד עצמו ולא אל השכנים שלו.'))
  });
}

// ---------------- Length units ---------------- //
// [from, to, factor]: 1 from = factor to
const UNIT_PAIRS = [['ק"מ', 'מ\'', 1000], ['מ\'', 'ס"מ', 100], ['ס"מ', 'מ"מ', 10], ['מ\'', 'ד"מ', 10], ['ד"מ', 'ס"מ', 10]];
const UNIT_NAMES = { 'ק"מ': 'קילומטר', "מ'": 'מטר', 'ד"מ': 'דצימטר', 'ס"מ': 'סנטימטר', 'מ"מ': 'מילימטר' };
// Which unit fits? [thing, size, unit]
const FIT = [
  ['אורך של עיפרון', 15, 'ס"מ'], ['הדרך מתל אביב לירושלים', 60, 'ק"מ'], ['גובה של דלת', 2, "מ'"],
  ['עובי של מטבע', 2, 'מ"מ'], ['אורך של נמלה', 5, 'מ"מ'], ['אורך של בריכה', 25, "מ'"],
  ['אורך של מחברת', 30, 'ס"מ'], ['הדרך מהבית לים, בנסיעה', 12, 'ק"מ'], ['גובה של עץ', 8, "מ'"]
];

export function generateGrade4LengthUnits() {
  if (Math.random() < 0.3) {
    const [thing, size, unit] = pickRandom(FIT);
    const wrong = shuffle(Object.keys(UNIT_NAMES).filter(u => u !== unit && u !== 'ד"מ')).slice(0, 3);
    const text = `${thing} הוא בערך ${size} ___. איזו יחידה מתאימה?`;
    return wordChoice({
      idPrefix: 'math_g4_unitfit',
      title: 'יחידות אורך',
      instructionHebrew: 'איזו יחידת אורך מתאימה?',
      formula: rtlText(`${thing}: ${size} ___`),
      soundCue: text,
      correct: unit,
      wrong,
      explanation: ['מ"מ – קטן מאוד (עובי מטבע) · ס"מ – רוחב אצבע · מ\' – צעד גדול · ק"מ – הליכה של רבע שעה', `${thing}: ${size} ${UNIT_NAMES[unit]}`],
      mistakes: Object.fromEntries(wrong.map(u => [u, `${size} ${UNIT_NAMES[u]} זה ${['מ"מ', 'ס"מ'].includes(u) ? 'קטן' : 'גדול'} מדי.`]))
    });
  }
  const [big, small, factor] = pickRandom(UNIT_PAIRS);
  const down = Math.random() < 0.6; // big → small (multiply) or small → big (divide)
  const amount = factor === 1000 ? randInt(2, 9) : randInt(2, 40);
  const smallAmount = amount * factor;
  const correct = down ? smallAmount : amount;
  const wrongFactors = [10, 100, 1000].filter(f => f !== factor);
  const wrong = down
    ? [...wrongFactors.map(f => amount * f), amount + factor]
    : [...wrongFactors.map(f => smallAmount / f), smallAmount * factor];
  const choices = shuffle([correct, ...[...new Set(wrong)].filter(v => v !== correct && Number.isInteger(v) && v > 0).slice(0, 3)]);
  const rule = `1 ${big} = ${fmt(factor)} ${small}`;
  const shownUnit = u => `<span dir="rtl" style="font-size:0.6em">${u}</span>`;
  return choiceExercise({
    idPrefix: 'math_g4_units',
    title: 'יחידות אורך',
    instructionHebrew: down ? `כמה ${UNIT_NAMES[small]}ים?` : `כמה ${UNIT_NAMES[big]}ים?`,
    formula: ltr(down ? `${amount} ${shownUnit(big)} = ? ${shownUnit(small)}` : `${fmt(smallAmount)} ${shownUnit(small)} = ? ${shownUnit(big)}`),
    soundCue: down ? `כמה ${UNIT_NAMES[small]}ים הם ${amount} ${UNIT_NAMES[big]}ים?` : `כמה ${UNIT_NAMES[big]}ים הם ${smallAmount} ${UNIT_NAMES[small]}ים?`,
    correct,
    choices,
    explanation: [rule, down ? ltr(`${amount} × ${fmt(factor)} = ${fmt(smallAmount)}`) : ltr(`${fmt(smallAmount)} ÷ ${fmt(factor)} = ${amount}`)],
    mistakes: mistakesFor(choices, correct, c => (down && c < amount) || (!down && c > smallAmount)
      ? `עוברים ליחידה ${down ? 'קטנה' : 'גדולה'} יותר, אז המספר צריך ${down ? 'לגדול' : 'לקטון'}.`
      : `זכרו: ${rule}.`)
  });
}
