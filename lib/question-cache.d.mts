import type { BankQuestion, Question } from './types';
import type { SubjectId } from './subjects.mjs';
export type CachedBank = { version: string; excluded: number; questions: BankQuestion[] };
export const CACHE_KEY: string;
export function validateCache(value: unknown): CachedBank;
export function readCache(storage: Pick<Storage, 'getItem'>, subject?: SubjectId): CachedBank | null;
export function writeCache(storage: Pick<Storage, 'setItem'>, bank: CachedBank, subject?: SubjectId): void;
export function refreshCache(current: CachedBank | null, storage: Pick<Storage, 'setItem'>, fetcher?: typeof fetch, subject?: SubjectId): Promise<CachedBank>;
export function sampleCachedQuestions(bank: CachedBank): Question[];
