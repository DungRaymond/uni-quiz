import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parseQuestions, createSeed, source } from '../scripts/import-questions.mjs';
import { ABBR_RE, buildPldcHardBank, pldcHardOutputPath } from '../scripts/build-pldc-hard.mjs';
import { buildLyDuocHardBank, lyDuocHardOutputPath } from '../scripts/build-ly-duoc-hard.mjs';
import { buildModulYDuocBank, modulYDuocOutputPath, MODUL_META_RE } from '../scripts/build-modul-y-duoc.mjs';
import { additions as pldcCoverageAdditions } from '../scripts/extra/pldc-coverage-additions.mjs';
import { LY_DUOC_HARD_CHAPTERS, MODUL_Y_DUOC_CHAPTERS, PLDC_HARD_CHAPTERS } from '../lib/subjects.mjs';
import { validateBank, sampleQuestions, publicQuestion, bankVersion, signAttempt, verifyAttempt, signBankVersion, verifyCachedAttempt, gradeQuestions, TOKEN_TTL } from '../lib/quiz-core.mjs';

const markdown = await readFile(source, 'utf8');
const bank = parseQuestions(markdown);
const secret = 'test-secret-at-least-thirty-two-characters';

test('parses actual bank, preserves formulas and activates every source question', () => {
  assert.equal(bank.length, 200);
  assert.equal(bank.filter((question) => question.active).length, 200);
  assert.equal(bank.find((question) => question.sourceNumber === 62).active, true);
  assert.equal(bank.find((question) => question.sourceNumber === 23).active, true);
  assert.equal(bank[0].correctKey, 'C');
  assert.ok(bank[3].options[3].text.includes('\\Delta U'));
  assert.ok(bank[70].explanation.includes('Na⁺'));
  assert.ok(bank.every((question) => question.options.length === 4 && question.explanation));
  const keyCounts = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of bank) keyCounts[q.correctKey]++;
  assert.ok(Object.values(keyCounts).every((n) => n >= 35 && n <= 65), `Unbalanced ly-duoc keys: ${JSON.stringify(keyCounts)}`);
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

test('PLDC hard bank JSON has 600 tricky questions (120/chapter), balanced keys, non-spoiler explanations, zero abbreviations', async () => {
  const hardJson = JSON.parse(await readFile(pldcHardOutputPath, 'utf8'));
  assert.equal(hardJson.length, 600);
  assert.equal(validateBank(hardJson), hardJson);
  assert.deepEqual(hardJson, await buildPldcHardBank());

  for (const chapter of PLDC_HARD_CHAPTERS) {
    const count = hardJson.filter((q) => q.chapterId === chapter.id).length;
    assert.equal(count, 120, `Expected 120 questions for ${chapter.id}, got ${count}`);
  }

  const keyCounts = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of hardJson) {
    keyCounts[q.correctKey]++;
    assert.equal(q.options.length, 4);
    assert.ok(q.explanation.length >= 120);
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
  assert.ok(Object.values(keyCounts).every((n) => n >= 110 && n <= 190), `Unbalanced keys: ${JSON.stringify(keyCounts)}`);
  assert.equal(sampleQuestions(hardJson).length, 40);
});

test('Ly Duoc hard bank JSON has 420 tricky intro-level questions (60/chapter), balanced keys, valid KaTeX and non-spoiler explanations', async () => {
  const ldHardJson = JSON.parse(await readFile(lyDuocHardOutputPath, 'utf8'));
  assert.equal(ldHardJson.length, 420);
  assert.equal(validateBank(ldHardJson), ldHardJson);
  assert.deepEqual(ldHardJson, await buildLyDuocHardBank());

  for (const chapter of LY_DUOC_HARD_CHAPTERS) {
    const count = ldHardJson.filter((q) => q.chapterId === chapter.id).length;
    assert.equal(count, 60, `Expected 60 questions for ${chapter.id}, got ${count}`);
  }

  const keyCounts = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of ldHardJson) {
    keyCounts[q.correctKey]++;
    assert.equal(q.options.length, 4);
    assert.ok(q.explanation.length >= 110);
    assert.equal(JSON.stringify(q).includes('\t'), false, `Literal TAB in ${q.id}`);
    assert.ok(q.optionExplanations);
    for (const opt of q.options) {
      if (opt.key !== q.correctKey) {
        const wrongExp = q.optionExplanations[opt.key];
        assert.ok(wrongExp && wrongExp.length >= 45, `Missing or terse wrong explanation for ${q.id}.${opt.key}`);
        assert.equal(/đáp án đúng là|phương án đúng là|chọn đáp án [A-E]/i.test(wrongExp), false);
      }
    }
  }
  assert.ok(Object.values(keyCounts).every((n) => n >= 80 && n <= 130), `Unbalanced keys: ${JSON.stringify(keyCounts)}`);
  assert.equal(sampleQuestions(ldHardJson).length, 40);

  const byId = new Map(ldHardJson.map((q) => [q.id, q]));
  assert.equal(byId.get('ly-duoc-h-310').options.some((o) => o.text.includes('20\\text{ mCi}')), true);
  assert.match(byId.get('ly-duoc-h-260').prompt, /Hệ số khuếch tán Einstein–Stokes/);
  assert.equal(byId.get('ly-duoc-h-306').explanation.includes('trung bình điều hòa'), false);
});

