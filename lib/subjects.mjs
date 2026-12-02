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

export const PLDC_CHAPTERS = [
  {
    id: 'nha-nuoc',
    shortName: 'Chương 1: Nhà nước',
    name: 'Những vấn đề cơ bản về Nhà nước và Nhà nước CHXHCN Việt Nam',
  },
  {
    id: 'phap-luat',
    shortName: 'Chương 2: Pháp luật',
    name: 'Những vấn đề cơ bản về pháp luật',
  },
  {
    id: 'quan-he-phap-luat',
    shortName: 'Chương 3: Quan hệ pháp luật',
    name: 'Quan hệ pháp luật',
  },
  {
    id: 'vi-pham-phap-luat',
    shortName: 'Chương 4: Vi phạm pháp luật',
    name: 'Vi phạm pháp luật',
  },
  {
    id: 'he-thong-phap-luat',
    shortName: 'Chương 5: Hệ thống pháp luật',
    name: 'Hệ thống pháp luật Việt Nam',
  },
];

export function isValidSubject(id) {
  return SUBJECTS.some((subject) => subject.id === id);
}

export function getSubject(id) {
  return SUBJECTS.find((subject) => subject.id === id) ?? null;
}

export function getPldcChapter(id) {
  return PLDC_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}
