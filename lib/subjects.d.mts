export type SubjectId = 'ly-duoc' | 'pldc';

export type SubjectInfo = {
  id: SubjectId;
  name: string;
  storageKey: string;
  seenKey: string;
  apiPath: string;
};

export const DEFAULT_SUBJECT: SubjectId;
export const SUBJECTS: SubjectInfo[];
export function isValidSubject(id: unknown): id is SubjectId;
export function getSubject(id: unknown): SubjectInfo | null;
