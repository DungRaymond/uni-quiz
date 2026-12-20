import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateBank } from '../lib/quiz-core.mjs';
import { PLDC_HARD_CHAPTERS } from '../lib/subjects.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
export const pldcHardDir = path.join(root, 'data', 'pldc-hard');
export const pldcHardOutputPath = path.join(root, 'data', 'pldc-hard-bank.json');

const SHARD_CHAPTERS = [
  { file: 'ch1-a.json', chapterId: 'nha-nuoc', expectedCount: 30 },
  { file: 'ch1-b.json', chapterId: 'nha-nuoc', expectedCount: 30 },
  { file: 'ch1-c.json', chapterId: 'nha-nuoc', expectedCount: 20 },
  { file: 'ch1-d.json', chapterId: 'nha-nuoc', expectedCount: 20 },
  { file: 'ch2-a.json', chapterId: 'phap-luat', expectedCount: 30 },
  { file: 'ch2-b.json', chapterId: 'phap-luat', expectedCount: 30 },
  { file: 'ch2-c.json', chapterId: 'phap-luat', expectedCount: 20 },
  { file: 'ch2-d.json', chapterId: 'phap-luat', expectedCount: 20 },
  { file: 'ch3-a.json', chapterId: 'quy-pham-van-ban', expectedCount: 30 },
  { file: 'ch3-b.json', chapterId: 'quy-pham-van-ban', expectedCount: 30 },
  { file: 'ch3-c.json', chapterId: 'quy-pham-van-ban', expectedCount: 20 },
  { file: 'ch3-d.json', chapterId: 'quy-pham-van-ban', expectedCount: 20 },
  { file: 'ch4-a.json', chapterId: 'quan-he-phap-luat', expectedCount: 30 },
  { file: 'ch4-b.json', chapterId: 'quan-he-phap-luat', expectedCount: 30 },
  { file: 'ch4-c.json', chapterId: 'quan-he-phap-luat', expectedCount: 20 },
  { file: 'ch4-d.json', chapterId: 'quan-he-phap-luat', expectedCount: 20 },
  { file: 'ch5-a.json', chapterId: 'vi-pham-trach-nhiem', expectedCount: 30 },
  { file: 'ch5-b.json', chapterId: 'vi-pham-trach-nhiem', expectedCount: 30 },
  { file: 'ch5-c.json', chapterId: 'vi-pham-trach-nhiem', expectedCount: 20 },
  { file: 'ch5-d.json', chapterId: 'vi-pham-trach-nhiem', expectedCount: 20 },
  { file: 'ch1-e.json', chapterId: 'nha-nuoc', expectedCount: 4 },
  { file: 'ch2-e.json', chapterId: 'phap-luat', expectedCount: 4 },
  { file: 'ch3-e.json', chapterId: 'quy-pham-van-ban', expectedCount: 4 },
  { file: 'ch4-e.json', chapterId: 'quan-he-phap-luat', expectedCount: 4 },
  { file: 'ch5-e.json', chapterId: 'vi-pham-trach-nhiem', expectedCount: 4 },
  { file: 'ch1-f.json', chapterId: 'nha-nuoc', expectedCount: 16 },
  { file: 'ch2-f.json', chapterId: 'phap-luat', expectedCount: 16 },
  { file: 'ch3-f.json', chapterId: 'quy-pham-van-ban', expectedCount: 16 },
  { file: 'ch4-f.json', chapterId: 'quan-he-phap-luat', expectedCount: 16 },
  { file: 'ch5-f.json', chapterId: 'vi-pham-trach-nhiem', expectedCount: 16 },
];

export const ABBR_RE =
  /(?<![\p{L}\p{N}])(?:ĐCS(?:VN)?|BLLĐ|VPPL|TNPL|HNGĐ|XLVPHC|BLTT(?:HS|DS)|VKSNDTC|TANDTC|UBTVQH|UBND|HĐND|TAND|VKSND|CQNN|QPPL|VBQPPL|VBPL|HTPL|QHXH|QHPL|NLHV(?:DS)?|NLPL|ADPL|TCXH|SKPL|CXNT|PLĐC|BLDS|BLHS|XHCN|CHXHCN|CHXNCN|NNCHXHCN|CNXH|TNHH|TNCS|KT\s*-\s*XH|TP\.?\s*HCM|VN)(?![\p{L}\p{N}])/u;