test('Modul Y Duoc bank JSON has 420 valid 4-option MCQs across 6 chapters, balanced keys, valid KaTeX and non-spoiler explanations', async () => {
  const yduocJson = JSON.parse(await readFile(modulYDuocOutputPath, 'utf8'));
  assert.equal(yduocJson.length, 420);
  assert.equal(validateBank(yduocJson), yduocJson);
  assert.deepEqual(yduocJson, await buildModulYDuocBank());

  const expectedCounts = [60, 65, 65, 65, 75, 90];
  MODUL_Y_DUOC_CHAPTERS.forEach((chapter, idx) => {
    const count = yduocJson.filter((q) => q.chapterId === chapter.id).length;
    assert.equal(count, expectedCounts[idx], `Expected ${expectedCounts[idx]} questions for ${chapter.id}, got ${count}`);
  });

  const formQuestions = yduocJson.filter((q) => Boolean(q.inputFields));
  const choiceQuestions = yduocJson.filter((q) => !q.inputFields);
  assert.equal(formQuestions.length, 0);
  assert.equal(choiceQuestions.length, 420);

  const keyCounts = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of choiceQuestions) {
    keyCounts[q.correctKey]++;
    assert.equal(q.options.length, 4);
    assert.ok(q.explanation.length >= 135);
    assert.equal(JSON.stringify(q).includes('\t'), false, `Literal TAB in ${q.id}`);
    assert.ok(q.optionExplanations);
    const correctLen = q.options.find((o) => o.key === q.correctKey).text.length;
    const maxWrongLen = Math.max(...q.options.filter((o) => o.key !== q.correctKey).map((o) => o.text.length));
    assert.equal(
      correctLen / maxWrongLen > 1.85 && correctLen - maxWrongLen > 38,
      false,
      `Option length giveaway in ${q.id}: ${correctLen} vs ${maxWrongLen}`,
    );
    const seenWrongExps = new Set();
    for (const opt of q.options) {
      if (opt.key !== q.correctKey) {
        const wrongExp = q.optionExplanations[opt.key];
        assert.ok(wrongExp && wrongExp.length >= 48, `Missing or terse wrong explanation for ${q.id}.${opt.key}`);
        assert.equal(seenWrongExps.has(wrongExp), false, `Duplicate wrong explanation in ${q.id}.${opt.key}`);
        seenWrongExps.add(wrongExp);
        assert.equal(/đáp án đúng là|phương án đúng là|chọn đáp án [A-E]/i.test(wrongExp), false);
      }
    }
    for (const text of [q.prompt, ...q.options.map((o) => o.text), q.explanation, ...Object.values(q.optionExplanations)]) {
      assert.equal(MODUL_META_RE.test(text), false, `Meta reference in ${q.id}: ${text}`);
    }
  }
  assert.ok(Object.values(keyCounts).every((n) => n >= 80 && n <= 130), `Unbalanced keys: ${JSON.stringify(keyCounts)}`);
  assert.equal(sampleQuestions(yduocJson).length, 40);

  const byId = new Map(yduocJson.map((q) => [q.id, q]));
  assert.equal(byId.get('ydcs1-138').prompt.includes('nguyên nhân gây sốt'), false);
  assert.equal(byId.get('ydcs1-173').prompt.includes('cường giáp'), false);
  assert.equal(byId.get('ydcs1-212').prompt.includes('đều có nhóm máu A'), false);
  assert.equal(byId.get('ydcs1-230').explanation.includes('\\text{OO}'), true);
  assert.equal(byId.get('ydcs1-313').explanation.includes('\\alpha_1') && byId.get('ydcs1-313').explanation.includes('\\beta_2'), true);
});

