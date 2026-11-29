// More grades 3–4 Hebrew (2003 program, language topics "by the end of grade 4"), from the curriculum gap map:
//  - מילים נרדפות והפכים: "הבחנה בקשרי משמעות בין מילים – נרדפות והפיכות"
//  - זמני הפועל: "זיהוי ושימוש תקין בתצורת פעלים בזמנים שונים" (past / present / future, by a time word)
//  - רעיון מרכזי: "זיהוי הרעיונות העיקריים בטקסט והבחנה בין הפרטים החשובים לאלה שאינם חשובים"
//  - מילות יחס בנטייה (של + אנחנו = שלנו) and ביטויים (what an idiom means, against its literal reading)
// Written without niqqud (full spelling), the way grades 3–4 move on to reading unvocalized text.
import { shuffle } from '../../engine/random.js';

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function textQuestion({ id, title, instructionHebrew, targetWordVocalized, correct, wrong, feedbackNote }) {
  return {
    id,
    category: 'hebrew',
    type: 'image_word_match',
    showOptionLabels: true,
    bigLabels: true,
    hideWordAudio: true,
    title,
    instructionHebrew,
    targetWordVocalized,
    correctOptionId: correct,
    feedbackNote,
    options: shuffle([correct, ...wrong]).map(w => ({ id: w, emoji: '', label: w }))
  };
}

// ---- 1. Synonyms and opposites ----
// syn / opp may be missing when there is no clear one-word answer a child would know
const WORDS = [
  { w: 'שמח', syn: 'עליז', opp: 'עצוב' },
  { w: 'חכם', syn: 'נבון', opp: 'טיפש' },
  { w: 'מהיר', syn: 'זריז', opp: 'איטי' },
  { w: 'יפה', syn: 'נאה', opp: 'מכוער' },
  { w: 'חבר', syn: 'ידיד', opp: 'אויב' },
  { w: 'דיבר', syn: 'שוחח', opp: 'שתק' },
  { w: 'התחיל', syn: 'החל', opp: 'סיים' },
  { w: 'שקט', opp: 'רעש' },
  { w: 'צעק', syn: 'זעק', opp: 'לחש' },
  { w: 'מתנה', syn: 'שי' },
  { w: 'אוכל', syn: 'מזון' },
  { w: 'כעס', syn: 'רגז' },
  { w: 'הלך', syn: 'צעד' },
  { w: 'עשיר', opp: 'עני' },
  { w: 'נכנס', opp: 'יצא' },
  { w: 'עלה', opp: 'ירד' },
  { w: 'פתח', opp: 'סגר' },
  { w: 'קנה', opp: 'מכר' },
  { w: 'זכר', opp: 'שכח' },
  { w: 'ניצח', opp: 'הפסיד' },
  { w: 'קרוב', opp: 'רחוק' },
  { w: 'מלא', opp: 'ריק' },
  { w: 'רטוב', opp: 'יבש' },
  { w: 'ארוך', opp: 'קצר' },
  { w: 'כבד', opp: 'קל' },
  { w: 'חם', opp: 'קר' },
  { w: 'אור', opp: 'חושך' },
  { w: 'ראשון', opp: 'אחרון' },
  { w: 'חזק', opp: 'חלש' },
  { w: 'שאל', opp: 'ענה' }
];

export function generateSynonymOpposite() {
  const askOpp = Math.random() < 0.55;
  const pool = WORDS.filter(x => askOpp ? x.opp : x.syn);
  const t = pickRandom(pool);
  const correct = askOpp ? t.opp : t.syn;
  // The best trap is the other relation (the synonym when asking for the opposite, and back)
  const trap = askOpp ? t.syn : t.opp;
  const others = shuffle(WORDS.filter(x => x !== t).map(x => (askOpp ? x.opp : x.syn) || x.w));
  const wrong = [...new Set([trap, ...others].filter(Boolean))].filter(x => x !== correct && x !== t.w).slice(0, 2);
  return textQuestion({
    id: `heb_34_${askOpp ? 'opp' : 'syn'}_${t.w}`,
    title: askOpp ? 'לשון: מילים הפוכות' : 'לשון: מילים נרדפות',
    instructionHebrew: askOpp ? `מהי המילה ההפוכה ל"${t.w}"?` : `איזו מילה אומרת כמעט אותו דבר כמו "${t.w}"?`,
    targetWordVocalized: askOpp ? `${t.w} ↔ ?` : `${t.w} = ?`,
    correct,
    wrong,
    feedbackNote: askOpp ? `${t.w} ↔ ${t.opp}${t.syn ? ` · ${t.w} = ${t.syn}` : ''}` : `${t.w} = ${t.syn}${t.opp ? ` · ${t.w} ↔ ${t.opp}` : ''}`
  });
}

