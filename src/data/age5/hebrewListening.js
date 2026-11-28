// גן חובה Hebrew — listening (no reading needed; everything is spoken and answered with pictures):
//  - הבנת הנשמע: a very short story is read aloud, then one question about it; the answers are pictures.
//    (Language & literacy program: story comprehension and vocabulary through listening.)
//  - מי אמר? boy or girl: "אֲנִי שְׂמֵחָה" can only be said by a girl. Early morphological awareness of
//    masculine / feminine, which the program names as a gan-chova goal.
import { shuffle } from '../../engine/random.js';

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Stories are short (3 sentences) so a 5-year-old can hold them in mind.
// Each question: [question, right picture, two wrong pictures, Hebrew word for the feedback].
// Wrong pictures are things that could fit the question but are not in the story.
const STORIES = [
  {
    title: 'הַכֶּלֶב שֶׁל דָּנִי',
    text: 'דני הלך לגן עם הכלב שלו. בדרך הם ראו חתול על העץ. הכלב נבח, והחתול ברח.',
    questions: [
      ['מי הלך לגן עם דני?', '🐶', ['🐱', '🐰'], 'הכלב'],
      ['את מי הם ראו בדרך?', '🐱', ['🐦', '🐴'], 'חתול'],
      ['איפה היה החתול?', '🌳', ['🏠', '🚗'], 'על העץ']
    ]
  },
  {
    title: 'עוּגָה לְסָבְתָא',
    text: 'נועה אפתה עוגה ליום ההולדת של סבתא. היא שמה על העוגה תותים אדומים. סבתא אמרה: תודה רבה!',
    questions: [
      ['מה אפתה נועה?', '🎂', ['🍕', '🍪'], 'עוגה'],
      ['מה שמה נועה על העוגה?', '🍓', ['🍌', '🍫'], 'תותים'],
      ['בשביל מי הייתה העוגה?', '👵', ['👴', '👶'], 'סבתא']
    ]
  },
  {
    title: 'יוֹם גֶּשֶׁם',
    text: 'בחוץ ירד גשם חזק. יואב לבש מעיל ומגפיים, ולקח מטריה. הוא קפץ בשלוליות וצחק.',
    questions: [
      ['איך היה מזג האוויר?', '🌧️', ['☀️', '❄️'], 'גשם'],
      ['מה לקח יואב?', '☂️', ['⚽', '🎒'], 'מטריה'],
      ['מה לבש יואב על הרגליים?', '👢', ['👟', '🧦'], 'מגפיים']
    ]
  },
  {
    title: 'בֹּקֶר שֶׁל תָּמָר',
    text: 'בבוקר תמר אכלה ביצה ולחם, ושתתה כוס חלב. אחר כך היא נסעה לגן באוטובוס.',
    questions: [
      ['מה שתתה תמר?', '🥛', ['🧃', '☕'], 'חלב'],
      ['איך נסעה תמר לגן?', '🚌', ['🚗', '🚲'], 'באוטובוס'],
      ['מה אכלה תמר?', '🥚', ['🍕', '🍌'], 'ביצה']
    ]
  },
  {
    title: 'בַּחַוָּה',
    text: 'בחווה יש שלוש פרות וסוס אחד. בבוקר החקלאי נותן לפרות אוכל. התרנגולת מטילה ביצה.',
    questions: [
      ['כמה פרות יש בחווה?', '🐄🐄🐄', ['🐄🐄', '🐄🐄🐄🐄'], 'שלוש פרות'],
      ['מי הטילה ביצה?', '🐔', ['🐄', '🐴'], 'התרנגולת'],
      ['כמה סוסים יש בחווה?', '🐴', ['🐴🐴', '🐴🐴🐴'], 'סוס אחד']
    ]
  },
  {
    title: 'לִפְנֵי הַשֵּׁנָה',
    text: 'בלילה עמית לא הצליח להירדם. אמא קראה לו ספר על דוב קטן. עמית חיבק את הדובי שלו ונרדם.',
    questions: [
      ['מה עשתה אמא?', '📖', ['📺', '🎂'], 'קראה ספר'],
      ['על מי היה הספר?', '🐻', ['🦁', '🐰'], 'על דוב'],
      ['את מה חיבק עמית?', '🧸', ['⚽', '🐶'], 'את הדובי']
    ]
  },
  {
    title: 'בַּיָּם',
    text: 'בקיץ שירה נסעה עם אבא לים. הם בנו ארמון מחול, ואחר כך אכלו גלידה.',
    questions: [
      ['לאן נסעה שירה?', '🏖️', ['🏔️', '🏫'], 'לים'],
      ['עם מי נסעה שירה?', '👨', ['👩', '👵'], 'עם אבא'],
      ['מה אכלו אחר כך?', '🍦', ['🍉', '🍔'], 'גלידה']
    ]
  }
];

