// Test process only. Production never imports this file or the Markdown bank.
import { readFile } from 'node:fs/promises';
import { parseQuestions, source } from '../scripts/import-questions.mjs';
if (process.env.QUIZ_TEST_MOCK !== '1') throw new Error('Mock chỉ được chạy trong test riêng biệt.');
const bank = parseQuestions(await readFile(source, 'utf8'));
const saved = new Map();
const original = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = new URL(typeof input === 'string' ? input : input.url ?? String(input));
  if (url.origin !== 'https://quiz-test.invalid') return original(input, init);
  if (url.pathname === '/rest/v1/questions') {
    const offset = Number(url.searchParams.get('offset') || 0);
    const isPldc = url.searchParams.get('data->>subject') === 'eq.pldc';
    const pldcChapters = [
      ['chuong-1', 'Những vấn đề cơ bản về Nhà nước'],
      ['chuong-2', 'Những vấn đề cơ bản về pháp luật'],
      ['chuong-3', 'Quy phạm và văn bản quy phạm pháp luật'],
      ['chuong-4', 'Quan hệ pháp luật'],
      ['chuong-5', 'Vi phạm pháp luật và trách nhiệm pháp lý'],
      ['chuong-6', 'Các ngành luật trong hệ thống pháp luật Việt Nam'],
    ];
    const sourceBank = isPldc ? Array.from({ length: 105 }, (_, index) => {
      const question = bank[index % bank.length];
      const chapterIndex = index < 75 ? Math.floor(index / 15) : 5;
      const [chapterId, chapterName] = pldcChapters[chapterIndex];
      return {
      ...question,
      id: `pldc-chat-${String(index + 1).padStart(3, '0')}`,
      sourceNumber: index + 1,
      data: { subject: 'pldc', chapterId, chapterName },
    };
    }) : bank;
    // Small pages test that the client paginates instead of trusting limit=1000.
    return Response.json(sourceBank.slice(offset, offset + 25).map((question) => ({ id: question.id,
      data: isPldc ? { ...question.data, sourceNumber: question.sourceNumber, prompt: question.prompt, options: question.options }
        : { sourceNumber: question.sourceNumber, prompt: question.prompt, options: question.options },
      active: question.active, exclusion_reason: question.exclusionReason,
      question_answer_keys: { correct_key: question.correctKey, explanation: question.explanation } })));
  }
  if (url.pathname === '/rest/v1/quiz_attempts') {
    if (init?.method === 'POST') {
      const row = JSON.parse(init.body);
      if (saved.has(row.id)) return Response.json([]);
      saved.set(row.id, row.result);
      return Response.json([{ result: row.result }], { status: 201 });
    }
    const id = url.searchParams.get('id')?.replace(/^eq\./, '');
    return Response.json(saved.has(id) ? [{ result: saved.get(id) }] : []);
  }
  return Response.json({ code: 'PGRST205' }, { status: 404 });
};
