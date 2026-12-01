export const DEFAULT_SUBJECT = 'ly-duoc';

export const SUBJECTS = [
  {
    id: 'ly-duoc',
    name: 'Lý – Dược',
    storageKey: 'uni-quiz-bank-v2',
    seenKey: 'uni-quiz-seen-v1:ly-duoc',
    apiPath: '/api/quiz/bank',
  },
  {
    id: 'pldc',
    name: 'Pháp luật đại cương',
    storageKey: 'uni-quiz-bank-v2:pldc',
    seenKey: 'uni-quiz-seen-v1:pldc',
    apiPath: '/api/quiz/bank?subject=pldc',
  },
];

export function isValidSubject(id) {
  return SUBJECTS.some((subject) => subject.id === id);
}

export function getSubject(id) {
  return SUBJECTS.find((subject) => subject.id === id) ?? null;
}
