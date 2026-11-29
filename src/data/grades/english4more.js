// More grade 4 English (A1, "Foundation"), from the curriculum gap map:
//  - there is / there are (with a picture to count)
//  - can / can't (ability: "A fish can swim. A fish can't fly.")
//  - prepositions of place: in, on, under, next to (a picture scene)
//  - short illustrated stories with questions ("understand short texts… with the help of illustrations")
import { shuffle } from '../../engine/random.js';
import { numberWord } from './english3more.js';

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Picture + sentence with a blank, text answers (an English card, left-to-right)
function pictureChoice({ id, title, instructionHebrew, instructionEnglish, picture, sentence, answer, wrong, full }) {
  return {
    id,
    category: 'english',
    type: 'image_word_match',
    showOptionLabels: true,
    bigLabels: true,
    title,
    instructionHebrew,
    instructionEnglish,
    targetWordVocalized: `<span style="display:inline-flex;flex-direction:column;align-items:center;gap:6px">` +
      `<span style="line-height:1.15">${picture}</span><span dir="ltr" style="font-size:0.55em">${sentence}</span></span>`,
    soundCue: full,
    hideWordAudio: true,
    lang: 'en-US',
    correctOptionId: answer,
    feedbackNote: `<span dir="ltr">${full}</span>`,
    options: shuffle([answer, ...wrong]).map(o => ({ id: o, emoji: '', label: o }))
  };
}

// ---- 1. There is / there are ----
const THINGS = [
  ['🍎', 'apple', 'apples'], ['🐱', 'cat', 'cats'], ['⚽', 'ball', 'balls'], ['🌳', 'tree', 'trees'],
  ['📚', 'book', 'books'], ['🐟', 'fish', 'fish'], ['🚗', 'car', 'cars'], ['🌸', 'flower', 'flowers'], ['🐶', 'dog', 'dogs']
];

export function generateThereIsAre() {
  const [emoji, one, many] = pickRandom(THINGS);
  const n = Math.random() < 0.4 ? 1 : 2 + Math.floor(Math.random() * 5);
  const answer = n === 1 ? 'is' : 'are';
  const amount = n === 1 ? (/^[aeiou]/.test(one) ? 'an' : 'a') : numberWord(n);
  const noun = n === 1 ? one : many;
  return pictureChoice({
    id: `eng_g4_there_${one}_${n}`,
    title: 'There is / There are',
    instructionHebrew: 'אחד או הרבה? הסתכלו בתמונה ובחרו את המילה החסרה.',
    instructionEnglish: 'Look at the picture. Choose is or are.',
    picture: `<span style="font-size:0.8em;letter-spacing:2px">${emoji.repeat(n)}</span>`,
    sentence: `There ___ ${amount} ${noun}.`,
    answer,
    wrong: [answer === 'is' ? 'are' : 'is', 'am'],
    full: `There ${answer} ${amount} ${noun}.`
  });
}

// ---- 2. can / can't ----
// [emoji, animal, can, can't]
const ABILITIES = [
  ['🐟', 'A fish', ['swim'], ['fly', 'walk', 'climb a tree']],
  ['🐦', 'A bird', ['fly', 'sing'], ['swim under the water']],
  ['🐶', 'A dog', ['run', 'swim'], ['fly', 'talk']],
  ['🐧', 'A penguin', ['swim', 'walk'], ['fly']],
  ['🐸', 'A frog', ['jump', 'swim'], ['fly', 'talk']],
  ['🐘', 'An elephant', ['walk', 'swim'], ['jump', 'fly']],
  ['🐍', 'A snake', ['swim'], ['walk', 'jump', 'fly']],
  ['🐱', 'A cat', ['climb a tree', 'run'], ['fly', 'talk']],
  ['🐢', 'A turtle', ['swim', 'walk'], ['fly', 'jump']],
  ['🐄', 'A cow', ['walk', 'run'], ['fly', 'climb a tree']]
];

export function generateCanCant() {
  const [emoji, who, cans, cants] = pickRandom(ABILITIES);
  const yes = Math.random() < 0.5;
  const verb = pickRandom(yes ? cans : cants);
  const answer = yes ? 'can' : "can't";
  return pictureChoice({
    id: `eng_g4_can_${who}_${verb}`,
    title: "can / can't",
    instructionHebrew: 'יכול או לא יכול? בחרו את המילה החסרה.',
    instructionEnglish: "Choose can or can't.",
    picture: emoji,
    sentence: `${who} ___ ${verb}.`,
    answer,
    wrong: [yes ? "can't" : 'can'],
    full: `${who} ${answer} ${verb}.`
  });
}

// ---- 3. Prepositions of place ----
// Absolute positions inside a 120×120 scene, like the gan "where is it?" pictures (src/engine/spatial.js)
const LAYOUTS = {
  in: { mover: 'left:41px;top:22px;font-size:36px;z-index:0', box: 'left:34px;top:46px;z-index:1' },
  on: { mover: 'left:38px;top:20px;z-index:1', box: 'left:34px;top:62px;z-index:0' },
  under: { mover: 'left:38px;top:72px', box: 'left:34px;top:6px' },
  'next to': { mover: 'left:72px;top:58px', box: 'left:4px;top:56px' }
};
const MOVERS = [['🐱', 'cat'], ['🐶', 'dog'], ['⚽', 'ball'], ['🧸', 'teddy bear']];
const BOXES = [['📦', 'box'], ['🧺', 'basket']];

