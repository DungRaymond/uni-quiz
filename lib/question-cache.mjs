import { DEFAULT_SUBJECT, getSubject } from './subjects.mjs';
import { validIntegerFields } from './question-fields.mjs';

export const CACHE_KEY = 'uni-quiz-bank-v2';

export function validateCache(value) {
  if (!value || typeof value.version !== 'string' || !/^[a-f0-9]{64}$/.test(value.version)
    || !Number.isInteger(value.excluded) || value.excluded < 0 || !Array.isArray(value.questions)
    || value.questions.length < 40) throw new Error('Cache ngân hàng không hợp lệ.');
  const ids = new Set();
  const questions = value.questions.map((question) => {
    if (!question || typeof question.id !== 'string' || !question.id || ids.has(question.id)
      || !Number.isInteger(question.sourceNumber) || question.sourceNumber < 1
      || typeof question.prompt !== 'string' || !question.prompt.trim()
      || !Array.isArray(question.options)) {
      throw new Error('Cache câu hỏi không hợp lệ.');
    }
    ids.add(question.id);
    const correctKey = question.correctKey ?? question.answerKey ?? question.correct_key ?? question.question_answer_keys?.correct_key;
    const explanation = question.explanation ?? question.answerExplanation ?? question.answer_explanation ?? question.question_answer_keys?.explanation;
    if (question.inputFields !== undefined) {
      if (!validIntegerFields(question.inputFields) || question.options.length
        || question.correctKey !== null || question.optionExplanations !== undefined
        || typeof explanation !== 'string' || !explanation.trim()) {
        throw new Error('Cache câu điền giá trị không hợp lệ.');
      }
      const { id, sourceNumber, chapterId, chapterName, prompt, inputFields } = question;
      return { id, sourceNumber, chapterId, chapterName, prompt, options: [], correctKey: null, inputFields, explanation };
    }
    if (!['A', 'B', 'C', 'D', 'E'].includes(correctKey)
      || question.options.length < 2 || question.options.length > 5
      || question.options.some((option, index) => !option || option.key !== 'ABCDE'[index] || typeof option.text !== 'string' || !option.text.trim())
      || !question.options.some((option) => option.key === correctKey)
      || typeof explanation !== 'string' || !explanation.trim()) throw new Error('Cache đáp án không hợp lệ.');
    const rawOptExp = question.optionExplanations;
    let optionExplanations;
    if (rawOptExp !== undefined) {
      if (!rawOptExp || typeof rawOptExp !== 'object' || Array.isArray(rawOptExp)) {
        throw new Error('Cache giải thích phương án không hợp lệ.');
      }
      const validKeys = new Set(question.options.map((option) => option.key));
      optionExplanations = {};
      for (const [optKey, text] of Object.entries(rawOptExp)) {
        if (!validKeys.has(optKey) || typeof text !== 'string' || !text.trim()) {
          throw new Error('Cache giải thích phương án không hợp lệ.');
        }
        optionExplanations[optKey] = text;
      }
    }
    // This is a personal study app: keep answers on this device for instant review.
    return {
      id: question.id,
      sourceNumber: question.sourceNumber,
      ...(typeof question.chapterId === 'string' && question.chapterId ? { chapterId: question.chapterId } : {}),
      ...(typeof question.chapterName === 'string' && question.chapterName ? { chapterName: question.chapterName } : {}),
      prompt: question.prompt,
      options: question.options.map(({ key, text }) => ({ key, text })),
      correctKey,
      explanation,
      ...(optionExplanations ? { optionExplanations } : {}),
    };
  });
  return { version: value.version, excluded: value.excluded, questions };
}

