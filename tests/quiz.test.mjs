import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parseQuestions, createSeed, source } from '../scripts/import-questions.mjs';
import { buildPldcSheetBank, createPldcSeed, pldcArchivePath, pldcOutputPath, pldcSheetCurationPath, pldcSheetSourcePath } from '../scripts/import-pldc.mjs';
import { ABBR_RE, buildPldcHardBank, pldcHardOutputPath } from '../scripts/build-pldc-hard.mjs';
import { buildLyDuocHardBank, lyDuocHardOutputPath } from '../scripts/build-ly-duoc-hard.mjs';
import { LY_DUOC_HARD_CHAPTERS, PLDC_CHAPTERS, PLDC_HARD_CHAPTERS } from '../lib/subjects.mjs';
import { validateBank, sampleQuestions, publicQuestion, bankVersion, signAttempt, verifyAttempt, signBankVersion, verifyCachedAttempt, gradeQuestions, TOKEN_TTL } from '../lib/quiz-core.mjs';

const markdown = await readFile(source, 'utf8');
const bank = parseQuestions(markdown);
const secret = 'test-secret-at-least-thirty-two-characters';

test('parses actual bank, preserves formulas and activates every source question', () => {
  assert.equal(bank.length, 71);
  assert.equal(bank.filter((question) => question.active).length, 71);
  assert.equal(bank.find((question) => question.sourceNumber === 62).active, true);
  assert.equal(bank.find((question) => question.sourceNumber === 23).active, true);
  assert.equal(bank[0].correctKey, 'C');
  assert.ok(bank[3].options[3].text.includes('\\Delta U'));
  assert.ok(bank[70].explanation.includes('Na⁺'));
  assert.ok(bank.every((question) => question.options.length === 4 && question.explanation));
});
test('rejects missing answers, duplicate ids and missing options', () => {
  assert.throws(() => parseQuestions(markdown.replace('*(Đáp án đúng)*', '')), /đúng một đáp án/);
  assert.throws(() => parseQuestions(markdown.replace('### Câu 2\n', '### Câu 1\n')), /trùng/);
  assert.throws(() => parseQuestions(markdown.replace('  * B. Phân giải glycogen', '')), /bốn lựa chọn/);
});
test('validates remote bank data at the trust boundary', () => {
  assert.equal(validateBank(bank), bank);
  assert.throws(() => validateBank(null), /không hợp lệ/);
  assert.throws(() => validateBank([...bank, bank[0]]), /sai định dạng/);
  assert.throws(() => validateBank([{ ...bank[0], correctKey: 'E' }]), /sai định dạng/);
  assert.throws(() => validateBank([{ ...bank[0], options: [] }]), /sai định dạng/);
});
test('seed is deterministic, transactional, escaped and idempotent', () => {
  const special = structuredClone(bank[0]);
  special.explanation = "O'Brien";
  const sql = createSeed([special]);
  assert.ok(sql.includes("O''Brien"));
  assert.ok(sql.includes('on conflict'));
  assert.ok(sql.includes('begin;'));
  assert.ok(sql.endsWith('commit;\n'));
  assert.equal(createSeed(bank), createSeed(bank));
});
test('samples 40 unique active questions without mutating bank; varies between attempts', () => {
  const before = JSON.stringify(bank);
  const samples = Array.from({ length: 15 }, () => sampleQuestions(bank));
  for (const sample of samples) {
    assert.equal(sample.length, 40);
    assert.equal(new Set(sample.map((question) => question.id)).size, 40);
    assert.ok(sample.every((question) => question.active));
  }
  assert.ok(new Set(samples.map((sample) => sample.map((question) => question.id).join(','))).size > 1);
  assert.equal(JSON.stringify(bank), before);
  assert.throws(() => sampleQuestions(bank.slice(0, 39)), /ít nhất/);
});
test('question response never exposes answer keys or explanation', () => {
  for (const question of bank) {
    const publicData = publicQuestion(question);
    assert.deepEqual(Object.keys(publicData), ['id', 'sourceNumber', 'prompt', 'options']);
  }
});
test('legacy signed-attempt validation rejects tampering, expiry and bank updates', () => {
  const ids = sampleQuestions(bank).map((question) => question.id);
  const token = signAttempt(ids, bankVersion(bank), secret, 1000);
  assert.deepEqual(verifyAttempt(token, bank, secret, 2000).questions.map((question) => question.id), ids);
  assert.throws(() => verifyAttempt(token + 'x', bank, secret, 2000), /không hợp lệ/);
  assert.throws(() => verifyAttempt(token, bank, secret, 1000 + TOKEN_TTL), /hết hạn/);
  assert.throws(() => verifyAttempt(token, bank.slice(1), secret, 2000), /cập nhật/);
  assert.throws(() => verifyAttempt(signAttempt(Array(40).fill(ids[0]), bankVersion(bank), secret), bank, secret), /Đề thi/);
});
test('legacy cached-attempt validation checks attempt metadata', () => {
  const version = bankVersion(bank);
  const body = { attemptId: 'f02c3efc-6931-401b-8ae7-7d38c977b3ec', startedAt: 1000, completedAt: 2000,
    version, bankToken: signBankVersion(version, secret), ids: sampleQuestions(bank).map((q) => q.id) };
  assert.equal(verifyCachedAttempt(body, bank, secret, 2000).questions.length, 40);
  assert.throws(() => verifyCachedAttempt({ ...body, ids: Array(40).fill(body.ids[0]) }, bank, secret, 2000), /Đề thi/);
  assert.throws(() => verifyCachedAttempt({ ...body, ids: ['outside', ...body.ids.slice(1)] }, bank, secret, 2000), /khả dụng/);
  assert.throws(() => verifyCachedAttempt({ ...body, bankToken: 'x' }, bank, secret, 2000), /Chữ ký/);
  assert.throws(() => verifyCachedAttempt({ ...body, attemptId: 'invalid' }, bank, secret, 2000), /Mã bài/);
  assert.equal(verifyCachedAttempt({ ...body, completedAt: 1000 + TOKEN_TTL }, bank, secret, 1000 + TOKEN_TTL + 60000).questions.length, 40);
  assert.equal(verifyCachedAttempt({ ...body, completedAt: 1001 + TOKEN_TTL }, bank, secret, 1001 + TOKEN_TTL).questions.length, 40);
  assert.throws(() => verifyCachedAttempt({ ...body, completedAt: undefined }, bank, secret, 2000), /Thời gian nộp/);
  assert.throws(() => verifyCachedAttempt({ ...body, completedAt: 999 }, bank, secret, 2000), /Thời gian nộp/);
  assert.throws(() => verifyCachedAttempt(body, bank.slice(1), secret, 2000), /cập nhật/);
});
test('grades right, wrong, skipped; rejects unknown questions and invalid options', () => {
  const questions = sampleQuestions(bank);
  const answers = Object.fromEntries(questions.map((question) => [question.id, question.correctKey]));
  assert.equal(gradeQuestions(questions, answers).correct, 40);
  delete answers[questions[0].id];
  answers[questions[1].id] = questions[1].correctKey === 'A' ? 'B' : 'A';
  const result = gradeQuestions(questions, answers);
  assert.equal(result.correct, 38);
  assert.equal(result.wrong, 1);
  assert.equal(result.skipped, 1);
  assert.equal(gradeQuestions(questions, {}).skipped, 40);
  assert.throws(() => gradeQuestions(questions, { outside: 'A' }), /ngoài đề/);
  assert.throws(() => gradeQuestions(questions, { [questions[0].id]: 'E' }), /không hợp lệ/);
  assert.throws(() => gradeQuestions(questions, []), /không hợp lệ/);
});

