// Basic Russian (gan level — enrichment; Russian is not part of the Ministry curriculum).
// Same idea as age-5 English: hear + see a Russian word → pick the picture from the same topic; plus
// upper/lower-case Cyrillic letter matching. Pictures and Hebrew meanings come from the English word bank.
import { ENGLISH_VOCABULARY_TOPICS, topicHebrewName, simpleTopics } from './english.js';
import { pickOddOneOut } from '../../engine/oddOneOut.js';
import { shuffle } from '../../engine/random.js';
import { toFindInPicture } from '../../engine/findInPicture.js';

// Russian word per English bank word, by topic ('orange' the colour ≠ 'orange' the fruit)
const RUSSIAN_WORDS = {
  colors: { red: 'красный', blue: 'синий', green: 'зелёный', yellow: 'жёлтый', orange: 'оранжевый', purple: 'фиолетовый', brown: 'коричневый', black: 'чёрный', white: 'белый' },
  fruits: { apple: 'яблоко', banana: 'банан', orange: 'апельсин', grapes: 'виноград', strawberry: 'клубника', watermelon: 'арбуз', lemon: 'лимон', pear: 'груша', cherry: 'вишня', peach: 'персик', pineapple: 'ананас', mango: 'манго', kiwi: 'киви', coconut: 'кокос', avocado: 'авокадо', melon: 'дыня' },
  vegetables: { carrot: 'морковь', tomato: 'помидор', cucumber: 'огурец', corn: 'кукуруза', potato: 'картошка', onion: 'лук', garlic: 'чеснок', broccoli: 'брокколи', eggplant: 'баклажан', mushroom: 'гриб', lettuce: 'салат', pepper: 'перец' },
  animals: { cat: 'кошка', dog: 'собака', fish: 'рыба', bird: 'птица', cow: 'корова', horse: 'лошадь', lion: 'лев', elephant: 'слон', monkey: 'обезьяна', rabbit: 'кролик', duck: 'утка', frog: 'лягушка', pig: 'свинья', sheep: 'овца', bear: 'медведь', chicken: 'курица', snake: 'змея', turtle: 'черепаха', mouse: 'мышь', giraffe: 'жираф', tiger: 'тигр', zebra: 'зебра', owl: 'сова', fox: 'лиса', wolf: 'волк', camel: 'верблюд', kangaroo: 'кенгуру', hedgehog: 'ёжик', goat: 'коза', panda: 'панда', crocodile: 'крокодил', dinosaur: 'динозавр' },
  bugs: { butterfly: 'бабочка', bee: 'пчела', ant: 'муравей', spider: 'паук', ladybug: 'божья коровка', snail: 'улитка', caterpillar: 'гусеница' },
  sea: { whale: 'кит', dolphin: 'дельфин', octopus: 'осьминог', crab: 'краб', shark: 'акула', shell: 'ракушка', shrimp: 'креветка', penguin: 'пингвин' },
  food: { bread: 'хлеб', milk: 'молоко', egg: 'яйцо', cheese: 'сыр', pizza: 'пицца', cake: 'торт', 'ice cream': 'мороженое', cookie: 'печенье', candy: 'конфета', water: 'вода', sandwich: 'бутерброд', soup: 'суп', rice: 'рис', pasta: 'макароны', chocolate: 'шоколад', honey: 'мёд', juice: 'сок', popcorn: 'попкорн', hamburger: 'гамбургер', donut: 'пончик' },
  body: { eye: 'глаз', ear: 'ухо', nose: 'нос', mouth: 'рот', hand: 'рука', leg: 'нога', tooth: 'зуб', tongue: 'язык', finger: 'палец' },
  clothes: { shirt: 'футболка', pants: 'штаны', dress: 'платье', hat: 'кепка', shoes: 'кроссовки', socks: 'носки', coat: 'куртка', glasses: 'очки', scarf: 'шарф', gloves: 'перчатки', boots: 'сапоги', crown: 'корона', tie: 'галстук', shorts: 'шорты' },
  toys: { ball: 'мяч', balloon: 'шарик', book: 'книга', pencil: 'карандаш', bag: 'рюкзак', 'teddy bear': 'мишка', house: 'дом', bed: 'кровать', door: 'дверь', key: 'ключ', clock: 'часы', phone: 'телефон', kite: 'воздушный змей', drum: 'барабан', puzzle: 'пазл', guitar: 'гитара', robot: 'робот', gift: 'подарок', scissors: 'ножницы', chair: 'стул', spoon: 'ложка', TV: 'телевизор' },
  transport: { car: 'машина', bus: 'автобус', train: 'поезд', plane: 'самолёт', boat: 'лодка', bike: 'велосипед', truck: 'грузовик', rocket: 'ракета', helicopter: 'вертолёт', taxi: 'такси', ambulance: 'скорая помощь', 'fire truck': 'пожарная машина', 'police car': 'полицейская машина', ship: 'корабль', tractor: 'трактор', scooter: 'самокат', motorcycle: 'мотоцикл' },
  nature: { sun: 'солнце', moon: 'луна', star: 'звезда', cloud: 'облако', rain: 'дождь', snow: 'снег', rainbow: 'радуга', tree: 'дерево', flower: 'цветок', sea: 'море', mountain: 'гора', fire: 'огонь', leaf: 'лист', wind: 'ветер', cactus: 'кактус', lightning: 'молния', umbrella: 'зонтик', earth: 'Земля' },
  shapes: { circle: 'круг', square: 'квадрат', triangle: 'треугольник', star: 'звезда', heart: 'сердце', diamond: 'ромб' },
  actions: { run: 'бегать', walk: 'ходить', swim: 'плавать', dance: 'танцевать', sing: 'петь', clap: 'хлопать', sleep: 'спать', write: 'писать', ride: 'кататься', climb: 'лазать', read: 'читать', cook: 'готовить', eat: 'есть', drink: 'пить', draw: 'рисовать', play: 'играть', laugh: 'смеяться', cry: 'плакать', wash: 'мыться' },
  family: { mom: 'мама', dad: 'папа', baby: 'малыш', grandma: 'бабушка', grandpa: 'дедушка', boy: 'мальчик', girl: 'девочка', family: 'семья', teacher: 'учительница', doctor: 'врач' },
  numbers: { zero: 'ноль', one: 'один', two: 'два', three: 'три', four: 'четыре', five: 'пять', six: 'шесть', seven: 'семь', eight: 'восемь', nine: 'девять', ten: 'десять' },
  greetings: { hello: 'привет', 'thank you': 'спасибо', yes: 'да', no: 'нет', 'good morning': 'доброе утро', 'good night': 'спокойной ночи', OK: 'хорошо', stop: 'стоп' }
};