export function readCache(storage, subject = DEFAULT_SUBJECT) {
  const key = getSubject(subject)?.storageKey ?? CACHE_KEY;
  try { return validateCache(JSON.parse(storage.getItem(key))); }
  catch { return null; }
}
export function writeCache(storage, bank, subject = DEFAULT_SUBJECT) {
  const key = getSubject(subject)?.storageKey ?? CACHE_KEY;
  try { storage.setItem(key, JSON.stringify(validateCache(bank))); } catch { /* Storage blocked/full: keep in-memory bank. */ }
}
export async function refreshCache(current, storage, fetcher = fetch, subject = DEFAULT_SUBJECT) {
  const apiPath = getSubject(subject)?.apiPath ?? '/api/quiz/bank';
  const response = await fetcher(apiPath, {
    cache: 'no-store', headers: {},
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error('Không tải được ngân hàng câu hỏi. Hãy thử lại.');
  const payload = await response.json();
  const keyMap = new Map((payload.answerKeys ?? []).map((row) => [row.id, row]));
  const bank = validateCache({ ...payload, questions: (payload.questions ?? []).map((question) => {
    const key = keyMap.get(question.id);
    return {
      ...question,
      correctKey: question.inputFields ? null : key?.correctKey ?? key?.correct_key,
      explanation: key?.explanation,
      ...(Array.isArray(question.inputFields) ? { inputFields: question.inputFields.map((field) => ({
        ...field, answer: key?.fieldAnswers?.[field.key],
      })) } : {}),
      ...(key?.optionExplanations ? { optionExplanations: key.optionExplanations } : {}),
    };
  }) });
  if (bank.version !== current?.version || !current) writeCache(storage, bank, subject);
  return bank;
}
function shuffle(items) {
  const list = [...items];
  const randomInt = (max) => {
    const limit = 0x100000000 - (0x100000000 % max);
    const value = new Uint32Array(1);
    do { crypto.getRandomValues(value); } while (value[0] >= limit);
    return value[0] % max;
  };
  for (let index = list.length - 1; index > 0; index--) {
    const swap = randomInt(index + 1);
    [list[index], list[swap]] = [list[swap], list[index]];
  }
  return list;
}

export function sampleCachedQuestions(bank) {
  return shuffle(bank.questions).slice(0, 40);
}

function resolveSeenKey(subject = DEFAULT_SUBJECT, scopeKey = '') {
  const base = getSubject(subject)?.seenKey ?? 'uni-quiz-seen-v1:ly-duoc';
  return scopeKey ? `${base}:${scopeKey}` : base;
}

export function readSeenIds(storage, subject = DEFAULT_SUBJECT, scopeKey = '') {
  const key = resolveSeenKey(subject, scopeKey);
  try {
    const parsed = JSON.parse(storage.getItem(key));
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((id) => typeof id === 'string' && id.length > 0));
  } catch {
    return new Set();
  }
}

export function writeSeenIds(storage, ids, subject = DEFAULT_SUBJECT, scopeKey = '') {
  const key = resolveSeenKey(subject, scopeKey);
  try {
    storage.setItem(key, JSON.stringify([...ids]));
  } catch { /* Storage blocked/full: keep session behavior without failing. */ }
}

export function sampleUnseenQuestions(bank, storage, subject = DEFAULT_SUBJECT, count = 40, scopeKey = '') {
  const targetCount = Math.min(count, bank.questions.length);
  if (targetCount === 0) return { questions: [], seenCount: 0, cycled: false };
  const bankIds = new Set(bank.questions.map((question) => question.id));
  const seen = new Set([...readSeenIds(storage, subject, scopeKey)].filter((id) => bankIds.has(id)));
  const unseen = bank.questions.filter((question) => !seen.has(question.id));

  let picked;
  let nextSeen;
  if (unseen.length >= targetCount) {
    picked = shuffle(unseen).slice(0, targetCount);
    nextSeen = new Set([...seen, ...picked.map((question) => question.id)]);
  } else if (unseen.length === 0) {
    picked = shuffle(bank.questions).slice(0, targetCount);
    nextSeen = new Set(picked.map((question) => question.id));
  } else {
    const remainder = shuffle(bank.questions.filter((question) => seen.has(question.id))).slice(0, targetCount - unseen.length);
    picked = shuffle([...unseen, ...remainder]);
    nextSeen = new Set(picked.map((question) => question.id));
  }

  writeSeenIds(storage, nextSeen, subject, scopeKey);
  return { questions: picked, seenCount: nextSeen.size, cycled: unseen.length < targetCount };
}