test('accepts 2, 3, and 5-option questions and rejects out-of-range correctKey', () => {
  const twoOpt = {
    ...bank[0],
    id: 'pldc-test-2',
    options: [{ key: 'A', text: 'Đúng' }, { key: 'B', text: 'Sai' }],
    correctKey: 'B',
  };
  const fiveOpt = {
    ...bank[0],
    id: 'pldc-test-5',
    options: [
      { key: 'A', text: 'A' }, { key: 'B', text: 'B' }, { key: 'C', text: 'C' },
      { key: 'D', text: 'D' }, { key: 'E', text: 'E' },
    ],
    correctKey: 'E',
  };
  assert.equal(validateBank([twoOpt, fiveOpt]).length, 2);
  assert.throws(() => validateBank([{ ...twoOpt, correctKey: 'D' }]), /sai định dạng/);
  assert.throws(() => validateBank([{ ...twoOpt, optionExplanations: { D: 'bad key' } }]), /sai định dạng/);
  assert.equal(validateBank([{ ...twoOpt, optionExplanations: { A: 'Lý do sai' } }]).length, 1);
  assert.throws(() => gradeQuestions([twoOpt], { [twoOpt.id]: 'D' }), /không hợp lệ/);
});

test('PLDC bank JSON matches Phenikaa Google Sheet 5 chapters with full explanations and zero abbreviations', async () => {
  const pldcJson = JSON.parse(await readFile(pldcOutputPath, 'utf8'));
  const archiveJson = JSON.parse(await readFile(pldcArchivePath, 'utf8'));
  assert.equal(pldcJson.length, 246);
  assert.equal(validateBank(pldcJson), pldcJson);
  const validChapterIds = new Set(PLDC_CHAPTERS.map((c) => c.id));
  assert.ok(pldcJson.every((q) => q.id.startsWith('pldc-pk-') && q.active && validChapterIds.has(q.chapterId) && q.chapterName && q.options.length === 4));
  assert.ok(pldcJson.every((q) => q.explanation.length >= 25 && !/Đáp án đúng:|bộ đề gốc|đáp án gốc|chọn nhầm/i.test(q.explanation)));
  for (const q of pldcJson) {
    assert.ok(q.optionExplanations, `Missing optionExplanations for ${q.id}`);
    for (const opt of q.options) {
      if (opt.key !== q.correctKey) {
        const wrongExp = q.optionExplanations[opt.key];
        assert.ok(wrongExp && wrongExp.length >= 20, `Missing wrong explanation for ${q.id}.${opt.key}`);
        assert.equal(/đáp án đúng là|phương án đúng là|chọn đáp án [A-E]/i.test(wrongExp), false);
      }
    }
  }
  const abbrRe = /(?<![\p{L}\p{N}])(?:ĐCS(?:VN)?|BLLĐ|VPPL|TNPL|HNGĐ|XLVPHC|BLTT(?:HS|DS)|VKSNDTC|TANDTC|UBTVQH|UBND|HĐND|TAND|VKSND|CQNN|QPPL|VBQPPL|VBPL|HTPL|QHXH|QHPL|NLHV(?:DS)?|NLPL|ADPL|TCXH|SKPL|CXNT|PLĐC|BLDS|BLHS|XHCN|CHXHCN|CHXNCN|NNCHXHCN|CNXH|TNHH|TNCS|KT\s*-\s*XH|TP\.?\s*HCM|VN)(?![\p{L}\p{N}])/u;
  for (const q of pldcJson) {
    const texts = [q.prompt, ...q.options.map((o) => o.text), q.explanation, ...Object.values(q.optionExplanations)];
    for (const text of texts) {
      assert.equal(abbrRe.test(text), false, `Abbreviation found in ${q.id}: ${text}`);
    }
  }
  for (const chapter of PLDC_CHAPTERS) {
    assert.ok(pldcJson.some((q) => q.chapterId === chapter.id), `Missing questions for chapter ${chapter.id}`);
  }
  assert.equal(sampleQuestions(pldcJson).length, 40);
  const sheetItems = JSON.parse(await readFile(pldcSheetSourcePath, 'utf8'));
  const curationMap = JSON.parse(await readFile(pldcSheetCurationPath, 'utf8'));
  assert.deepEqual(pldcJson, buildPldcSheetBank(sheetItems, curationMap));
  const seedSql = createPldcSeed({ bank: pldcJson, archived: archiveJson });
  assert.ok(seedSql.includes('public.archived_questions'));
  assert.ok(seedSql.includes('public.questions'));
});