function pictureCount(text) {
  return [...new Intl.Segmenter().segment(text)].length;
}

// One story + one of its questions. The story and the question are spoken together, automatically.
export function generateStoryListening(story = pickRandom(STORIES), qIndex = Math.floor(Math.random() * story.questions.length)) {
  const [question, right, wrong, answerWord] = story.questions[qIndex];
  return {
    id: `heb_5_story_${STORIES.indexOf(story)}_${qIndex}`,
    category: 'hebrew',
    type: 'image_word_match',
    title: 'מקשיבים לסיפור',
    instructionHebrew: `הקשיבו לסיפור "${story.title}" וענו: ${question}`,
    // Shown for the parent; the child hears it (spoken automatically, 🔊 to hear again)
    targetWordVocalized: `<span style="font-size:0.6em">👂 ${story.title}</span>`,
    soundCue: `${story.text} ... ${question}`,
    autoSpeak: true,
    correctOptionId: right,
    feedbackNote: `${question} ${answerWord} ${right}`,
    // Pictures of several things (🐄🐄🐄 for "how many?") are drawn smaller so they fit the card
    options: shuffle([right, ...wrong]).map(e => ({ id: e, emoji: pictureCount(e) > 1 ? `<span style="font-size:26px;white-space:nowrap">${e}</span>` : e }))
  };
}

// "אני ___": [boy form, girl form]. Same picture idea for both, only the ending tells who is talking.
const SAY = [
  ['שָׂמֵחַ', 'שְׂמֵחָה'], ['עָיֵף', 'עֲיֵפָה'], ['רָעֵב', 'רְעֵבָה'], ['צָמֵא', 'צְמֵאָה'],
  ['הוֹלֵךְ לַגַּן', 'הוֹלֶכֶת לַגַּן'], ['קוֹפֵץ', 'קוֹפֶצֶת'], ['מְצַיֵּר', 'מְצַיֶּרֶת'], ['שָׁר', 'שָׁרָה'],
  ['אוֹכֵל תַּפּוּחַ', 'אוֹכֶלֶת תַּפּוּחַ'], ['גָּבוֹהַּ', 'גְּבוֹהָה'], ['רוֹקֵד', 'רוֹקֶדֶת'], ['מְשַׂחֵק בַּכַּדּוּר', 'מְשַׂחֶקֶת בַּכַּדּוּר']
];

export function generateWhoSaid() {
  const pair = pickRandom(SAY);
  const girl = Math.random() < 0.5;
  const sentence = `אֲנִי ${girl ? pair[1] : pair[0]}`;
  return {
    id: `heb_5_whosaid_${pair[0]}_${girl ? 'f' : 'm'}`,
    category: 'hebrew',
    type: 'image_word_match',
    title: 'מי אמר? ילד או ילדה',
    instructionHebrew: 'הקשיבו: מי אמר את זה – ילד או ילדה?',
    targetWordVocalized: `🗣️ ${sentence}`,
    soundCue: sentence,
    autoSpeak: true,
    correctOptionId: girl ? 'girl' : 'boy',
    feedbackNote: `${girl ? '👧' : '👦'} ${sentence} · ${girl ? '👦' : '👧'} אֲנִי ${girl ? pair[0] : pair[1]}`,
    options: [{ id: 'boy', emoji: '👦' }, { id: 'girl', emoji: '👧' }]
  };
}