// Card titles: Hebrew topic name + Russian
const RUSSIAN_TOPIC_NAMES = {
  colors: 'Цвета', fruits: 'Фрукты', vegetables: 'Овощи', animals: 'Животные', bugs: 'Насекомые', sea: 'Морские животные',
  food: 'Еда', body: 'Тело', clothes: 'Одежда', toys: 'Игрушки и дом', transport: 'Транспорт', nature: 'Природа',
  shapes: 'Фигуры', actions: 'Действия', family: 'Семья', numbers: 'Числа', greetings: 'Слова'
};

// A topic as { title, words: [{ word (Russian), emoji, he }] }, built from the English bank.
// words: English word -> Russian word, or [Russian word, Hebrew meaning] when the Hebrew differs from the bank's
function buildTopic(key, words, russianName) {
  const english = ENGLISH_VOCABULARY_TOPICS[key];
  const hebrewName = (english.title.match(/\((.+)\)/) || [null, ''])[1];
  return {
    title: `${hebrewName} (${russianName})`,
    words: english.words.filter(w => words[w.word]).map(w => {
      const [word, he] = [].concat(words[w.word]);
      return { word, emoji: w.emoji, he: he || w.he };
    })
  };
}

export const RUSSIAN_VOCABULARY_TOPICS = Object.fromEntries(
  Object.entries(RUSSIAN_WORDS).map(([key, words]) => [key, buildTopic(key, words, RUSSIAN_TOPIC_NAMES[key])]));

