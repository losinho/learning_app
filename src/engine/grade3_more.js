// More grade 3 math (new program, כיתה ג'): topics the curriculum gap map listed as missing.
//  - two-step word problems ("בעיות דו-שלביות")
//  - divisibility by 2, 5 and 10; even and odd ("סימני התחלקות ב-2, ב-5 וב-10", "זוגי / אי-זוגי")
//  - shekels ↔ agorot ("חינוך פיננסי: המרה של שקלים לאגורות ושל אגורות במאות שלמות לשקלים")
// Every generator returns `explanation` (steps) and `mistakes` (a hint per wrong option), like grade3_math.js.
import { choiceExercise } from './procedural_math.js';
import { mistakesFor } from './explain.js';
import { shuffle } from './random.js';
import { randInt, pickRandom, ltr, rtlText, fmt, word } from './grade3_math.js';

// ---------------- Two-step word problems ---------------- //
// Each template returns the story, the two steps, the answer and the two typical wrong answers:
// stopping after the first step, and using the wrong operation in the second step.
const WORD_PROBLEMS = [
  () => {
    const rows = randInt(3, 8), perRow = randInt(4, 9), sat = randInt(5, rows * perRow - 3);
    const all = rows * perRow;
    return {
      text: `באולם יש ${rows} שורות, ובכל שורה ${perRow} כיסאות. ${sat} ילדים התיישבו. כמה כיסאות נשארו ריקים?`,
      steps: [`כמה כיסאות בסך הכל: ${ltr(`${rows} × ${perRow} = ${all}`)}`, `כמה ריקים: ${ltr(`${all} - ${sat} = ${all - sat}`)}`],
      answer: all - sat, firstStep: all, wrongOp: all + sat
    };
  },
  () => {
    const n = randInt(2, 6), price = randInt(3, 9), bill = pickRandom([50, 100].filter(b => b > n * price));
    const cost = n * price;
    return {
      text: `דנה קנתה ${n} מחברות, כל מחברת ב-${price} ₪. היא שילמה בשטר של ${bill} ₪. כמה עודף קיבלה?`,
      steps: [`כמה עלו המחברות: ${ltr(`${n} × ${price} = ${cost}`)}`, `העודף: ${ltr(`${bill} - ${cost} = ${bill - cost}`)}`],
      answer: bill - cost, firstStep: cost, wrongOp: bill + cost
    };
  },
  () => {
    const had = randInt(120, 480), boxes = randInt(3, 7), per = pickRandom([10, 12, 20, 25]);
    const came = boxes * per;
    return {
      text: `בספרייה היו ${had} ספרים. הגיעו ${boxes} ארגזים, ובכל ארגז ${per} ספרים. כמה ספרים יש עכשיו בספרייה?`,
      steps: [`כמה ספרים הגיעו: ${ltr(`${boxes} × ${per} = ${came}`)}`, `כמה יש עכשיו: ${ltr(`${had} + ${came} = ${had + came}`)}`],
      answer: had + came, firstStep: came, wrongOp: had - came
    };
  },
  () => {
    const perDay = randInt(4, 9), days = randInt(3, 7), extra = randInt(5, 40);
    const read = perDay * days, pages = read + extra;
    return {
      text: `בספר של יואב יש ${pages} עמודים. הוא קרא ${perDay} עמודים בכל יום, במשך ${days} ימים. כמה עמודים נשארו לו לקרוא?`,
      steps: [`כמה עמודים קרא: ${ltr(`${perDay} × ${days} = ${read}`)}`, `כמה נשארו: ${ltr(`${pages} - ${read} = ${extra}`)}`],
      answer: extra, firstStep: read, wrongOp: pages + read
    };
  },
  () => {
    const had = randInt(60, 150), morning = randInt(10, 40), noon = randInt(10, 30);
    const sold = morning + noon;
    return {
      text: `בחנות היו ${had} תפוחים. בבוקר מכרו ${morning} תפוחים, ובצהריים מכרו עוד ${noon}. כמה תפוחים נשארו?`,
      steps: [`כמה מכרו בסך הכל: ${ltr(`${morning} + ${noon} = ${sold}`)}`, `כמה נשארו: ${ltr(`${had} - ${sold} = ${had - sold}`)}`],
      answer: had - sold, firstStep: had - morning, wrongOp: had - morning + noon
    };
  },
  () => {
    const boxes = randInt(3, 9), per = pickRandom([6, 10, 12]), loose = randInt(1, per - 1);
    const inBoxes = boxes * per;
    return {
      text: `במטבח יש ${boxes} קופסאות ביצים, ובכל קופסה ${per} ביצים. יש גם עוד ${loose} ביצים במקרר. כמה ביצים יש בסך הכל?`,
      steps: [`כמה ביצים בקופסאות: ${ltr(`${boxes} × ${per} = ${inBoxes}`)}`, `בסך הכל: ${ltr(`${inBoxes} + ${loose} = ${inBoxes + loose}`)}`],
      answer: inBoxes + loose, firstStep: inBoxes, wrongOp: inBoxes - loose
    };
  },
  () => {
    const kids = randInt(3, 6), each = randInt(4, 9), left = randInt(1, kids - 1);
    const total = kids * each + left;
    return {
      text: `למורה היו ${total} מדבקות. היא נתנה לכל אחד מ-${kids} תלמידים ${each} מדבקות. כמה מדבקות נשארו למורה?`,
      steps: [`כמה מדבקות נתנה: ${ltr(`${kids} × ${each} = ${kids * each}`)}`, `כמה נשארו: ${ltr(`${total} - ${kids * each} = ${left}`)}`],
      answer: left, firstStep: kids * each, wrongOp: total - each
    };
  }
];

