// Grade 1 Math (כיתה א' — new math program): numbers to 100, sequences, comparing in words,
// addition/subtraction within 20, whole tens, the clock (whole hours), comparing lengths, picture patterns,
// quick count to 20 with ten-frames.
import {
  generateGrade1Sequence,
  generateGrade1CompareWords,
  generateGrade1AddSub20,
  generateGrade1Tens,
  generateGrade1Clock,
  generateGrade1Length
} from '../../engine/grade1_math.js';
import { generatePattern } from '../../engine/patterns.js';
import { generateTenFrame } from '../../engine/tenFrame.js';
// The number line, picture graphs, word problems and hours passed
import { generateGrade1NumberLine, generateGrade1Data, generateGrade1WordProblem, generateGrade1HoursPassed } from '../../engine/grade12_more.js';
import { mixRound } from './roundUtils.js';

export function getMathGrade1Exercises(count = 20) {
  return mixRound(count, [
    () => generatePattern(['AAB', 'ABB', 'ABC', 'AABB']),
    () => generateTenFrame({ min: 6, max: 20, flashMs: 2500 }),
    generateGrade1AddSub20,
    generateGrade1Sequence,
    generateGrade1Data,
    generateGrade1CompareWords,
    generateGrade1WordProblem,
    generateGrade1Clock,
    generateGrade1NumberLine,
    generateGrade1AddSub20,
    generateGrade1Tens,
    generateGrade1HoursPassed,
    generateGrade1Length
  ]);
}
