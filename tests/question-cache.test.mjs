import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parseQuestions, source } from '../scripts/import-questions.mjs';
import { publicQuestion, validateBank } from '../lib/quiz-core.mjs';
import { CACHE_KEY, validateCache, readCache, writeCache, refreshCache, sampleCachedQuestions, readSeenIds, writeSeenIds, sampleUnseenQuestions } from '../lib/question-cache.mjs';
import { getSubject, isValidSubject } from '../lib/subjects.mjs';
const questions = parseQuestions(await readFile(source, 'utf8'));
const bank = { version: 'a'.repeat(64), excluded: 0, questions };

test('PLDC chat uses cache and seen keys isolated from the removed legacy bank', () => {
  const subject = getSubject('pldc');
  assert.equal(subject.storageKey, 'uni-quiz-bank-v3:pldc-chat');
  assert.equal(subject.seenKey, 'uni-quiz-seen-v2:pldc-chat');
  assert.notEqual(subject.storageKey, 'uni-quiz-bank-v2:pldc');
  assert.notEqual(subject.seenKey, 'uni-quiz-seen-v1:pldc');
  assert.equal(isValidSubject('pldc-hard'), false);
});

test('Hóa vô cơ restores form answers and feedback for every wrong choice while excluding question 20', async () => {
  const sourceBank = validateBank(JSON.parse(await readFile(new URL('../data/hoa-vo-co-bank.json', import.meta.url), 'utf8')));
  const active = sourceBank.filter((question) => question.active);
  assert.deepEqual(sourceBank.filter((question) => !question.active).map((question) => question.sourceNumber), [20]);
  assert.equal(active.length, 627);
  assert.equal(active.filter((question) => question.inputFields).length, 165);
  assert.ok(active.every((question) => question.chapterId && question.chapterName));
  assert.equal(new Set(active.map((question) => question.chapterId)).size, 7);
  const publicQuestions = active.map(publicQuestion);
  const publicForm = publicQuestions.find((question) => question.sourceNumber === 15);
  assert.deepEqual(publicForm.inputFields.map((field) => field.key), ['n', 'l', 'm']);
  assert.ok(publicForm.inputFields.every((field) => !('answer' in field)));

  const cache = await refreshCache(null, { setItem() {} }, async () => Response.json({
    version: bank.version,
    excluded: 1,
    questions: publicQuestions,
    answerKeys: active.map(({ id, correctKey, explanation, inputFields, optionExplanations }) => ({
      id, correctKey, explanation,
      ...(inputFields ? { fieldAnswers: Object.fromEntries(inputFields.map(({ key, answer }) => [key, answer])) } : {}),
      ...(optionExplanations ? { optionExplanations } : {}),
    })),
  }), 'hoa-vo-co');
  const form = cache.questions.find((question) => question.sourceNumber === 15);
  assert.deepEqual(form.inputFields.map((field) => field.answer), [3, 0, 0]);
  for (const [num, expected] of [
    [335, [8, 5, 3]],
    [338, [-103, 103, -206]],
    [347, [1, -2, 0]],
    [362, [3, 8, 4]],
    [370, [2, 11, 7]],
    [378, [2, 1560, 4]],
    [393, [4, 3, 2]],
    [401, [1, 2, 3]],
  ]) {
    const fq = cache.questions.find((question) => question.sourceNumber === num);
    assert.deepEqual(fq.inputFields.map((field) => field.answer), expected);
  }
  const choices = cache.questions.filter((question) => !question.inputFields);
  for (const question of choices) {
    assert.deepEqual(Object.keys(question.optionExplanations).sort(),
      question.options.map(({ key }) => key).filter((key) => key !== question.correctKey));
  }
  for (const [number, answer] of [[84, 'C'], [110, 'C'], [113, 'B'], [139, 'B'], [186, 'A']]) {
    assert.equal(choices.find((question) => question.sourceNumber === number).correctKey, answer);
  }
});
function storage() {
  let text = null;
  return { getItem: () => text, setItem: (key, value) => { assert.equal(key, CACHE_KEY); text = value; } };
}
test('persists questions and explanations on this device for self-study', () => {
  const disk = storage();
  writeCache(disk, bank);
  const cache = readCache(disk);
  assert.equal(cache.questions.length, 140);
  assert.ok(cache.questions.every((q) => q.correctKey && q.explanation));
});
test('rejects corrupt cache and tolerates blocked storage', () => {
  assert.equal(readCache({ getItem: () => '{' }), null);
  assert.equal(readCache({ getItem: () => { throw Error('blocked'); } }), null);
  assert.doesNotThrow(() => writeCache({ setItem: () => { throw Error('quota'); } }, bank));
  assert.throws(() => validateCache({ ...bank, questions: [questions[0]] }));
  assert.throws(() => validateCache({ ...bank, questions: [...questions, questions[0]] }));
  const legacy = { ...bank, questions: bank.questions.map(({ correctKey, explanation, ...question }) => question) };
  assert.throws(() => validateCache(legacy));
});
test('unchanged background response refreshes answer data without rewriting cache', async () => {
  const cache = validateCache({ ...bank, questions: questions.slice(0, 71) });
  let writes = 0;
  const next = await refreshCache(cache, { setItem: () => { writes++; } }, async (url, init) => {
    assert.equal(url, '/api/quiz/bank');
    return Response.json({ version: cache.version, excluded: 0,
      questions: cache.questions.map(({ correctKey, explanation, ...item }) => item),
      answerKeys: cache.questions.map((item) => ({ id: item.id, correctKey: item.correctKey, explanation: item.explanation })) });
  });
  assert.equal(next.version, cache.version);
  assert.equal(writes, 0);
});
test('changed background response updates cache; failed refresh never erases it', async () => {
  const disk = storage();
  const original = validateCache(bank);
  writeCache(disk, original);
  const changed = { ...bank, version: 'c'.repeat(64) };
  const updated = await refreshCache(original, disk, async () => Response.json({ version: changed.version, excluded: changed.excluded,
    questions: changed.questions.map(({ correctKey, explanation, ...item }) => item),
    answerKeys: changed.questions.map((item) => ({ id: item.id, correctKey: item.correctKey, explanation: item.explanation })) }));
  assert.equal(updated.version, changed.version);
  assert.equal(readCache(disk).version, changed.version);
  await assert.rejects(() => refreshCache(updated, disk, async () => { throw Error('offline'); }), /offline/);
  assert.equal(readCache(disk).version, changed.version);
  await assert.rejects(() => refreshCache(updated, disk, async () => Response.json({ error: 'bad' }, { status: 503 })));
  assert.equal(readCache(disk).version, changed.version);
});
test('local sampling makes no requests and returns 40 unique questions each attempt', () => {
  const cache = validateCache({ ...bank, questions: questions.slice(0, 71) });
  const before = JSON.stringify(cache);
  const samples = Array.from({ length: 10 }, () => sampleCachedQuestions(cache));
  for (const sample of samples) {
    assert.equal(sample.length, 40);
    assert.equal(new Set(sample.map((q) => q.id)).size, 40);
  }
  assert.ok(new Set(samples.map((sample) => sample.map((q) => q.id).join(','))).size > 1);
  assert.equal(JSON.stringify(cache), before);
});