test('PLDC hard bank JSON has 500 tricky questions (100/chapter), balanced keys, non-spoiler explanations, zero abbreviations', async () => {
  const hardJson = JSON.parse(await readFile(pldcHardOutputPath, 'utf8'));
  assert.equal(hardJson.length, 500);
  assert.equal(validateBank(hardJson), hardJson);
  assert.deepEqual(hardJson, await buildPldcHardBank());

  for (const chapter of PLDC_HARD_CHAPTERS) {
    const count = hardJson.filter((q) => q.chapterId === chapter.id).length;
    assert.equal(count, 100, `Expected 100 questions for ${chapter.id}, got ${count}`);
  }

  const keyCounts = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of hardJson) {
    keyCounts[q.correctKey]++;
    assert.equal(q.options.length, 4);
    assert.ok(q.explanation.length >= 35);
    assert.ok(q.optionExplanations);
    for (const opt of q.options) {
      if (opt.key !== q.correctKey) {
        const wrongExp = q.optionExplanations[opt.key];
        assert.ok(wrongExp && wrongExp.length >= 25, `Missing wrong explanation for ${q.id}.${opt.key}`);
        assert.equal(/đáp án đúng là|phương án đúng là|chọn đáp án [A-E]/i.test(wrongExp), false);
      }
    }
    const texts = [q.prompt, ...q.options.map((o) => o.text), q.explanation, ...Object.values(q.optionExplanations)];
    for (const text of texts) {
      assert.equal(ABBR_RE.test(text), false, `Abbreviation in ${q.id}: ${text}`);
    }
  }
  assert.ok(Object.values(keyCounts).every((n) => n >= 95 && n <= 155), `Unbalanced keys: ${JSON.stringify(keyCounts)}`);
  assert.equal(sampleQuestions(hardJson).length, 40);
});

