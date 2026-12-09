export type SubjectId = 'ly-duoc' | 'ly-duoc-hard' | 'hoa-vo-co' | 'pldc' | 'pldc-hard';
export type PldcChapterId =
  | 'chuong-1'
  | 'chuong-2'
  | 'chuong-3'
  | 'chuong-4'
  | 'chuong-5'
  | 'chuong-6'
  | 'chat-luu'
  | 'van-chuyen'
  | 'nhiet-dong'
  | 'sieu-am'
  | 'dien-tu'
  | 'quang-hoc'
  | 'buc-xa'
  | 'nha-nuoc'
  | 'phap-luat'
  | 'quan-he-phap-luat'
  | 'quy-pham-van-ban'
  | 'vi-pham-trach-nhiem';

export type SubjectInfo = {
  id: SubjectId;
  name: string;
  storageKey: string;
  seenKey: string;
  apiPath: string;
};

export type PldcChapterInfo = {
  id: PldcChapterId;
  shortName: string;
  name: string;
};

export const DEFAULT_SUBJECT: SubjectId;
export const SUBJECTS: SubjectInfo[];
export const PLDC_CHAPTERS: PldcChapterInfo[];
export const PLDC_HARD_CHAPTERS: PldcChapterInfo[];
export const LY_DUOC_HARD_CHAPTERS: PldcChapterInfo[];
export function isValidSubject(id: unknown): id is SubjectId;
export function getSubject(id: unknown): SubjectInfo | null;
export function getSubjectChapters(subjectId: unknown): PldcChapterInfo[];
export function isValidChapterForSubject(subjectId: unknown, chapterId: unknown): boolean;