test('supports per-subject cache keys, API paths, and 2-to-5 options for pldc-hard', async () => {
  const disk = new Map();
  const multiStorage = {
    getItem: (key) => disk.get(key) ?? null,
    setItem: (key, value) => disk.set(key, value),
  };
  const pldcQuestions = questions.slice(0, 40).map((q, idx) => (
    idx === 0
      ? { ...q, id: 'pldc-001', options: [{ key: 'A', text: 'Đúng' }, { key: 'B', text: 'Sai' }], correctKey: 'A' }
      : { ...q, id: `pldc-${String(idx + 1).padStart(3, '0')}` }
  ));
  const pldcBank = { version: 'b'.repeat(64), excluded: 0, questions: pldcQuestions };
  const updated = await refreshCache(null, multiStorage, async (url) => {
    assert.equal(url, '/api/quiz/bank?subject=ly-duoc-hard');
    return Response.json({
      version: pldcBank.version,
      excluded: 0,
      questions: pldcQuestions.map(({ correctKey, explanation, ...item }) => item),
      answerKeys: pldcQuestions.map((item) => ({ id: item.id, correctKey: item.correctKey, explanation: item.explanation })),
    });
  }, 'ly-duoc-hard');
  assert.equal(updated.questions.length, 40);
  assert.equal(readCache(multiStorage, 'ly-duoc-hard').version, pldcBank.version);
  assert.equal(readCache(multiStorage, 'ly-duoc'), null);
  assert.ok(disk.has('uni-quiz-bank-v2:ly-duoc-hard'));
});