function placeScene(mover, box, rel) {
  const l = LAYOUTS[rel];
  return `<span style="position:relative;display:inline-block;width:120px;height:120px;font-size:44px;line-height:1">` +
    `<span style="position:absolute;${l.box}">${box}</span><span style="position:absolute;${l.mover}">${mover}</span></span>`;
}

export function generatePrepositionPlace() {
  const [me, mn] = pickRandom(MOVERS);
  const [be, bn] = pickRandom(BOXES);
  const rel = pickRandom(Object.keys(LAYOUTS));
  const wrong = shuffle(Object.keys(LAYOUTS).filter(r => r !== rel)).slice(0, 2);
  return pictureChoice({
    id: `eng_g4_prep_${rel}_${mn}`,
    title: 'Where is it? (in, on, under, next to)',
    instructionHebrew: 'איפה זה? הסתכלו בתמונה ובחרו את המילה החסרה.',
    instructionEnglish: 'Where is it?',
    picture: placeScene(me, be, rel),
    sentence: `The ${mn} is ___ the ${bn}.`,
    answer: rel,
    wrong,
    full: `The ${mn} is ${rel} the ${bn}.`
  });
}

// ---- 4. Short illustrated stories ----
const STORIES = [
  {
    id: 'dog', title: "Tom's Dog", picture: '👦🐶⚽',
    text: 'Tom has a dog. The dog\'s name is Max. Max is big and brown. Every morning, Tom and Max go to the park. Max likes to run after the ball.',
    questions: [
      { prompt: "What is the dog's name?", options: ['Max', 'Tom', 'Ben'], correctIndex: 0 },
      { prompt: 'What color is Max?', options: ['black', 'brown', 'white'], correctIndex: 1 },
      { prompt: 'Where do Tom and Max go every morning?', options: ['to school', 'to the sea', 'to the park'], correctIndex: 2 }
    ]
  },
  {
    id: 'beach', title: 'At the Beach', picture: '☀️👧🌊',
    text: 'It is a hot day. Dana and her mom are at the beach. Dana swims in the sea. Mom sits under a big umbrella. Then they eat ice cream.',
    questions: [
      { prompt: 'What is the weather like?', options: ['cold', 'hot', 'rainy'], correctIndex: 1 },
      { prompt: 'Who swims in the sea?', options: ['Dana', 'Mom', 'Dad'], correctIndex: 0 },
      { prompt: 'What do they eat?', options: ['pizza', 'apples', 'ice cream'], correctIndex: 2 }
    ]
  },
  {
    id: 'room', title: 'My Room', picture: '🛏️📚🐱',
    text: 'This is my room. There is a bed and a desk. There are many books on the desk. My cat sleeps under the bed. I like my room!',
    questions: [
      { prompt: 'What is on the desk?', options: ['books', 'a cat', 'a ball'], correctIndex: 0 },
      { prompt: 'Where does the cat sleep?', options: ['on the desk', 'under the bed', 'in a box'], correctIndex: 1 },
      { prompt: 'How many beds are there?', options: ['three', 'two', 'one'], correctIndex: 2 }
    ]
  },
  {
    id: 'frog', title: 'Sam the Frog', picture: '🐸🌿💧',
    text: 'Sam is a little green frog. He lives in a pond. Sam can jump and swim, but he can\'t fly. He eats flies. At night, he sings with his friends.',
    questions: [
      { prompt: 'What color is Sam?', options: ['green', 'red', 'yellow'], correctIndex: 0 },
      { prompt: "What can't Sam do?", options: ['jump', 'swim', 'fly'], correctIndex: 2 },
      { prompt: 'Where does Sam live?', options: ['in a tree', 'in a pond', 'in a house'], correctIndex: 1 }
    ]
  },
  {
    id: 'party', title: 'The Birthday Party', picture: '🎂🎈🎁',
    text: 'Today is Noa\'s birthday. She is nine years old. Her friends come to the party. They play games and dance. Grandma brings a big chocolate cake.',
    questions: [
      { prompt: 'How old is Noa?', options: ['eight', 'nine', 'ten'], correctIndex: 1 },
      { prompt: 'What do the friends do?', options: ['play games and dance', 'read books', 'swim in the sea'], correctIndex: 0 },
      { prompt: 'Who brings the cake?', options: ['Mom', 'Noa', 'Grandma'], correctIndex: 2 }
    ]
  }
];

export function generateEnglishStory() {
  const s = pickRandom(STORIES);
  const qi = Math.floor(Math.random() * s.questions.length);
  const q = s.questions[qi];
  return {
    id: `eng_g4_story_${s.id}_q${qi + 1}`,
    category: 'english',
    type: 'reading_comprehension_question',
    title: `Story: ${s.title}`,
    passageTitle: s.title,
    passagePicture: s.picture,
    passageText: s.text,
    instructionHebrew: 'קראו את הסיפור באנגלית (אפשר להקשיב 🔊) וענו על השאלה:',
    prompt: q.prompt,
    options: q.options.map((label, idx) => ({ id: String(idx), label })),
    correctIndex: q.correctIndex
  };
}
