// "Find it in the picture" (גן, no reading needed): the word is spoken and the child taps that thing in a
// small scene — 6 pictures scattered over a themed background (a farm for animals, a kitchen table for food...).
// The right one gets a green circle, like circling the answer on a worksheet.
// It turns an ordinary word → picture question into a scene with more pictures from the same topic.
import { shuffle } from './random.js';

// Background per topic: [sky / wall colour, ground / table colour, where the ground starts (%)]
const THEMES = {
  animals: ['#bae6fd', '#86efac', 48],     // farm: sky and grass
  family: ['#bae6fd', '#86efac', 48],      // park
  fruits: ['#fef3c7', '#d6a35c', 52],      // kitchen wall and wooden table
  vegetables: ['#fef3c7', '#d6a35c', 52],
  food: ['#fef3c7', '#d6a35c', 52],
  transport: ['#bfdbfe', '#94a3b8', 50],   // sky and road
  clothes: ['#fbcfe8', '#e7c9a0', 55],     // bedroom wall and floor
  colors: ['#e0f2fe', '#bae6fd', 100]      // just sky (balloon-like circles)
};

export function hasPictureScene(topicKey) {
  return Boolean(THEMES[topicKey]);
}

// 3 columns × 2 rows, each picture nudged a little inside its cell so the scene looks hand-placed, not a grid
function scatter(count) {
  const jitter = (range) => (Math.random() * 2 - 1) * range;
  return Array.from({ length: count }, (_, i) => ({
    x: Math.round(((i % 3) + 0.5) * (100 / 3) + jitter(6)),
    y: Math.round((i < 3 ? 28 : 72) + jitter(7)),
    rotate: Math.round(jitter(10))
  }));
}

// ex: a word → picture question whose options' ids are words of topicKey (as made by the word-match generators).
// words: that topic's word list ({ word, emoji }). Returns ex unchanged when the topic has no scene.
export function toFindInPicture(ex, topicKey, words, count = 6) {
  const theme = THEMES[topicKey];
  const target = words.find(w => w.word === ex.correctOptionId);
  if (!theme || !target) return ex;
  const others = [];
  for (const w of shuffle(words)) {
    if (others.length === count - 1) break;
    if (w.word !== target.word && w.emoji !== target.emoji && !others.some(o => o.emoji === w.emoji)) others.push(w);
  }
  const spots = scatter(others.length + 1);
  const options = shuffle([target, ...others]).map((w, i) => ({ id: w.word, emoji: w.emoji, ...spots[i] }));
  return {
    ...ex,
    id: `${ex.id}_find`,
    layout: 'scene',
    scene: { sky: theme[0], ground: theme[1], horizon: theme[2] },
    instructionHebrew: 'הקשיבו למילה ומצאו אותה בתמונה:',
    autoSpeak: true,
    options
  };
}
