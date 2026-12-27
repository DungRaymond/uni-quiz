import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
import { validIntegerFields } from '../lib/question-fields.mjs';
import { validateBank } from '../lib/quiz-core.mjs';
import { MODUL_Y_DUOC_CHAPTERS } from '../lib/subjects.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
export const modulYDuocDir = path.join(root, 'data', 'modul-y-duoc');
export const modulYDuocOutputPath = path.join(root, 'data', 'modul-y-duoc-bank.json');

const SHARD_CHAPTERS = [
  { file: 'ch1.json', chapterId: 'dai-cuong-benh-sinh', expectedCount: 40 },
  { file: 'ch2.json', chapterId: 'dich-te-bao-dien-the', expectedCount: 50 },
  { file: 'ch3.json', chapterId: 'viem-dieu-nhiet-sot', expectedCount: 50 },
  { file: 'ch4.json', chapterId: 'chuyen-hoa', expectedCount: 50 },
  { file: 'ch5.json', chapterId: 'mau-tao-mau', expectedCount: 60 },
  { file: 'ch6.json', chapterId: 'mien-dich', expectedCount: 70 },
  { file: 'ch1-b.json', chapterId: 'dai-cuong-benh-sinh', expectedCount: 4 },
  { file: 'ch2-b.json', chapterId: 'dich-te-bao-dien-the', expectedCount: 4 },
  { file: 'ch3-b.json', chapterId: 'viem-dieu-nhiet-sot', expectedCount: 4 },
  { file: 'ch4-b.json', chapterId: 'chuyen-hoa', expectedCount: 4 },
  { file: 'ch5-b.json', chapterId: 'mau-tao-mau', expectedCount: 4 },
  { file: 'ch6-b.json', chapterId: 'mien-dich', expectedCount: 4 },
  { file: 'ch1-c.json', chapterId: 'dai-cuong-benh-sinh', expectedCount: 16 },
  { file: 'ch2-c.json', chapterId: 'dich-te-bao-dien-the', expectedCount: 11 },
  { file: 'ch3-c.json', chapterId: 'viem-dieu-nhiet-sot', expectedCount: 11 },
  { file: 'ch4-c.json', chapterId: 'chuyen-hoa', expectedCount: 11 },
  { file: 'ch5-c.json', chapterId: 'mau-tao-mau', expectedCount: 11 },
  { file: 'ch6-c.json', chapterId: 'mien-dich', expectedCount: 16 },
];

const FILLER_RE =
  /^(?:tất cả (?:các )?(?:đáp án|phương án|ý|câu)(?: trên)?(?: đều (?:đúng|sai))?|cả\s+[A-D]\s*(?:,|và)\s*[A-D]|cả\s+(?:ba|3|bốn|4)\s+(?:đáp án|phương án)|không có (?:đáp án|phương án) nào đúng)\.?$/i;

const SPOILER_RE = /đáp án đúng là|phương án đúng là|chọn đáp án [A-E]/i;
export const MODUL_META_RE =
  /giáo trình|sách giáo khoa|đề cương|tài liệu|bài giảng|\bslide\b|hình đề|bẫy đề|câu\s+55|\btr\.\s*\d+|\btrang\s+\d+|được đề cập|được liệt kê/i;
const HTML_TAG_RE = /<\/?(?:br|sub|sup|p|div|span|strong|em|ol|ul|li|h[1-6]|table|details|summary)\b/i;

function normalizePrompt(text) {
  return String(text ?? '')
    .toLowerCase()
    .replace(/[\p{P}\p{S}\s]+/gu, ' ')
    .trim();
}