// ---- 2. Verb tenses: the time word decides ----
// forms[subject][tense]: subject 0 = דני (he), 1 = נועה (she), 2 = הילדים (they); tense 0 past, 1 present, 2 future
const TENSE_VERBS = [
  { forms: [['הלך', 'הולך', 'ילך'], ['הלכה', 'הולכת', 'תלך'], ['הלכו', 'הולכים', 'ילכו']], rest: 'לים' },
  { forms: [['אכל', 'אוכל', 'יאכל'], ['אכלה', 'אוכלת', 'תאכל'], ['אכלו', 'אוכלים', 'יאכלו']], rest: 'תפוח' },
  { forms: [['כתב', 'כותב', 'יכתוב'], ['כתבה', 'כותבת', 'תכתוב'], ['כתבו', 'כותבים', 'יכתבו']], rest: 'מכתב' },
  { forms: [['שיחק', 'משחק', 'ישחק'], ['שיחקה', 'משחקת', 'תשחק'], ['שיחקו', 'משחקים', 'ישחקו']], rest: 'בכדור' },
  { forms: [['קרא', 'קורא', 'יקרא'], ['קראה', 'קוראת', 'תקרא'], ['קראו', 'קוראים', 'יקראו']], rest: 'ספר' },
  { forms: [['צייר', 'מצייר', 'יצייר'], ['ציירה', 'מציירת', 'תצייר'], ['ציירו', 'מציירים', 'יציירו']], rest: 'ציור' },
  { forms: [['שתה', 'שותה', 'ישתה'], ['שתתה', 'שותה', 'תשתה'], ['שתו', 'שותים', 'ישתו']], rest: 'מים' }
];
const TENSE_SUBJECTS = ['דני', 'נועה', 'הילדים'];
const TIME_WORDS = [['אתמול', 'לפני שבוע'], ['עכשיו', 'כרגע'], ['מחר', 'בשבוע הבא']];
const TENSE_NAMES = ['עבר', 'הווה', 'עתיד'];

export function generateVerbTense() {
  const verb = pickRandom(TENSE_VERBS);
  const subject = Math.floor(Math.random() * 3);
  const tense = Math.floor(Math.random() * 3);
  const time = pickRandom(TIME_WORDS[tense]);
  const forms = verb.forms[subject];
  return textQuestion({
    id: `heb_34_tense_${forms[0]}_${subject}_${tense}`,
    title: 'לשון: זמני הפועל',
    instructionHebrew: 'איזו מילה מתאימה למשפט? שימו לב למילת הזמן.',
    targetWordVocalized: `${time} ${TENSE_SUBJECTS[subject]} ___ ${verb.rest}.`,
    correct: forms[tense],
    wrong: forms.filter((_, i) => i !== tense),
    feedbackNote: `"${time}" = ${TENSE_NAMES[tense]}: ${time} ${TENSE_SUBJECTS[subject]} ${forms[tense]} ${verb.rest}.`
  });
}