test('curated PLDC chat seed and coverage (350 questions) pass strict quality, explanation, and abbreviation invariants', async () => {
  const sql = await readFile(new URL('../supabase/seed-pldc-chat.sql', import.meta.url), 'utf8');
  const qRe = /^insert into public\.questions \(id, data, active, exclusion_reason\) values \('(pldc-chat-\d+)', '(.*)'::jsonb, (true|false), (null|'[^']*')\) on conflict/gm;
  const aRe = /^insert into public\.question_answer_keys \(question_id, correct_key, explanation\) values \('(pldc-chat-\d+)', '([A-D])', '(.*)'\) on conflict/gm;
  const qMatches = [...sql.matchAll(qRe)];
  const aMatches = [...sql.matchAll(aRe)];
  assert.equal(qMatches.length, 320);
  assert.equal(aMatches.length, 320);

  const chatAbbrRe = /(?<![\p{L}\p{N}/])(?:VBQPPL|VPPL|QHPL|TNPL|QPPL|HĐND|UBND|BLHS|BLDS|TANDTC|TAND|VKSND|CHXHCN|XHCN|VPHC|SHTT|ĐBQH|ĐCSVN|QHXH|TNHS|HĐTP|TNHH|TM)(?![\p{L}\p{N}-])|(?<![\p{L}\p{N}/])NĐ(?=\s+\d+\/)/u;
  const metaRe = /khóa của đề|đề đã sửa|khung lịch sử|bài giảng cũ|khung giáo trình|theo cách đặt của đề|theo giả định đề bài|dữ kiện đề bài|trước ngày 01\/07\/2025|trước khi sắp xếp các bộ năm 2025|(?:đáp án|phương án)\s+[A-D]\b/i;
  const spoilerRe = /đáp án đúng là|phương án đúng là|chọn đáp án [A-E]/i;
  const normPrompt = (s) => String(s ?? '').toLowerCase().replace(/[\p{P}\p{S}\s]+/gu, ' ').trim();

  const byId = new Map();
  for (const m of qMatches) {
    const [, id, rawJson] = m;
    byId.set(id, { id, ...JSON.parse(rawJson.replaceAll("''", "'")) });
  }
  for (const m of aMatches) {
    const [, id, correctKey, rawExp] = m;
    const rec = byId.get(id);
    assert.ok(rec, `Missing question row for ${id}`);
    rec.correctKey = correctKey;
    rec.explanation = rawExp.replaceAll("''", "'");
  }

  for (const q of pldcCoverageAdditions) {
    assert.equal(byId.has(q.id), false, `Duplicate coverage ID ${q.id}`);
    byId.set(q.id, q);
  }
  assert.equal(byId.size, 350);

  const seenPrompts = new Map();
  const keyCounts = { A: 0, B: 0, C: 0, D: 0 };
  for (const [id, q] of byId.entries()) {
    keyCounts[q.correctKey]++;
    const np = normPrompt(q.prompt);
    assert.equal(seenPrompts.has(np), false, `Duplicate PLDC prompt between ${id} and ${seenPrompts.get(np)}: ${q.prompt}`);
    seenPrompts.set(np, id);

    assert.equal(q.options.length, 4, `${id} must have 4 options`);
    assert.ok(q.explanation && q.explanation.length >= 115, `${id} explanation too short (${q.explanation?.length})`);
    assert.ok(q.optionExplanations, `${id} missing optionExplanations`);
    assert.equal(q.correctKey in q.optionExplanations, false, `${id} optionExplanations contains correctKey ${q.correctKey}`);

    const wrongTexts = [];
    for (const opt of q.options) {
      if (opt.key !== q.correctKey) {
        const wrongExp = q.optionExplanations[opt.key];
        assert.ok(wrongExp && wrongExp.length >= 25, `Missing wrong explanation for ${id}.${opt.key}`);
        assert.equal(spoilerRe.test(wrongExp), false, `Spoiler in ${id}.${opt.key}: ${wrongExp}`);
        wrongTexts.push(wrongExp);
      }
    }

    for (const text of [q.prompt, ...q.options.map((o) => o.text), q.explanation, ...wrongTexts]) {
      assert.equal(chatAbbrRe.test(text), false, `chatAbbrRe found in ${id}: ${text}`);
      assert.equal(ABBR_RE.test(text), false, `ABBR_RE found in ${id}: ${text}`);
      assert.equal(metaRe.test(text), false, `Meta phrase found in ${id}: ${text}`);
    }
  }

  assert.ok(Object.values(keyCounts).every((n) => n >= 65 && n <= 115), `Unbalanced overall PLDC keys: ${JSON.stringify(keyCounts)}`);

  assert.equal(byId.get('pldc-chat-162').correctKey, 'A');
  assert.equal(byId.get('pldc-chat-166').correctKey, 'A');
  assert.equal(byId.get('pldc-chat-234').correctKey, 'B');
  assert.equal(byId.get('pldc-chat-015').correctKey, 'B');
  assert.equal(byId.get('pldc-chat-021').correctKey, 'A');
  assert.equal(byId.get('pldc-chat-227').correctKey, 'A');
  assert.match(byId.get('pldc-chat-227').options.find((option) => option.key === 'A').text, /hình sự/);
  assert.match(byId.get('pldc-chat-230').options.find((option) => option.key === 'A').text, /mục đích của Q/);
  assert.equal(byId.get('pldc-chat-290').correctKey, 'B');
  assert.match(byId.get('pldc-chat-290').options.find((option) => option.key === 'B').text, /Quyền sử dụng đất/);
  for (const id of ['014', '081', '082', '088', '091', '141', '144', '154']) {
    assert.ok(byId.get(`pldc-chat-${id}`).explanation.length >= 115, `Missing repaired explanation for ${id}`);
  }
  assert.equal(sql.includes('Luật Ban hành văn bản quy phạm pháp luật năm 2015'), false);
  assert.equal(sql.includes('Luật Giao thông đường bộ 2008'), false);
  assert.match(byId.get('pldc-chat-018').prompt, /kết án/);
  assert.match(byId.get('pldc-chat-054').explanation, /Chủ tịch Quốc hội/);
  assert.match(byId.get('pldc-chat-072').optionExplanations.C, /phong kiến/);
  assert.match(byId.get('pldc-chat-078').explanation, /Thủ tướng Chính phủ/);
  assert.equal(byId.get('pldc-chat-078').explanation.includes('Tổng Kiểm toán nhà nước'), false);
  assert.match(byId.get('pldc-chat-080').explanation, /Chủ tịch nước/);
  assert.equal(byId.get('pldc-chat-081').explanation.includes('Tổng Kiểm toán nhà nước'), false);
  assert.match(byId.get('pldc-chat-084').prompt, /luật gốc hết hiệu lực/);
  assert.match(byId.get('pldc-chat-115').optionExplanations.B, /đối ngoại/);
  assert.match(byId.get('pldc-chat-116').optionExplanations.A, /đối nội/);
  assert.match(byId.get('pldc-chat-126').optionExplanations.B, /21 tuổi/);
  assert.match(byId.get('pldc-chat-141').optionExplanations.A, /cưỡng chế/);
  assert.match(byId.get('pldc-chat-144').optionExplanations.A, /ngoại lệ/);
  assert.match(byId.get('pldc-chat-145').explanation, /quy phạm pháp luật/);
  assert.match(byId.get('pldc-chat-151').explanation, /cá biệt hóa/i);
  assert.match(byId.get('pldc-chat-154').optionExplanations.A, /đồng phục/);
  assert.match(byId.get('pldc-chat-158').optionExplanations.A, /Giả định/);
  assert.match(byId.get('pldc-chat-160').explanation, /cá biệt/);
  assert.match(byId.get('pldc-chat-163').optionExplanations.A, /Hội đồng nhân dân/);
  assert.match(byId.get('pldc-chat-164').explanation, /không gian/);
  assert.match(byId.get('pldc-chat-190').optionExplanations.A, /16 tuổi/);
  assert.match(byId.get('pldc-chat-208').optionExplanations.B, /chủ thể/);
  assert.match(byId.get('pldc-chat-209').optionExplanations.A, /Khách thể/);
  assert.match(byId.get('pldc-chat-210').optionExplanations.C, /cố ý gián tiếp/);
  assert.match(byId.get('pldc-chat-211').optionExplanations.C, /cố ý trực tiếp/);
  assert.match(byId.get('pldc-chat-215').optionExplanations.A, /dân sự/);
  assert.match(byId.get('pldc-chat-250').optionExplanations.A, /Điều 71/);
  assert.match(byId.get('pldc-chat-283').optionExplanations.D, /quyển vở/);
});

test('PLDC coverage additions cover chapters 4-6 and corruption prevention with balanced keys', () => {
  assert.equal(pldcCoverageAdditions.length, 30);
  assert.deepEqual(
    Object.fromEntries(['chuong-4', 'chuong-5', 'chuong-6'].map((chapterId) => [
      chapterId,
      pldcCoverageAdditions.filter((question) => question.chapterId === chapterId).length,
    ])),
    { 'chuong-4': 5, 'chuong-5': 5, 'chuong-6': 20 },
  );
  assert.equal(pldcCoverageAdditions.filter((question) => question.chapterId === 'chuong-6' && question.sourceNumber >= 345).length, 6);
  assert.ok(validateBank(pldcCoverageAdditions).every((question) => question.options.length === 4 && question.explanation));
  const covKeys = { A: 0, B: 0, C: 0, D: 0 };
  for (const q of pldcCoverageAdditions) covKeys[q.correctKey]++;
  assert.ok(Object.values(covKeys).every((n) => n >= 5 && n <= 10), `Unbalanced coverage keys: ${JSON.stringify(covKeys)}`);
});