// Feelings agree with the child's gender (весёлый / весёлая), so this topic is only used when the profile
// says boy or girl. [boy, girl, Hebrew for a girl]; "мне холодно / жарко" is the same for both.
const RUSSIAN_FEELINGS = {
  happy: ['весёлый', 'весёлая', 'שמחה'], sad: ['грустный', 'грустная', 'עצובה'], angry: ['сердитый', 'сердитая', 'כועסת'],
  scared: ['испуганный', 'испуганная', 'מפחדת'], surprised: ['удивлённый', 'удивлённая', 'מופתעת'],
  tired: ['уставший', 'уставшая', 'עייפה'], sick: ['больной', 'больная', 'חולה'], silly: ['смешной', 'смешная', 'מצחיקה'],
  cold: ['мне холодно', 'мне холодно'], hot: ['мне жарко', 'мне жарко']
};

// All topics for a child: gender is 'boy', 'girl' or anything else (unknown → no feelings topic)
export function russianTopicsFor(gender) {
  if (gender !== 'boy' && gender !== 'girl') return RUSSIAN_VOCABULARY_TOPICS;
  const words = Object.fromEntries(Object.entries(RUSSIAN_FEELINGS).map(([en, [boy, girl, heGirl]]) =>
    [en, gender === 'boy' ? boy : [girl, heGirl]]));
  return { ...RUSSIAN_VOCABULARY_TOPICS, feelings: buildTopic('feelings', words, 'Чувства') };
}

const RUSSIAN_ALPHABET = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'.split('');

// Lower-case letters that look alike — used as preferred distractors
const LOOKALIKE_LETTERS = {
  'и': ['й', 'п'], 'й': ['и'], 'е': ['ё', 'э'], 'ё': ['е'], 'ш': ['щ', 'и'], 'щ': ['ш'],
  'ь': ['ъ', 'ы', 'б'], 'ъ': ['ь'], 'ы': ['ь'], 'б': ['в', 'ь'], 'в': ['б'], 'п': ['н', 'л'], 'н': ['п'],
  'л': ['п', 'д'], 'д': ['л'], 'з': ['э', 'е'], 'э': ['з', 'е'], 'р': ['ф'], 'ф': ['р']
};

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Hear + see a Russian word → pick its picture (3 options from the same topic)
export function generateRussianWordMatch(topicKey, targetWord = null, topics = RUSSIAN_VOCABULARY_TOPICS) {
  const topic = topics[topicKey];
  const target = targetWord || pickRandom(topic.words);
  const distractors = shuffle(topic.words.filter(w => w.word !== target.word)).slice(0, 2);
  return {
    id: `rus_5_${topicKey}_${target.word.replace(/\s+/g, '_')}`,
    ageGroup: '5',
    category: 'russian',
    type: 'image_word_match',
    title: topic.title,
    instructionHebrew: 'הקשיבו למילה ברוסית ובחרו את התמונה המתאימה:',
    targetWordVocalized: target.word.toUpperCase(),
    soundCue: target.word,
    lang: 'ru-RU',
    correctOptionId: target.word,
    correctAnswerHebrew: target.he,
    options: shuffle([target, ...distractors]).map(w => ({ id: w.word, emoji: w.emoji }))
  };
}

// Picture → word (reading): see the picture, choose its written Russian word from the same topic
export function generateRussianPictureToWord(topicKey, target, topics = RUSSIAN_VOCABULARY_TOPICS) {
  const words = topics[topicKey].words;
  const distractors = shuffle(words.filter(w => w.word !== target.word && w.emoji !== target.emoji)).slice(0, 2);
  return {
    id: `rus_read_${topicKey}_${target.word.replace(/\s+/g, '_')}`,
    category: 'russian',
    type: 'image_word_match',
    showOptionLabels: true,
    hideWordAudio: true, // hearing the word would give the answer away
    title: 'קוראים מילה (Читаем)',
    instructionHebrew: 'איזו מילה ברוסית מתאימה לתמונה? קראו ובחרו:',
    targetWordVocalized: `<span style="font-size:1.8em;line-height:1">${target.emoji}</span>`,
    lang: 'ru-RU',
    correctOptionId: target.word,
    revealWord: target.word,
    correctAnswerHebrew: target.he,
    options: shuffle([target, ...distractors]).map(w => ({ id: w.word, emoji: '', label: w.word }))
  };
}