test('sampleUnseenQuestions avoids repeating until entire 71-question bank is exhausted', () => {
  const disk = new Map();
  const multiStorage = {
    getItem: (key) => disk.get(key) ?? null,
    setItem: (key, value) => disk.set(key, value),
  };
  const cache = validateCache({ ...bank, questions: questions.slice(0, 71) });
  const first = sampleUnseenQuestions(cache, multiStorage, 'ly-duoc');
  const second = sampleUnseenQuestions(cache, multiStorage, 'ly-duoc');
  assert.equal(first.questions.length, 40);
  assert.equal(second.questions.length, 40);
  const firstIds = new Set(first.questions.map((q) => q.id));
  const secondIds = new Set(second.questions.map((q) => q.id));
  assert.equal(first.cycled, false);
  assert.equal(second.cycled, true);
  const remainingUnseen = cache.questions.filter((q) => !firstIds.has(q.id));
  assert.equal(remainingUnseen.length, 31);
  assert.ok(remainingUnseen.every((q) => secondIds.has(q.id)));
  const covered = new Set([...firstIds, ...secondIds]);
  assert.equal(covered.size, 71);

  const third = sampleUnseenQuestions(cache, multiStorage, 'ly-duoc');
  assert.equal(third.questions.length, 40);
  assert.equal(third.cycled, true);
  const thirdIds = new Set(third.questions.map((q) => q.id));
  const unseenForThird = cache.questions.filter((q) => !secondIds.has(q.id));
  assert.equal(unseenForThird.length, 31);
  assert.ok(unseenForThird.every((q) => thirdIds.has(q.id)));
});

test('sampleUnseenQuestions handles exact multiple of 40, per-subject isolation, and corrupt storage', () => {
  const disk = new Map([['uni-quiz-seen-v1:ly-duoc-hard', '{broken-json']]);
  const multiStorage = {
    getItem: (key) => disk.get(key) ?? null,
    setItem: (key, value) => disk.set(key, value),
  };
  const eightyQuestions = [
    ...questions.slice(0, 71),
    ...questions.slice(0, 9).map((q, idx) => ({ ...q, id: `extra-${idx + 1}`, sourceNumber: 72 + idx })),
  ];
  const eightyBank = validateCache({ ...bank, questions: eightyQuestions });
  writeSeenIds(multiStorage, ['stale-id-not-in-bank'], 'ly-duoc');

  const a1 = sampleUnseenQuestions(eightyBank, multiStorage, 'ly-duoc');
  const a2 = sampleUnseenQuestions(eightyBank, multiStorage, 'ly-duoc');
  const ids1 = new Set(a1.questions.map((q) => q.id));
  const ids2 = new Set(a2.questions.map((q) => q.id));
  assert.equal(new Set([...ids1, ...ids2]).size, 80);

  const a3 = sampleUnseenQuestions(eightyBank, multiStorage, 'ly-duoc');
  assert.equal(a3.cycled, true);
  assert.equal(a3.seenCount, 40);

  // Corrupt JSON on ly-duoc-hard recovers gracefully without affecting ly-duoc
  assert.equal(readSeenIds(multiStorage, 'ly-duoc-hard').size, 0);
  const p1 = sampleUnseenQuestions(eightyBank, multiStorage, 'ly-duoc-hard');
  assert.equal(p1.questions.length, 40);
  assert.equal(readSeenIds(multiStorage, 'ly-duoc-hard').size, 40);
});

test('sampleUnseenQuestions handles small chapter pool (< 40) with scopeKey', () => {
  const disk = new Map();
  const multiStorage = {
    getItem: (key) => disk.get(key) ?? null,
    setItem: (key, value) => disk.set(key, value),
  };
  const smallPool = { questions: questions.slice(0, 6) };
  const res = sampleUnseenQuestions(smallPool, multiStorage, 'ly-duoc-hard', 40, 'chat-luu');
  assert.equal(res.questions.length, 6);
  assert.equal(res.seenCount, 6);
  assert.ok(disk.has('uni-quiz-seen-v1:ly-duoc-hard:chat-luu'));
});

test('validateCache preserves optionExplanations and rejects malformed ones', () => {
  const withOpt = validateCache({
    ...bank,
    questions: questions.map((q, idx) => (idx === 0 ? { ...q, optionExplanations: { B: 'Sai vì...' } } : q)),
  });
  assert.equal(withOpt.questions[0].optionExplanations?.B, 'Sai vì...');
  assert.throws(() => validateCache({
    ...bank,
    questions: questions.map((q, idx) => (idx === 0 ? { ...q, optionExplanations: { Z: 'bad' } } : q)),
  }), /không hợp lệ/);
});