// ---- 3. Main idea vs. details: which title fits the whole paragraph? ----
// [text, main idea, a true detail from the text, something the text is not about]
const PARAGRAPHS = [
  ['הדבורים חשובות מאוד לטבע. הן עוברות מפרח לפרח ומעבירות אבקה, וכך הן עוזרות לצמחים לגדל פירות. בלי דבורים היו לנו הרבה פחות תפוחים, אבטיחים ושקדים. לכן חשוב לשמור עליהן.',
    'למה הדבורים חשובות לטבע', 'דבורים עוברות מפרח לפרח', 'איך מכינים דבש'],
  ['הגמל מתאים מאוד לחיים במדבר. בדבשת שלו יש שומן, שעוזר לו לחיות ימים רבים בלי אוכל. הוא יכול לשתות הרבה מים בבת אחת. הריסים הארוכים שלו מגינים על העיניים מפני החול.',
    'איך הגמל מסתדר במדבר', 'הריסים הארוכים של הגמל', 'גמלים בגן החיות'],
  ['בכל שבוע אנחנו זורקים לפח הרבה בקבוקים, קרטונים ושקיות. אם נפריד אותם ונשים אותם בפחי מחזור, אפשר להכין מהם דברים חדשים. כך יש פחות זבל, ואנחנו שומרים על הסביבה.',
    'למה כדאי למחזר', 'קרטונים ושקיות', 'איך בונים פח זבל'],
  ['שינה טובה חשובה לגוף ולמוח. בזמן השינה הגוף נח וגדל, והמוח מסדר את מה שלמדנו במשך היום. ילדים צריכים לישון בערך עשר שעות בלילה כדי להרגיש רעננים בבוקר.',
    'למה חשוב לישון טוב', 'ילדים ישנים עשר שעות', 'החלומות של ילדים'],
  ['צבי הים מטילים את הביצים שלהם בחול, על חוף הים. כשהגורים בוקעים מהביצים, הם זוחלים מהר אל המים. בישראל מתנדבים שומרים על הקינים, כדי שאף אחד לא ידרוך על הביצים.',
    'צבי הים והביצים שלהם בחוף', 'מתנדבים בישראל', 'איך מגדלים צב בבית'],
  ['מים הם דבר יקר, ובישראל אין הרבה מים. אפשר לחסוך במים בדרכים פשוטות: לסגור את הברז בזמן צחצוח שיניים, להתקלח קצר יותר ולתקן ברז שמטפטף.',
    'איך חוסכים במים', 'צחצוח שיניים', 'למה יורד גשם בחורף'],
  ['הירח הוא הלוויין של כדור הארץ. אין לו אור משלו – הוא מחזיר את האור של השמש. בכל לילה הוא נראה קצת אחרת: לפעמים עגול ומלא, ולפעמים רואים רק חלק דק ממנו.',
    'הירח ואיך הוא נראה', 'ירח מלא ועגול', 'הכוכבים בשמיים'],
  ['עץ הזית הוא אחד העצים הנפוצים בישראל. הוא יכול לחיות מאות שנים, והוא לא צריך הרבה מים. מהזיתים מכינים שמן זית, שמשתמשים בו בבישול כבר אלפי שנים.',
    'עץ הזית ומה מקבלים ממנו', 'בישול עם שמן', 'איך שותלים עץ תפוזים']
];

export function generateMainIdea() {
  const i = Math.floor(Math.random() * PARAGRAPHS.length);
  const [text, main, detail, off] = PARAGRAPHS[i];
  const options = shuffle([main, detail, off]);
  return {
    id: `heb_34_main_${i}`,
    category: 'hebrew',
    type: 'reading_comprehension_question',
    title: 'רעיון מרכזי',
    passageTitle: 'קראו את הקטע',
    passageText: text,
    instructionHebrew: 'קראו את הקטע. איזו כותרת מתאימה לכל הקטע – לא רק לחלק ממנו?',
    prompt: 'איזו כותרת מתאימה ביותר לקטע?',
    options: options.map((label, idx) => ({ id: String(idx), label })),
    correctIndex: options.indexOf(main),
    correctOptionId: `main_${i}`, // lets the round tell paragraphs apart (it isn't used to check the answer)
    // After a wrong answer (shown under the explanation): why a detail is not the main idea
    mistakes: {
      [String(options.indexOf(detail))]: `"${detail}" נכון, אבל זה רק פרט אחד מהקטע. הכותרת צריכה להתאים לכל הקטע.`,
      [String(options.indexOf(off))]: `על "${off}" לא כתוב בקטע בכלל.`
    }
  };
}