test('Ly Duoc hard bank JSON has 210 tricky intro-level questions (30/chapter), balanced keys, valid KaTeX and non-spoiler explanations', async () => {
  const ldHardJson = JSON.parse(await readFile(lyDuocHardOutputPath, 'utf8'));
  assert.equal(ldHardJson.length, 210);
  assert.equal(validateBank(ldHardJson), ldHardJson);
  assert.deepEqual(ldHardJson, await buildLyDuocHardBank());

  for (const chapter of LY_DUOC_HARD_CHAPTERS) {
    const count = ldHardJson.filter((q) => q.chapterId === chapter.id).length;
    assert.equal(count, 30, `Expected 30 questions for ${chapter.id}, got ${count}`);
  }

  const keyCounts = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of ldHardJson) {
    keyCounts[q.correctKey]++;
    assert.equal(q.options.length, 4);
    assert.ok(q.explanation.length >= 35);
    assert.ok(q.optionExplanations);
    for (const opt of q.options) {
      if (opt.key !== q.correctKey) {
        const wrongExp = q.optionExplanations[opt.key];
        assert.ok(wrongExp && wrongExp.length >= 25, `Missing wrong explanation for ${q.id}.${opt.key}`);
        assert.equal(/đáp án đúng là|phương án đúng là|chọn đáp án [A-E]/i.test(wrongExp), false);
      }
    }
  }
  assert.ok(Object.values(keyCounts).every((n) => n >= 35 && n <= 70), `Unbalanced keys: ${JSON.stringify(keyCounts)}`);
  assert.equal(sampleQuestions(ldHardJson).length, 40);
});
