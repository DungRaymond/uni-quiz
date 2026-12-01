import type { BankQuestion, Question } from './types';
import type { SubjectId } from './subjects.mjs';
export type CachedBank = { version: string; excluded: number; questions: BankQuestion[] };
export const CACHE_KEY: string;
export function validateCache(value: unknown): CachedBank;
export function readCache(storage: Pick<Storage, 'getItem'>, subject?: SubjectId): CachedBank | null;
export function writeCache(storage: Pick<Storage, 'setItem'>, bank: CachedBank, subject?: SubjectId): void;
export function refreshCache(current: CachedBank | null, storage: Pick<Storage, 'setItem'>, fetcher?: typeof fetch, subject?: SubjectId): Promise<CachedBank>;
export function sampleCachedQuestions(bank: CachedBank): Question[];
export function readSeenIds(storage: Pick<Storage, 'getItem'>, subject?: SubjectId, scopeKey?: string): Set<string>;
export function writeSeenIds(storage: Pick<Storage, 'setItem'>, ids: Iterable<string>, subject?: SubjectId, scopeKey?: string): void;
export function sampleUnseenQuestions(
  bank: { questions: Question[] },
  storage: Pick<Storage, 'getItem' | 'setItem'>,
  subject?: SubjectId,
  count?: number,
  scopeKey?: string,
): { questions: Question[]; seenCount: number; cycled: boolean };