const FILLER_RE =
  /^(?:tất cả (?:các )?(?:đáp án|phương án|ý|câu)(?: trên)?(?: đều (?:đúng|sai))?|cả\s+[A-D]\s*(?:,|và)\s*[A-D]|cả\s+(?:ba|3|bốn|4)\s+(?:đáp án|phương án)|không có (?:đáp án|phương án) nào đúng)\.?$/i;

const SPOILER_RE = /đáp án đúng là|phương án đúng là|chọn đáp án [A-E]/i;

function normalizePrompt(text) {
  return String(text ?? '')
    .toLowerCase()
    .replace(/[\p{P}\p{S}\s]+/gu, ' ')
    .trim();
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

export async function buildPldcHardBank() {
  const chapterById = new Map(PLDC_HARD_CHAPTERS.map((c) => [c.id, c]));

  const rawQuestions = [];
  for (const shard of SHARD_CHAPTERS) {
    const shardPath = path.join(pldcHardDir, shard.file);
    const items = JSON.parse(await readFile(shardPath, 'utf8'));
    if (!Array.isArray(items) || items.length !== shard.expectedCount) {
      throw new Error(`${shard.file} phải có đúng ${shard.expectedCount} câu (hiện có ${Array.isArray(items) ? items.length : 'không phải mảng'}).`);
    }
    for (const item of items) {
      rawQuestions.push({ ...item, chapterId: shard.chapterId, shardFile: shard.file });
    }
  }

  const seenPrompts = new Map();
  const bank = rawQuestions.map((item, idx) => {
    const sourceNumber = idx + 1;
    const id = `pldc-h-${String(sourceNumber).padStart(3, '0')}`;
    const chapter = chapterById.get(item.chapterId);
    if (!chapter) throw new Error(`Chapter không hợp lệ: ${item.chapterId}`);

    const prompt = String(item.prompt ?? '').trim();
    const norm = normalizePrompt(prompt);
    if (seenPrompts.has(norm)) {
      throw new Error(`Câu hỏi trùng lặp giữa ${id} (${item.shardFile}) và ${seenPrompts.get(norm)}: ${prompt}`);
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
    if (explanation.length < 35) {
      throw new Error(`${id} (${item.shardFile}) có giải thích quá ngắn (< 35 ký tự).`);
    }

    const wrongKeys = item.options.map((o) => o.key).filter((k) => k !== item.correctKey);
    if (wrongKeys.length !== 3) {
      throw new Error(`${id} (${item.shardFile}) có correctKey không hợp lệ: ${item.correctKey}`);
    }
    for (const wk of wrongKeys) {
      const wExp = String(item.optionExplanations?.[wk] ?? '').trim();
      if (wExp.length < 25) {
        throw new Error(`${id}.${wk} (${item.shardFile}) thiếu hoặc quá ngắn giải thích phương án sai.`);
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
      if (ABBR_RE.test(text)) {
        throw new Error(`${id} (${item.shardFile}) chứa từ viết tắt: "${text}"`);
      }
    }

    return fullRecord;
  });

  if (bank.length !== 600) {
    throw new Error(`Ngân hàng nâng cao phải có đúng 600 câu (hiện có ${bank.length}).`);
  }

  return validateBank(bank);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const checkOnly = process.argv.includes('--check');
  const bank = await buildPldcHardBank();
  if (!checkOnly) {
    await writeFile(pldcHardOutputPath, `${JSON.stringify(bank, null, 2)}\n`, 'utf8');
  }
  const byChapter = PLDC_HARD_CHAPTERS.map(
    (c) => `${c.shortName}: ${bank.filter((q) => q.chapterId === c.id).length}`,
  ).join(' | ');
  console.log(`PLDC Nâng cao & Đánh đố: ${bank.length} câu trong 5 chương (${byChapter}).`);
}