export function generateGrade3WordProblem() {
  const p = pickRandom(WORD_PROBLEMS)();
  const near = [p.answer + 10, p.answer - 10, p.answer + 1].filter(v => v > 0);
  const wrong = [...new Set([p.firstStep, p.wrongOp, ...near])].filter(v => v !== p.answer && v >= 0);
  const choices = shuffle([p.answer, ...wrong.slice(0, 3)]);
  const hint = (c) => {
    if (c === p.firstStep) return 'עשיתם רק את השלב הראשון. מה עוד שואלים בשאלה?';
    if (c === p.wrongOp) return 'בשלב השני בחרתם פעולה לא נכונה. קראו שוב: נוסף או נשאר?';
    return 'בדקו את החישוב של כל שלב.';
  };
  return choiceExercise({
    idPrefix: 'math_g3_story',
    title: 'בעיה מילולית',
    instructionHebrew: 'קראו את הבעיה ופתרו אותה בשני שלבים:',
    formula: rtlText(p.text),
    soundCue: p.text,
    correct: p.answer,
    choices,
    explanation: p.steps,
    mistakes: mistakesFor(choices, p.answer, hint)
  });
}

// ---------------- Divisibility by 2, 5, 10; even and odd ---------------- //
const RULES = {
  2: 'מספר מתחלק ב-2 כשספרת האחדות שלו זוגית: 0, 2, 4, 6 או 8.',
  5: 'מספר מתחלק ב-5 כשספרת האחדות שלו 0 או 5.',
  10: 'מספר מתחלק ב-10 כשספרת האחדות שלו 0.'
};

// A number between 100 and 9,999 with the given last digit
const withLastDigit = (d) => randInt(10, 999) * 10 + d;

