import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
import { validateBank } from '../lib/quiz-core.mjs';
import { LY_DUOC_HARD_CHAPTERS } from '../lib/subjects.mjs';
import { parseQuestions, source as baseSource } from './import-questions.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
export const lyDuocHardDir = path.join(root, 'data', 'ly-duoc-hard');
export const lyDuocHardOutputPath = path.join(root, 'data', 'ly-duoc-hard-bank.json');

const SHARD_CHAPTERS = [
  { file: 'ch1.json', chapterId: 'chat-luu', expectedCount: 30 },
  { file: 'ch2.json', chapterId: 'van-chuyen', expectedCount: 30 },
  { file: 'ch3.json', chapterId: 'nhiet-dong', expectedCount: 30 },
  { file: 'ch4.json', chapterId: 'sieu-am', expectedCount: 30 },
  { file: 'ch5.json', chapterId: 'dien-tu', expectedCount: 30 },
  { file: 'ch6.json', chapterId: 'quang-hoc', expectedCount: 30 },
  { file: 'ch7.json', chapterId: 'buc-xa', expectedCount: 30 },
  { file: 'ch1-b.json', chapterId: 'chat-luu', expectedCount: 5 },
  { file: 'ch2-b.json', chapterId: 'van-chuyen', expectedCount: 5 },
  { file: 'ch3-b.json', chapterId: 'nhiet-dong', expectedCount: 5 },
  { file: 'ch4-b.json', chapterId: 'sieu-am', expectedCount: 5 },
  { file: 'ch5-b.json', chapterId: 'dien-tu', expectedCount: 5 },
  { file: 'ch6-b.json', chapterId: 'quang-hoc', expectedCount: 5 },
  { file: 'ch7-b.json', chapterId: 'buc-xa', expectedCount: 5 },
  { file: 'ch1-c.json', chapterId: 'chat-luu', expectedCount: 10 },
  { file: 'ch2-c.json', chapterId: 'van-chuyen', expectedCount: 10 },
  { file: 'ch3-c.json', chapterId: 'nhiet-dong', expectedCount: 10 },
  { file: 'ch4-c.json', chapterId: 'sieu-am', expectedCount: 10 },
  { file: 'ch5-c.json', chapterId: 'dien-tu', expectedCount: 10 },
  { file: 'ch6-c.json', chapterId: 'quang-hoc', expectedCount: 10 },
  { file: 'ch7-c.json', chapterId: 'buc-xa', expectedCount: 10 },
  { file: 'ch1-d.json', chapterId: 'chat-luu', expectedCount: 15 },
  { file: 'ch2-d.json', chapterId: 'van-chuyen', expectedCount: 15 },
  { file: 'ch3-d.json', chapterId: 'nhiet-dong', expectedCount: 15 },
  { file: 'ch4-d.json', chapterId: 'sieu-am', expectedCount: 15 },
  { file: 'ch5-d.json', chapterId: 'dien-tu', expectedCount: 15 },
  { file: 'ch6-d.json', chapterId: 'quang-hoc', expectedCount: 15 },
  { file: 'ch7-d.json', chapterId: 'buc-xa', expectedCount: 15 },
];

const FILLER_RE =
  /^(?:tất cả (?:các )?(?:đáp án|phương án|ý|câu)(?: trên)?(?: đều (?:đúng|sai))?|cả\s+[A-D]\s*(?:,|và)\s*[A-D]|cả\s+(?:ba|3|bốn|4)\s+(?:đáp án|phương án)|không có (?:đáp án|phương án) nào đúng)\.?$/i;

const SPOILER_RE = /đáp án đúng là|phương án đúng là|chọn đáp án [A-E]/i;
const HTML_TAG_RE = /<\/?(?:br|sub|sup|p|div|span|strong|em|ol|ul|li|h[1-6]|table|details|summary)\b/i;

function normalizePrompt(text) {
  return String(text ?? '')
    .toLowerCase()
    .replace(/[\p{P}\p{S}\s]+/gu, ' ')
    .trim();
}

function validateRichTextFormulas(text, label) {
  if (text.includes('\t')) {
    throw new Error(`${label} chứa ký tự TAB (\\t) gây lỗi công thức.`);
  }
  if (text.includes('$$')) {
    throw new Error(`${label} chứa $$ (chỉ dùng $...$ nội tuyến).`);
  }
  if (text.includes('\\xrightleftharpoons')) {
    throw new Error(`${label} chứa \\xrightleftharpoons không được phép.`);
  }
  if (HTML_TAG_RE.test(text)) {
    throw new Error(`${label} chứa thẻ HTML không tương thích RichText: "${text}"`);
  }
  for (const [, formula] of text.matchAll(/\$([^$\n]+)\$/g)) {
    katex.renderToString(formula, { throwOnError: true, trust: false, strict: 'ignore' });
  }
}

