import test from 'node:test';
import assert from 'node:assert/strict';
import { MOCK_EXAM_DURATIONS, finishTime, formatTime, remainingSeconds } from '../lib/quiz-time.mjs';
import { gradeMockAttempt } from '../lib/mock-exam.mjs';
import { formatFieldAnswer, matchFieldAnswer, normalizeNumericText, validInputFields } from '../lib/question-fields.mjs';

test('supports 20-minute and 30-minute mock exam timers', () => {
  assert.deepEqual(MOCK_EXAM_DURATIONS, [20, 30]);
  const start = 1_000_000;
  const dur20 = 20 * 60 * 1000;
  const dur30 = 30 * 60 * 1000;

  assert.equal(remainingSeconds(start, start, dur20), 1200);
  assert.equal(remainingSeconds(start, start + 5 * 60 * 1000, dur20), 900);
  assert.equal(remainingSeconds(start, start + dur20 + 5000, dur20), 0);
  assert.equal(finishTime(start, start + dur20 + 5000, dur20), start + dur20);

  assert.equal(remainingSeconds(start, start, dur30), 1800);
  assert.equal(formatTime(remainingSeconds(start, start + 90_000, dur30)), '28:30');
});

test('gradeMockAttempt grades choice and integer-form questions accurately', () => {
  const questions = [
    {
      id: 'q1',
      sourceNumber: 1,
      prompt: 'Câu 1',
      options: [
        { key: 'A', text: 'Đáp án A' },
        { key: 'B', text: 'Đáp án B' },
      ],
      correctKey: 'A',
      explanation: 'Giải thích 1',
    },
    {
      id: 'q2',
      sourceNumber: 2,
      prompt: 'Câu 2',
      options: [
        { key: 'A', text: 'Đáp án A' },
        { key: 'B', text: 'Đáp án B' },
      ],
      correctKey: 'B',
      explanation: 'Giải thích 2',
    },
    {
      id: 'q3',
      sourceNumber: 3,
      prompt: 'Câu 3',
      options: [
        { key: 'A', text: 'Đáp án A' },
        { key: 'B', text: 'Đáp án B' },
      ],
      correctKey: 'A',
      explanation: 'Giải thích 3',
    },
    {
      id: 'q4',
      sourceNumber: 4,
      prompt: 'Câu 4 (điền)',
      options: [],
      correctKey: null,
      inputFields: [
        { key: 'n', label: 'n', type: 'integer', answer: 2 },
        { key: 'l', label: 'l', type: 'integer', answer: 1 },
      ],
      explanation: 'Giải thích 4',
    },
    {
      id: 'q5',
      sourceNumber: 5,
      prompt: 'Câu 5 (điền bỏ trống)',
      options: [],
      correctKey: null,
      inputFields: [{ key: 'm', label: 'm', type: 'integer', answer: 0 }],
      explanation: 'Giải thích 5',
    },
  ];

  const result = gradeMockAttempt(
    questions,
    { q1: 'A', q2: 'A' }, // q1 right, q2 wrong, q3 skipped
    { q4: { n: '2', l: '1' }, q5: { m: '' } }, // q4 right, q5 skipped
  );

  assert.equal(result.total, 5);
  assert.equal(result.correct, 2);
  assert.equal(result.wrong, 1);
  assert.equal(result.skipped, 2);
  assert.equal(result.score10, 4);
  assert.equal(result.review[0].isCorrect, true);
  assert.equal(result.review[1].isCorrect, false);
  assert.equal(result.review[1].isSkipped, false);
  assert.equal(result.review[2].isSkipped, true);
  assert.equal(result.review[3].isCorrect, true);
  assert.equal(result.review[4].isSkipped, true);
});

test('supports decimal numeric fields with comma/dot separators, units, and tolerance', () => {
  const fields = [
    { key: 'ph', label: 'pH dung dịch', type: 'number', answer: 4.76, tolerance: 0.02 },
    { key: 'dh', label: '$\\Delta H^\\circ$', type: 'number', answer: -285.8, tolerance: 0.2, unit: 'kJ/mol' },
    { key: 'n', label: '$n$', type: 'integer', answer: 3 },
  ];
  assert.equal(validInputFields(fields), true);
  assert.equal(normalizeNumericText(' −285,8 '), '-285,8');

  assert.equal(matchFieldAnswer(fields[0], '4,76'), true);
  assert.equal(matchFieldAnswer(fields[0], '4.74'), true);
  assert.equal(matchFieldAnswer(fields[0], '4.79'), false);
  assert.equal(matchFieldAnswer(fields[1], '-285,9'), true);
  assert.equal(matchFieldAnswer(fields[1], '−285.7'), true);
  assert.equal(matchFieldAnswer(fields[2], '3'), true);
  assert.equal(matchFieldAnswer(fields[2], '3.0'), false);
  assert.equal(formatFieldAnswer(fields[1]), '-285,8 kJ/mol');

  const questions = [
    {
      id: 'hoa-dec-1',
      sourceNumber: 999,
      prompt: 'Tính pH và $\\Delta H^\\circ$',
      options: [],
      correctKey: null,
      inputFields: fields,
      explanation: 'Giải thích',
    },
  ];
  assert.equal(gradeMockAttempt(questions, {}, { 'hoa-dec-1': { ph: '4,75', dh: '-285,9', n: '3' } }).correct, 1);
  assert.equal(gradeMockAttempt(questions, {}, { 'hoa-dec-1': { ph: '4,75', dh: '-285,9', n: '4' } }).wrong, 1);
  assert.equal(gradeMockAttempt(questions, {}, { 'hoa-dec-1': { ph: '', dh: '', n: '' } }).skipped, 1);
});
