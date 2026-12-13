import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
import { parseQuestions, source } from '../scripts/import-questions.mjs';
import { sampleCachedQuestions, validateCache } from '../lib/question-cache.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const bank = parseQuestions(await readFile(source, 'utf8'));
const port = Number(process.env.SMOKE_PORT || 3107);
const base = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ['--import', './tests/supabase-mock.mjs', 'node_modules/next/dist/bin/next', 'start', '-p', String(port)], {
  cwd: root, env: { ...process.env, QUIZ_TEST_MOCK: '1', SUPABASE_URL: 'https://quiz-test.invalid', NEXT_PUBLIC_SUPABASE_URL: 'https://quiz-test.invalid', SUPABASE_SERVICE_ROLE_KEY: 'test-only-key' },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let logs = '';
server.stdout.on('data', (chunk) => { logs += chunk; });
server.stderr.on('data', (chunk) => { logs += chunk; });
try {
  let ready = false;
  for (let count = 0; count < 60; count++) {
    if (server.exitCode !== null) throw new Error(logs);
    try {
      const response = await fetch(base, { signal: AbortSignal.timeout(1000) });
      if (response.ok) { ready = true; break; }
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  assert.ok(ready, `Production server failed to start: ${logs}`);
  const html = await (await fetch(base)).text();
  assert.ok(html.includes('Bắt đầu luyện'));
  assert.ok(html.includes('Khối Y – Dược'));
  assert.ok(html.includes('Khối Đại cương'));
  assert.ok(html.includes('Pháp luật đại cương'));
  const bankResponse = await fetch(base + '/api/quiz/bank');
  assert.equal(bankResponse.status, 200);
  const bankPayload = await bankResponse.json();
  assert.equal(bankPayload.questions.length, 71);
  assert.equal(bankPayload.answerKeys.length, 71);
  assert.ok(bankPayload.answerKeys.every((item) => item.correctKey && item.explanation));
  const cachedBank = validateCache({ ...bankPayload, questions: bankPayload.questions.map((question) => ({ ...question, ...bankPayload.answerKeys.find((item) => item.id === question.id) })) });
  assert.equal(cachedBank.questions.length, 71);
  assert.equal(cachedBank.excluded, 0);
  assert.ok(cachedBank.questions.every((q) => q.correctKey && q.explanation));
  const cachedQuestions = sampleCachedQuestions(cachedBank);
  assert.equal(cachedQuestions.length, 40);

  const pldcResponse = await fetch(base + '/api/quiz/bank?subject=pldc');
  assert.equal(pldcResponse.status, 200);
  const pldcPayload = await pldcResponse.json();
  assert.equal(pldcPayload.questions.length, 105);
  assert.ok(pldcPayload.questions.every((question) => question.id.startsWith('pldc-chat-')));
  assert.deepEqual([...new Set(pldcPayload.questions.map((question) => question.chapterId))],
    ['chuong-1', 'chuong-2', 'chuong-3', 'chuong-4', 'chuong-5', 'chuong-6']);
  assert.ok(pldcPayload.questions.every((question) => question.chapterName));

  const hardResponse = await fetch(base + '/api/quiz/bank?subject=pldc-hard');
  assert.equal(hardResponse.status, 200);
  const hardPayload = await hardResponse.json();
  assert.equal(hardPayload.questions.length, 500);
  assert.equal(hardPayload.answerKeys.length, 500);
  const cachedHard = validateCache({ ...hardPayload, questions: hardPayload.questions.map((question) => ({ ...question, ...hardPayload.answerKeys.find((item) => item.id === question.id) })) });
  assert.equal(sampleCachedQuestions(cachedHard).length, 40);
  assert.ok(!html.includes(hardPayload.questions[0].prompt), 'SSR must not expose PLDC hard questions.');

  const ldHardResponse = await fetch(base + '/api/quiz/bank?subject=ly-duoc-hard');
  assert.equal(ldHardResponse.status, 200);
  const ldHardPayload = await ldHardResponse.json();
  assert.equal(ldHardPayload.questions.length, 210);
  assert.equal(ldHardPayload.answerKeys.length, 210);
  assert.ok(ldHardPayload.questions.every((q) => q.chapterId && q.chapterName));
  const cachedLdHard = validateCache({ ...ldHardPayload, questions: ldHardPayload.questions.map((question) => ({ ...question, ...ldHardPayload.answerKeys.find((item) => item.id === question.id) })) });
  assert.equal(sampleCachedQuestions(cachedLdHard).length, 40);
  assert.ok(!html.includes(ldHardPayload.questions[0].prompt), 'SSR must not expose Ly Duoc hard questions.');

  const yduocResponse = await fetch(base + '/api/quiz/bank?subject=modul-y-duoc');
  assert.equal(yduocResponse.status, 200);
  const yduocPayload = await yduocResponse.json();
  assert.equal(yduocPayload.questions.length, 320);
  assert.equal(yduocPayload.answerKeys.length, 320);
  assert.ok(yduocPayload.questions.every((q) => q.chapterId && q.chapterName));
  const publicYDuocForms = yduocPayload.questions.filter((q) => q.inputFields);
  assert.equal(publicYDuocForms.length, 16);
  assert.ok(publicYDuocForms.every((q) => q.inputFields.every((f) => !('answer' in f))));
  const cachedYDuoc = validateCache({
    ...yduocPayload,
    questions: yduocPayload.questions.map((question) => {
      const key = yduocPayload.answerKeys.find((item) => item.id === question.id);
      return {
        ...question,
        correctKey: question.inputFields ? null : key?.correctKey,
        explanation: key?.explanation,
        ...(question.inputFields ? { inputFields: question.inputFields.map((f) => ({ ...f, answer: key?.fieldAnswers?.[f.key] })) } : {}),
        ...(key?.optionExplanations ? { optionExplanations: key.optionExplanations } : {}),
      };
    }),
  });
  assert.equal(cachedYDuoc.questions.filter((q) => q.inputFields && q.inputFields.every((f) => Number.isSafeInteger(f.answer))).length, 16);
  assert.equal(sampleCachedQuestions(cachedYDuoc).length, 40);
  assert.ok(!html.includes(yduocPayload.questions[0].prompt), 'SSR must not expose Modul Y Duoc questions.');

  assert.equal((await fetch(base + '/api/quiz/bank?subject=invalid')).status, 400);

  const mindmapResponse = await fetch(base + '/pldc/mindmap');
  assert.equal(mindmapResponse.status, 200);
  const mindmapHtml = await mindmapResponse.text();
  assert.ok(mindmapHtml.includes('Sơ đồ tư duy'));
  assert.ok(mindmapHtml.includes('<svg'));
  assert.ok(mindmapHtml.includes('Nhà nước'));
  assert.ok(mindmapHtml.includes('Toàn màn hình'));

  assert.ok(!html.includes(bank[0].explanation), 'SSR must not expose cached bank contents.');
  assert.equal((await fetch(base + '/api/quiz', { method: 'POST' })).status, 404);
  assert.equal((await fetch(base + '/api/quiz/submit', { method: 'POST', body: '{}' })).status, 404);
  // Check bundled client code, not only API responses, for accidental bank imports.
  const staticDir = path.join(root, '.next/static');
  const files = await readdir(staticDir, { recursive: true });
  for (const name of files.filter((name) => name.endsWith('.js'))) {
    const code = await readFile(path.join(staticDir, name), 'utf8');
    assert.ok(!code.includes(bank[0].explanation), `Answer bank leaked into client bundle: ${name}`);
    assert.ok(!code.includes(hardPayload.questions[0].prompt), `PLDC hard bank leaked into client bundle: ${name}`);
    assert.ok(!code.includes(ldHardPayload.questions[0].prompt), `Ly Duoc hard bank leaked into client bundle: ${name}`);
    assert.ok(!code.includes(yduocPayload.questions[0].prompt), `Modul Y Duoc bank leaked into client bundle: ${name}`);
  }
  for (const question of [...bank, ...cachedLdHard.questions, ...cachedYDuoc.questions]) {
    const texts = [question.prompt, question.explanation, ...question.options.map((option) => option.text)];
    for (const text of texts) {
      for (const [, formula] of text.matchAll(/\$([^$\n]+)\$/g)) katex.renderToString(formula, { throwOnError: true, trust: false, strict: 'ignore' });
    }
  }
  console.log('PASS: production SSR, private answer bank, local quiz flow, removed exam APIs, all math formulas.');
} catch (error) {
  console.error(logs);
  throw error;
} finally {
  server.kill();
}