function shuffleOptionsDeterministically(question, seedKey) {
  const keys = ['A', 'B', 'C', 'D'];
  const items = question.options.map((opt) => ({
    origKey: opt.key,
    text: opt.text.trim(),
    isCorrect: opt.key === question.correctKey,
    wrongExp: opt.key === question.correctKey ? null : question.optionExplanations?.[opt.key]?.trim(),
  }));

  const digest = createHash('sha256').update(seedKey).digest();
  for (let i = items.length - 1; i > 0; i--) {
    const j = digest[i] % (i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }

  let correctKey = 'A';
  const optionExplanations = {};
  const options = items.map((item, idx) => {
    const newKey = keys[idx];
    if (item.isCorrect) correctKey = newKey;
    else optionExplanations[newKey] = item.wrongExp;
    return { key: newKey, text: item.text };
  });

  return { options, correctKey, optionExplanations };
}

export async function buildLyDuocHardBank() {
  const chapterById = new Map(LY_DUOC_HARD_CHAPTERS.map((c) => [c.id, c]));
  const basePrompts = new Set();
  try {
    const baseBank = parseQuestions(await readFile(baseSource, 'utf8'));
    for (const q of baseBank) basePrompts.add(normalizePrompt(q.prompt));
  } catch (err) {
    if (err?.code !== 'ENOENT') throw err;
  }

  const rawQuestions = [];
  for (const shard of SHARD_CHAPTERS) {
    const shardPath = path.join(lyDuocHardDir, shard.file);
    const items = JSON.parse(await readFile(shardPath, 'utf8'));
    if (!Array.isArray(items) || items.length !== shard.expectedCount) {
      throw new Error(`${shard.file} phải có đúng ${shard.expectedCount} câu.`);
    }
    for (const item of items) {
      rawQuestions.push({ ...item, chapterId: shard.chapterId, shardFile: shard.file });
    }
  }

  const seenPrompts = new Map();
  const bank = rawQuestions.map((item, idx) => {
    const sourceNumber = idx + 1;
    const id = `ly-duoc-h-${String(sourceNumber).padStart(3, '0')}`;
    const chapter = chapterById.get(item.chapterId);
    if (!chapter) throw new Error(`Chapter không hợp lệ: ${item.chapterId}`);

    const prompt = String(item.prompt ?? '').trim();
    const norm = normalizePrompt(prompt);
    if (seenPrompts.has(norm)) {
      throw new Error(`Câu hỏi trùng lặp giữa ${id} (${item.shardFile}) và ${seenPrompts.get(norm)}: ${prompt}`);
    }
    if (basePrompts.has(norm)) {
      throw new Error(`Câu hỏi ${id} (${item.shardFile}) trùng với ngân hàng Lý – Dược cơ bản: ${prompt}`);
    }
    seenPrompts.set(norm, `${id} (${item.shardFile})`);

    if (!Array.isArray(item.options) || item.options.length !== 4) {
      throw new Error(`${id} (${item.shardFile}) phải có đúng 4 phương án.`);
    }
    for (const opt of item.options) {
      if (FILLER_RE.test(String(opt.text ?? '').trim())) {
        throw new Error(`${id} (${item.shardFile}) chứa phương án gộp bị cấm: "${opt.text}"`);
      }
    }

    const explanation = String(item.explanation ?? '').trim();
    if (explanation.length < 110) {
      throw new Error(`${id} (${item.shardFile}) có giải thích quá ngắn (< 110 ký tự).`);
    }

    const wrongKeys = item.options.map((o) => o.key).filter((k) => k !== item.correctKey);
    if (wrongKeys.length !== 3) {
      throw new Error(`${id} (${item.shardFile}) có correctKey không hợp lệ: ${item.correctKey}`);
    }
    for (const wk of wrongKeys) {
      const wExp = String(item.optionExplanations?.[wk] ?? '').trim();
      if (wExp.length < 45) {
        throw new Error(`${id}.${wk} (${item.shardFile}) thiếu hoặc quá ngắn giải thích phương án sai (< 45 ký tự).`);
      }
      if (SPOILER_RE.test(wExp)) {
        throw new Error(`${id}.${wk} (${item.shardFile}) làm lộ đáp án đúng trong optionExplanations: "${wExp}"`);
      }
    }

    const shuffled = shuffleOptionsDeterministically(item, `${id}:${prompt}`);
    const fullRecord = {
      id,
      sourceNumber,
      chapterId: chapter.id,
      chapterName: chapter.name,
      prompt,
      options: shuffled.options,
      correctKey: shuffled.correctKey,
      explanation,
      optionExplanations: shuffled.optionExplanations,
      active: true,
    };

    const allTexts = [
      fullRecord.prompt,
      ...fullRecord.options.map((o) => o.text),
      fullRecord.explanation,
      ...Object.values(fullRecord.optionExplanations),
    ];
    for (const text of allTexts) {
      validateRichTextFormulas(text, `${id} (${item.shardFile})`);
    }

    return fullRecord;
  });

  if (bank.length !== 420) {
    throw new Error(`Ngân hàng Lý – Dược nâng cao phải có đúng 420 câu (hiện có ${bank.length}).`);
  }

  return validateBank(bank);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const checkOnly = process.argv.includes('--check');
  const bank = await buildLyDuocHardBank();
  if (!checkOnly) {
    await writeFile(lyDuocHardOutputPath, `${JSON.stringify(bank, null, 2)}\n`, 'utf8');
  }
  const byChapter = LY_DUOC_HARD_CHAPTERS.map(
    (c) => `${c.shortName}: ${bank.filter((q) => q.chapterId === c.id).length}`,
  ).join(' | ');
  console.log(`Lý – Dược Nâng cao & Đánh đố: ${bank.length} câu trong 7 chương (${byChapter}).`);
}
