// Grade 2 Math (כיתה ב' — new math program): numbers to 1,000, comparing with < > =, add/subtract
// within 100, multiplication as equal groups, the ×2/×4/×5/×10 facts and division, half, the clock.
import {
  generateGrade2PlaceValue,
  generateGrade2CompareSymbols,
  generateGrade2AddSub100,
  generateGrade2Facts,
  generateGrade2Groups,
  generateGrade2Half,
  generateGrade2Clock
} from '../../engine/grade2_math.js';
// The number line, bar charts, word problems, money and the digital clock
import {
  generateGrade2NumberLine, generateGrade2Data, generateGrade2WordProblem, generateGrade2Money, generateGrade2DigitalClock
} from '../../engine/grade12_more.js';
import { mixRound } from './roundUtils.js';

export function getMathGrade2Exercises(count = 20) {
  return mixRound(count, [
    generateGrade2AddSub100,
    generateGrade2Facts,
    generateGrade2PlaceValue,
    generateGrade2NumberLine,
    generateGrade2Groups,
    generateGrade2WordProblem,
    generateGrade2CompareSymbols,
    generateGrade2Data,
    generateGrade2DigitalClock,
    generateGrade2Facts,
    generateGrade2Clock,
    generateGrade2Money,
    generateGrade2AddSub100,
    generateGrade2Half
  ]);
}
