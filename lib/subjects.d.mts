export type SubjectId = 'ly-duoc' | 'pldc';
export type PldcChapterId =
  | 'nha-nuoc'
  | 'phap-luat'
  | 'quan-he-phap-luat'
  | 'vi-pham-phap-luat'
  | 'he-thong-phap-luat';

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
export function isValidSubject(id: unknown): id is SubjectId;
export function getSubject(id: unknown): SubjectInfo | null;
export function getPldcChapter(id: unknown): PldcChapterInfo | null;