// Odd one out: 3 pictures of one kind + 1 that doesn't belong, each with its Russian word
export function generateRussianOddOneOut(topics = RUSSIAN_VOCABULARY_TOPICS) {
  const { groupKey, group, odd } = pickOddOneOut(topics);
  return {
    id: `rus_odd_${odd.word.replace(/\s+/g, '_')}`,
    category: 'russian',
    type: 'image_word_match',
    showOptionLabels: true,
    title: 'מה לא שייך? (Что лишнее?)',
    instructionHebrew: 'שלוש תמונות שייכות לאותה קבוצה. איזו תמונה לא שייכת?',
    targetWordVocalized: '<span style="font-size:0.55em;white-space:nowrap">Что лишнее? 🤔</span>',
    soundCue: 'Что лишнее?',
    lang: 'ru-RU',
    correctOptionId: odd.word,
    feedbackNote: `${group.map(w => w.emoji).join(' ')} – ${topicHebrewName(groupKey)}<br>${odd.emoji} ${odd.word} = ${odd.he}`,
    options: shuffle([...group, odd]).map(w => ({ id: w.word, emoji: w.emoji, label: w.word }))
  };
}

// Upper-case → lower-case Cyrillic letter (3 options, a look-alike when there is one)
export function generateRussianLetterMatch(letter = null) {
  const target = letter || pickRandom(RUSSIAN_ALPHABET);
  const lookalikes = shuffle(LOOKALIKE_LETTERS[target] || []);
  const others = shuffle(RUSSIAN_ALPHABET.filter(l => l !== target && !lookalikes.includes(l)));
  const distractors = [...lookalikes, ...others].slice(0, 2);
  return {
    id: `rus_5_letter_${target}`,
    ageGroup: '5',
    category: 'russian',
    type: 'image_word_match',
    title: 'אותיות (Буквы)',
    instructionHebrew: `איזו אות קטנה מתאימה לאות הגדולה ${target.toUpperCase()}?`,
    targetWordVocalized: target.toUpperCase(),
    soundCue: `Буква ${target.toUpperCase()}`,
    lang: 'ru-RU',
    correctOptionId: target,
    options: shuffle([target, ...distractors]).map(l => ({ id: l, emoji: l }))
  };
}

// A round mixes topics (no topic repeats until all are used, no word repeats). Every 5 questions include
// 1 letter question, and for readers 1 odd-one-out. options.gender ('boy' / 'girl') adds the feelings topic
// in the matching form; options.reading (children who read, grade 2+) turns 1 word question in 5 into
// picture → word and adds the odd-one-out (its pictures carry written Russian words, so it only teaches
// Russian to a child who can read them).
// options.kindergarten: every question is "hear the word → tap the picture", spoken automatically, from the
// simple everyday topics only, with no letter questions.
export function getRussianAge5Exercises(count = 20, options = {}) {
  const kindergarten = Boolean(options.kindergarten);
  const allTopics = russianTopicsFor(options.gender);
  const topics = kindergarten ? simpleTopics(allTopics) : allTopics;
  const topicKeys = Object.keys(topics);
  let topicQueue = [];
  const usedWords = new Set();
  const usedLetters = new Set();
  const list = [];
  for (let i = 0; i < count; i++) {
    if (!kindergarten && i % 5 === 4) {
      let letter;
      do { letter = pickRandom(RUSSIAN_ALPHABET); } while (usedLetters.has(letter));
      usedLetters.add(letter);
      list.push(generateRussianLetterMatch(letter));
      continue;
    }
    if (options.reading && i % 5 === 2) {
      let ex = generateRussianOddOneOut(topics);
      for (let tries = 0; tries < 10 && usedWords.has(ex.correctOptionId); tries++) ex = generateRussianOddOneOut(topics);
      usedWords.add(ex.correctOptionId);
      list.push(ex);
      continue;
    }
    if (topicQueue.length === 0) topicQueue = shuffle(topicKeys);
    const topicKey = topicQueue.pop();
    const words = topics[topicKey].words;
    const fresh = words.filter(w => !usedWords.has(w.word));
    const target = pickRandom(fresh.length ? fresh : words);
    usedWords.add(target.word);
    const generate = options.reading && i % 5 === 1 ? generateRussianPictureToWord : generateRussianWordMatch;
    let ex = generate(topicKey, target, topics);
    if (kindergarten) ex = { ...ex, autoSpeak: true };
    // Every 3rd question (gan) or 5th (older) is "find it in the picture"
    if (generate === generateRussianWordMatch && (kindergarten ? i % 3 === 2 : i % 5 === 3)) ex = toFindInPicture(ex, topicKey, words);
    list.push(ex);
  }
  return list;
}