// ---- 4. Prepositions with endings: של + אנחנו = שלנו ----
// "נטיית מילות יחס": the forms for אני, אתה, הוא, היא, אנחנו, הם
const PERSONS = ['אני', 'אתה', 'הוא', 'היא', 'אנחנו', 'הם'];
const PREPOSITIONS = {
  'של': ['שלי', 'שלך', 'שלו', 'שלה', 'שלנו', 'שלהם'],
  'ל': ['לי', 'לך', 'לו', 'לה', 'לנו', 'להם'],
  'עם': ['איתי', 'איתך', 'איתו', 'איתה', 'איתנו', 'איתם'],
  'את': ['אותי', 'אותך', 'אותו', 'אותה', 'אותנו', 'אותם'],
  'ב': ['בי', 'בך', 'בו', 'בה', 'בנו', 'בהם']
};
// Sentences with a blank; [preposition, sentence] — the person is given in brackets
const PREP_SENTENCES = [
  ['של', 'הכלב ___ אוהב לשחק בכדור.'],
  ['של', 'זה הבית ___.'],
  ['ל', 'המורה נתנה ___ ספר חדש.'],
  ['ל', 'סבתא סיפרה ___ סיפור.'],
  ['עם', 'מי רוצה לשחק ___?'],
  ['עם', 'החברים הלכו ___ לים.'],
  ['את', 'אמא חיבקה ___ חזק.'],
  ['את', 'המורה שאלה ___ שאלה קשה.'],
  ['ב', 'המורה בחרה ___ לקרוא בטקס.']
];

export function generatePrepositionEnding() {
  const [prep, sentence] = pickRandom(PREP_SENTENCES);
  const p = Math.floor(Math.random() * PERSONS.length);
  const forms = PREPOSITIONS[prep];
  const correct = forms[p];
  // Traps: another person of the same preposition (שלו / שלה, שלנו / שלהם are the usual mix-ups)
  const near = { 2: 3, 3: 2, 4: 5, 5: 4, 0: 4, 1: 0 }[p];
  const wrong = [forms[near], pickRandom(forms.filter((_, i) => i !== p && i !== near))];
  return textQuestion({
    id: `heb_34_prep_${prep}_${p}_${sentence.length}`,
    title: 'לשון: מילות יחס בנטייה',
    instructionHebrew: `השלימו את המשפט: ${prep} + ${PERSONS[p]} = ?`,
    targetWordVocalized: `${sentence.replace('___', `___ (${prep} + ${PERSONS[p]})`)}`,
    correct,
    wrong,
    feedbackNote: `${prep} + ${PERSONS[p]} = ${correct} · ${sentence.replace('___', correct)}`
  });
}

// ---- 5. Idioms: what does the expression mean? ----
// [idiom, meaning, the literal (wrong) reading]
const IDIOMS = [
  ['נפל לו האסימון', 'הוא סוף-סוף הבין', 'מטבע נפל לו מהכיס'],
  ['שבר את הראש', 'חשב הרבה על בעיה קשה', 'קיבל מכה בראש'],
  ['על קצה המזלג', 'בקצרה, רק מעט', 'אכל מהמזלג'],
  ['יצא מהכלים', 'כעס מאוד', 'יצא מהמטבח'],
  ['בשתי ידיים', 'בשמחה, בהסכמה מלאה', 'החזיק משהו בשתי הידיים'],
  ['עם הראש בעננים', 'חולם ולא מרוכז', 'טס במטוס גבוה'],
  ['עלה לו על העצבים', 'הרגיז אותו', 'טיפס עליו'],
  ['פתח דף חדש', 'התחיל מחדש, בלי ריבים מהעבר', 'קנה מחברת חדשה'],
  ['נשאר עם פה פתוח', 'הופתע מאוד', 'הלך לרופא שיניים'],
  ['עשה אוזן ערלה', 'התעלם, לא הקשיב', 'כאבה לו האוזן'],
  ['ראש גדול', 'עושה יותר ממה שמבקשים ממנו', 'יש לו כובע גדול'],
  ['הכה גלים', 'כולם דיברו על זה', 'שחה בים סוער']
];

export function generateIdiom() {
  const i = Math.floor(Math.random() * IDIOMS.length);
  const [idiom, meaning, literal] = IDIOMS[i];
  const other = pickRandom(IDIOMS.filter((_, k) => k !== i))[1];
  const ex = textQuestion({
    id: `heb_34_idiom_${i}`,
    title: 'ביטויים',
    instructionHebrew: `מה פירוש הביטוי "${idiom}"?`,
    targetWordVocalized: `"${idiom}"`,
    correct: meaning,
    wrong: [literal, other],
    feedbackNote: `"${idiom}" = ${meaning}`
  });
  ex.bigLabels = false; // the meanings are short sentences
  ex.mistakes = { [literal]: 'זו המשמעות המילולית. ביטוי אומר משהו אחר ממה שכתוב בו מילה במילה.' };
  return ex;
}