export function generateGrade3Divisibility() {
  if (Math.random() < 0.35) {
    // Even or odd?
    const n = withLastDigit(randInt(0, 9));
    const even = n % 2 === 0;
    const correct = even ? 'זוגי' : 'אי-זוגי';
    const ex = choiceExercise({
      idPrefix: 'math_g3_evenodd',
      title: 'זוגי או אי-זוגי?',
      instructionHebrew: 'האם המספר זוגי או אי-זוגי?',
      formula: fmt(n),
      soundCue: `האם ${n} זוגי או אי-זוגי?`,
      correct,
      choices: ['זוגי', 'אי-זוגי'],
      explanation: [`מסתכלים רק על ספרת האחדות: ${n % 10}.`, RULES[2], `${fmt(n)} – ${correct}`],
      mistakes: { [even ? 'אי-זוגי' : 'זוגי']: `ספרת האחדות היא ${n % 10}. היא ${even ? 'זוגית' : 'אי-זוגית'}.` }
    });
    ex.options = ex.options.map(o => ({ id: o.id, label: word(o.id) }));
    return ex;
  }
  // Which of 3 numbers divides by d? Exactly one does.
  const d = pickRandom([2, 5, 10]);
  const goodDigits = { 2: [0, 2, 4, 6, 8], 5: [0, 5], 10: [0] }[d];
  // The traps end in a digit that "almost" works (5 for ÷10, odd digits for ÷2, 2/4/6/8 for ÷5)
  const badDigits = { 2: [1, 3, 5, 7, 9], 5: [2, 3, 4, 6, 8], 10: [5, 2, 4, 8] }[d];
  const right = withLastDigit(pickRandom(goodDigits));
  const wrong = shuffle(badDigits).slice(0, 2).map(withLastDigit);
  const choices = shuffle([right, ...wrong]);
  return choiceExercise({
    idPrefix: 'math_g3_div',
    title: 'סימני התחלקות',
    instructionHebrew: `איזה מספר מתחלק ב-${d} בלי שארית?`,
    formula: `? ÷ ${d}`,
    soundCue: `איזה מספר מתחלק ב-${d} בלי שארית?`,
    correct: right,
    choices,
    explanation: [RULES[d], `${fmt(right)} – ספרת האחדות ${right % 10}`],
    mistakes: mistakesFor(choices, right, (c) => `ספרת האחדות של ${fmt(c)} היא ${c % 10}. ${RULES[d]}`)
  });
}

// ---------------- Shekels and agorot ---------------- //
// The word stays on the formula's line (rtlText would break it onto its own line)
const AGOROT = '<span dir="rtl" style="font-size:0.6em">אגורות</span>';
export function generateGrade3Shekels() {
  const toAgorot = Math.random() < 0.5;
  const shekels = randInt(2, 30);
  const agorot = shekels * 100;
  const correct = toAgorot ? agorot : shekels;
  // Typical mistake: ×10 or ÷10 instead of ×100 / ÷100
  const wrong = toAgorot ? [shekels * 10, shekels * 1000, agorot + 100] : [agorot / 10, shekels * 10, shekels + 1];
  const choices = shuffle([correct, ...[...new Set(wrong)].filter(v => v !== correct).slice(0, 3)]);
  const rule = '1 ₪ = 100 אגורות';
  return choiceExercise({
    idPrefix: 'math_g3_agorot',
    title: 'שקלים ואגורות',
    instructionHebrew: toAgorot ? 'כמה אגורות הן?' : 'כמה שקלים הם?',
    // ltr(): the ₪ sign and the Hebrew word would otherwise flip the whole line right-to-left
    formula: ltr(toAgorot ? `${shekels} ₪ = ? ${AGOROT}` : `${fmt(agorot)} ${AGOROT} = ? ₪`),
    soundCue: toAgorot ? `כמה אגורות הן ${shekels} שקלים?` : `כמה שקלים הם ${agorot} אגורות?`,
    correct,
    choices,
    explanation: [rule, toAgorot ? ltr(`${shekels} × 100 = ${fmt(agorot)}`) : ltr(`${fmt(agorot)} ÷ 100 = ${shekels}`)],
    mistakes: mistakesFor(choices, correct, () => `זכרו: ${rule}, לא 10.`)
  });
}
