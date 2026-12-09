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
    storageKey: 'uni-quiz-bank-v3:pldc-chat',
    seenKey: 'uni-quiz-seen-v2:pldc-chat',
    apiPath: '/api/quiz/bank?subject=pldc',
  },
  {
    id: 'ly-duoc-hard',
    name: 'Lý – Dược · Nâng cao & Đánh đố',
    storageKey: 'uni-quiz-bank-v2:ly-duoc-hard',
    seenKey: 'uni-quiz-seen-v1:ly-duoc-hard',
    apiPath: '/api/quiz/bank?subject=ly-duoc-hard',
  },
  {
    id: 'hoa-vo-co',
    name: 'Hóa vô cơ – Dược',
    storageKey: 'uni-quiz-bank-v2:hoa-vo-co',
    seenKey: 'uni-quiz-seen-v1:hoa-vo-co',
    apiPath: '/api/quiz/bank?subject=hoa-vo-co',
  },
  {
    id: 'pldc-hard',
    name: 'Pháp luật đại cương · Nâng cao & Đánh đố',
    storageKey: 'uni-quiz-bank-v2:pldc-hard',
    seenKey: 'uni-quiz-seen-v1:pldc-hard',
    apiPath: '/api/quiz/bank?subject=pldc-hard',
  },
];

export const PLDC_CHAPTERS = [
  {
    id: 'chuong-1',
    shortName: 'Chương 1: Nhà nước',
    name: 'Những vấn đề cơ bản về Nhà nước',
  },
  {
    id: 'chuong-2',
    shortName: 'Chương 2: Pháp luật',
    name: 'Những vấn đề cơ bản về pháp luật',
  },
  {
    id: 'chuong-3',
    shortName: 'Chương 3: Quy phạm và văn bản',
    name: 'Quy phạm và văn bản quy phạm pháp luật',
  },
  {
    id: 'chuong-4',
    shortName: 'Chương 4: Quan hệ pháp luật',
    name: 'Quan hệ pháp luật',
  },
  {
    id: 'chuong-5',
    shortName: 'Chương 5: Vi phạm pháp luật',
    name: 'Vi phạm pháp luật và trách nhiệm pháp lý',
  },
  {
    id: 'chuong-6',
    shortName: 'Chương 6: Các ngành luật',
    name: 'Các ngành luật trong hệ thống pháp luật Việt Nam',
  },
];

export const PLDC_HARD_CHAPTERS = [
  {
    id: 'nha-nuoc',
    shortName: 'Chương 1: Nhà nước',
    name: 'Chương 1: Nhà nước và Bộ máy Nhà nước',
  },
  {
    id: 'phap-luat',
    shortName: 'Chương 2: Pháp luật',
    name: 'Chương 2: Những vấn đề cơ bản về Pháp luật',
  },
  {
    id: 'quy-pham-van-ban',
    shortName: 'Chương 3: Quy phạm & Văn bản',
    name: 'Chương 3: Quy phạm và Văn bản quy phạm pháp luật',
  },
  {
    id: 'quan-he-phap-luat',
    shortName: 'Chương 4: Quan hệ pháp luật',
    name: 'Chương 4: Quan hệ pháp luật và Sự kiện pháp lý',
  },
  {
    id: 'vi-pham-trach-nhiem',
    shortName: 'Chương 5: Vi phạm & Trách nhiệm',
    name: 'Chương 5: Vi phạm pháp luật và Trách nhiệm pháp lý',
  },
];

export const LY_DUOC_HARD_CHAPTERS = [
  {
    id: 'chat-luu',
    shortName: 'Chương 1: Chất lưu',
    name: 'Chương 1: Cơ học chất lưu trong ngành dược',
  },
  {
    id: 'van-chuyen',
    shortName: 'Chương 2: Vận chuyển & ADME',
    name: 'Chương 2: Vận chuyển vật chất và dược động học',
  },
  {
    id: 'nhiet-dong',
    shortName: 'Chương 3: Nhiệt động lực',
    name: 'Chương 3: Nhiệt động lực học trong ngành dược',
  },
  {
    id: 'sieu-am',
    shortName: 'Chương 4: Siêu âm',
    name: 'Chương 4: Siêu âm trong y dược học',
  },
  {
    id: 'dien-tu',
    shortName: 'Chương 5: Điện & Từ',
    name: 'Chương 5: Điện và từ trong y - dược học',
  },
  {
    id: 'quang-hoc',
    shortName: 'Chương 6: Quang học & Phổ',
    name: 'Chương 6: Quang học và các phương pháp phân tích phổ',
  },
  {
    id: 'buc-xa',
    shortName: 'Chương 7: Bức xạ ion hóa',
    name: 'Chương 7: Bức xạ ion hóa trong y dược học',
  },
];

export function isValidSubject(id) {
  return SUBJECTS.some((subject) => subject.id === id);
}

export function getSubject(id) {
  return SUBJECTS.find((subject) => subject.id === id) ?? null;
}

export function getSubjectChapters(subjectId) {
  if (subjectId === 'ly-duoc-hard') return LY_DUOC_HARD_CHAPTERS;
  if (subjectId === 'pldc') return PLDC_CHAPTERS;
  if (subjectId === 'pldc-hard') return PLDC_HARD_CHAPTERS;
  return [];
}

export function isValidChapterForSubject(subjectId, chapterId) {
  return getSubjectChapters(subjectId).some((chapter) => chapter.id === chapterId);
}
