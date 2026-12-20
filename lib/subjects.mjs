export const DEFAULT_SUBJECT = 'ly-duoc';

export const SUBJECT_GROUPS = [
  { id: 'y-duoc', name: 'Khối Y – Dược' },
  { id: 'dai-cuong', name: 'Khối Đại cương' },
];

export const SUBJECTS = [
  {
    id: 'ly-duoc',
    name: 'Lý – Dược',
    group: 'y-duoc',
    storageKey: 'uni-quiz-bank-v2',
    seenKey: 'uni-quiz-seen-v1:ly-duoc',
    apiPath: '/api/quiz/bank',
  },
  {
    id: 'ly-duoc-hard',
    name: 'Lý – Dược · Nâng cao & Đánh đố',
    group: 'y-duoc',
    storageKey: 'uni-quiz-bank-v2:ly-duoc-hard',
    seenKey: 'uni-quiz-seen-v1:ly-duoc-hard',
    apiPath: '/api/quiz/bank?subject=ly-duoc-hard',
  },
  {
    id: 'hoa-vo-co',
    name: 'Hóa vô cơ – Dược',
    group: 'y-duoc',
    storageKey: 'uni-quiz-bank-v2:hoa-vo-co',
    seenKey: 'uni-quiz-seen-v1:hoa-vo-co',
    apiPath: '/api/quiz/bank?subject=hoa-vo-co',
  },
  {
    id: 'modul-y-duoc',
    name: 'Module Y Dược (YDCS1 – P1)',
    group: 'y-duoc',
    storageKey: 'uni-quiz-bank-v2:modul-y-duoc',
    seenKey: 'uni-quiz-seen-v1:modul-y-duoc',
    apiPath: '/api/quiz/bank?subject=modul-y-duoc',
  },
  {
    id: 'pldc',
    name: 'Pháp luật đại cương',
    group: 'dai-cuong',
    storageKey: 'uni-quiz-bank-v3:pldc-chat',
    seenKey: 'uni-quiz-seen-v2:pldc-chat',
    apiPath: '/api/quiz/bank?subject=pldc',
  },
  {
    id: 'pldc-hard',
    name: 'Pháp luật đại cương · Nâng cao & Đánh đố',
    group: 'dai-cuong',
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

export const HOA_VO_CO_CHAPTERS = [
  {
    id: 'hvc-nguyen-tu',
    shortName: 'Chương 1: Nguyên tử & BTH',
    name: 'Chương 1: Cấu tạo nguyên tử & Bảng tuần hoàn',
  },
  {
    id: 'hvc-lien-ket',
    shortName: 'Chương 2: Liên kết hóa học',
    name: 'Chương 2: Liên kết hóa học & Cấu trúc phân tử',
  },
  {
    id: 'hvc-dai-cuong',
    shortName: 'Chương 3: Định luật & Nồng độ',
    name: 'Chương 3: Định luật cơ bản, Khí lý tưởng & Đương lượng – Nồng độ',
  },
  {
    id: 'hvc-nhiet-dong',
    shortName: 'Chương 4: Nhiệt động hóa học',
    name: 'Chương 4: Nhiệt động lực học hóa học',
  },
  {
    id: 'hvc-dong-hoc-cb',
    shortName: 'Chương 5: Động học & Cân bằng',
    name: 'Chương 5: Động hóa học, Độ bền thuốc & Cân bằng hóa học',
  },
  {
    id: 'hvc-dung-dich-dien-hoa',
    shortName: 'Chương 6: Dung dịch & Điện hóa',
    name: 'Chương 6: Dung dịch, Acid – Base, Tích số tan & Điện hóa học',
  },
  {
    id: 'hvc-phuc-chat',
    shortName: 'Chương 7: Phức chất & Vô cơ Dược',
    name: 'Chương 7: Phức chất & Các hợp chất vô cơ trong Dược học',
  },
];

export const MODUL_Y_DUOC_CHAPTERS = [
  {
    id: 'dai-cuong-benh-sinh',
    shortName: 'Chương 1: Đại cương & Bệnh sinh',
    name: 'Chương 1: Đại cương cơ thể người & Bệnh sinh',
  },
  {
    id: 'dich-te-bao-dien-the',
    shortName: 'Chương 2: Dịch, Tế bào & Điện thế',
    name: 'Chương 2: Dịch cơ thể, Muối nước, Tế bào & Điện thế',
  },
  {
    id: 'viem-dieu-nhiet-sot',
    shortName: 'Chương 3: Viêm, Điều nhiệt & Sốt',
    name: 'Chương 3: Viêm, Điều nhiệt & Sốt',
  },
  {
    id: 'chuyen-hoa',
    shortName: 'Chương 4: Chuyển hóa & Năng lượng',
    name: 'Chương 4: Chuyển hóa năng lượng & Đái tháo đường',
  },
  {
    id: 'mau-tao-mau',
    shortName: 'Chương 5: Máu & Tạo máu',
    name: 'Chương 5: Máu, Nhóm máu & Rối loạn tạo máu',
  },
  {
    id: 'mien-dich',
    shortName: 'Chương 6: Miễn dịch & Quá mẫn',
    name: 'Chương 6: Miễn dịch, Bổ thể, Quá mẫn & Suy giảm miễn dịch',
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
  if (subjectId === 'hoa-vo-co') return HOA_VO_CO_CHAPTERS;
  if (subjectId === 'modul-y-duoc') return MODUL_Y_DUOC_CHAPTERS;
  if (subjectId === 'pldc') return PLDC_CHAPTERS;
  if (subjectId === 'pldc-hard') return PLDC_HARD_CHAPTERS;
  return [];
}

export function isValidChapterForSubject(subjectId, chapterId) {
  return getSubjectChapters(subjectId).some((chapter) => chapter.id === chapterId);
}