function validateRichTextFormulas(text, label) {
  if (text.includes('\t')) {
    throw new Error(`${label} chứa ký tự TAB (\\t) nguyên bản — kiểm tra lỗi escape LaTeX.`);
  }
  if (MODUL_META_RE.test(text)) {
    throw new Error(`${label} chứa tham chiếu meta giáo trình/trang/đề cương: "${text}"`);
  }
  if (text.includes('`')) {
    throw new Error(`${label} chứa dấu backtick (\`) không tương thích RichText: "${text}"`);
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

export async function buildModulYDuocBank() {
  const chapterById = new Map(MODUL_Y_DUOC_CHAPTERS.map((c) => [c.id, c]));

  const rawQuestions = [];
  for (const shard of SHARD_CHAPTERS) {
    const shardPath = path.join(modulYDuocDir, shard.file);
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
    const id = `ydcs1-${String(sourceNumber).padStart(3, '0')}`;
    const chapter = chapterById.get(item.chapterId);
    if (!chapter) throw new Error(`Chapter không hợp lệ: ${item.chapterId}`);

    const prompt = String(item.prompt ?? '').trim();
    const norm = normalizePrompt(prompt);
    if (seenPrompts.has(norm)) {
      throw new Error(`Câu hỏi trùng lặp giữa ${id} (${item.shardFile}) và ${seenPrompts.get(norm)}: ${prompt}`);
    }
    seenPrompts.set(norm, `${id} (${item.shardFile})`);

    const explanation = String(item.explanation ?? '').trim();
    if (explanation.length < 135) {
      throw new Error(`${id} (${item.shardFile}) có giải thích quá ngắn (< 135 ký tự).`);
    }

    if (item.inputFields !== undefined) {
      if (!validIntegerFields(item.inputFields)) {
        throw new Error(`${id} (${item.shardFile}) có inputFields không hợp lệ.`);
      }
      const formRecord = {
        id,
        sourceNumber,
        chapterId: chapter.id,
        chapterName: chapter.name,
        prompt,
        options: [],
        correctKey: null,
        inputFields: item.inputFields.map(({ key, label, type, answer }) => ({ key, label, type, answer })),
        explanation,
        active: true,
      };
      for (const text of [formRecord.prompt, formRecord.explanation, ...formRecord.inputFields.map((f) => f.label)]) {
        validateRichTextFormulas(text, `${id} (${item.shardFile})`);
      }
      return formRecord;
    }

    if (!Array.isArray(item.options) || item.options.length !== 4) {
      throw new Error(`${id} (${item.shardFile}) phải có đúng 4 phương án.`);
    }
    for (const opt of item.options) {
      if (FILLER_RE.test(String(opt.text ?? '').trim())) {
        throw new Error(`${id} (${item.shardFile}) chứa phương án gộp bị cấm: "${opt.text}"`);
      }
    }

    const wrongKeys = item.options.map((o) => o.key).filter((k) => k !== item.correctKey);
    if (wrongKeys.length !== 3) {
      throw new Error(`${id} (${item.shardFile}) có correctKey không hợp lệ: ${item.correctKey}`);
    }
    const correctOptLen = String(item.options.find((o) => o.key === item.correctKey)?.text ?? '').trim().length;
    const maxWrongOptLen = Math.max(
      ...item.options.filter((o) => o.key !== item.correctKey).map((o) => String(o.text ?? '').trim().length),
    );
    if (correctOptLen / maxWrongOptLen > 1.85 && correctOptLen - maxWrongOptLen > 38) {
      throw new Error(`${id} (${item.shardFile}) có phương án đúng dài vượt trội (${correctOptLen} vs ${maxWrongOptLen}).`);
    }
    const seenWrongExps = new Set();
    for (const wk of wrongKeys) {
      const wExp = String(item.optionExplanations?.[wk] ?? '').trim();
      if (wExp.length < 48) {
        throw new Error(`${id}.${wk} (${item.shardFile}) thiếu hoặc quá ngắn giải thích phương án sai (< 48 ký tự).`);
      }
      if (seenWrongExps.has(wExp)) {
        throw new Error(`${id}.${wk} (${item.shardFile}) có giải thích phương án sai bị trùng lặp.`);
      }
      seenWrongExps.add(wExp);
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
    throw new Error(`Ngân hàng Module Y Dược phải có đúng 420 câu (hiện có ${bank.length}).`);
  }

  return validateBank(bank);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const checkOnly = process.argv.includes('--check');
  const bank = await buildModulYDuocBank();
  if (!checkOnly) {
    await writeFile(modulYDuocOutputPath, `${JSON.stringify(bank, null, 2)}\n`, 'utf8');
  }
  const formCount = bank.filter((q) => Boolean(q.inputFields)).length;
  const choiceCount = bank.length - formCount;
  const byChapter = MODUL_Y_DUOC_CHAPTERS.map(
    (c) => `${c.shortName}: ${bank.filter((q) => q.chapterId === c.id).length}`,
  ).join(' | ');
  console.log(`Module Y Dược (YDCS1 – P1): ${bank.length} câu (${choiceCount} trắc nghiệm, ${formCount} điền số) trong 6 chương (${byChapter}).`);
}
