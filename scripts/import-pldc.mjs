import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const pldcSourceDir = process.env.PLDC_SOURCE_DIR || 'F:\\repo\\uni\\plqc';
export const pldcSources = [
  path.join(pldcSourceDir, 'de-cuong-phap-luat-dai-cuong.md'),
  path.join(pldcSourceDir, 'ngan-hang-cau-hoi-phap-luat-dai-cuong.md'),
];
export const pldcOutputPath = path.join(root, 'data/pldc-bank.json');

export function parsePldcMarkdown(markdown) {
  const lines = markdown.split(/\r?\n/);
  const parsed = [];
  let section = '';
  let current = null;

  const flush = () => {
    if (current) {
      parsed.push(current);
      current = null;
    }
  };

  for (const line of lines) {
    if (/^##\s+/.test(line)) {
      flush();
      section = line.replace(/^##\s+/, '').trim();
      continue;
    }
    const questionMatch = line.match(/^\*\*(\d+)\.\*\*\s*(.*)$/);
    if (questionMatch) {
      flush();
      current = {
        sourceNumber: Number(questionMatch[1]),
        section,
        prompt: questionMatch[2].trim(),
        options: [],
        notes: [],
      };
      continue;
    }
    if (!current) continue;
    if (line.trim() === '---') {
      flush();
      continue;
    }
    const optionMatch = line.match(/^([a-eA-E])[.)]\s+(.+)$/);
    if (optionMatch) {
      const key = optionMatch[1].toUpperCase();
      const raw = optionMatch[2].trim();
      const isCorrect = /\[ĐÚNG\]\s*$/i.test(raw);
      const text = raw.replace(/\s*\[ĐÚNG\]\s*$/i, '').trim();
      current.options.push({ key, text, isCorrect });
      continue;
    }
    if (line.startsWith('>')) {
      const note = line.replace(/^>\s*/, '').replace(/^\*+|\*+$/g, '').trim();
      if (note) current.notes.push(note);
    }
  }
  flush();
  return parsed;
}

function isValidParsedQuestion(question) {
  if (!question.prompt || !Number.isInteger(question.sourceNumber) || question.sourceNumber < 1) return false;
  const count = question.options.length;
  if (count < 2 || count > 5) return false;
  const expectedKeys = 'ABCDE'.slice(0, count);
  if (question.options.map((option) => option.key).join('') !== expectedKeys) return false;
  if (question.options.some((option) => !option.text)) return false;
  return question.options.filter((option) => option.isCorrect).length === 1;
}

export function buildPldcBank(markdownList) {
  const normalizePrompt = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const seen = new Set();
  const bank = [];

  for (const markdown of markdownList) {
    for (const item of parsePldcMarkdown(markdown)) {
      if (!isValidParsedQuestion(item)) continue;
      const key = normalizePrompt(item.prompt);
      if (seen.has(key)) continue;
      seen.add(key);

      const correctOption = item.options.find((option) => option.isCorrect);
      const explanation = item.notes.length > 0
        ? `${item.notes.join(' ')}${item.section ? ` (${item.section})` : ''}`
        : `${item.section ? `${item.section}. ` : ''}Đáp án đúng: ${correctOption.key}. ${correctOption.text}`;

      bank.push({
        id: `pldc-${String(bank.length + 1).padStart(3, '0')}`,
        sourceNumber: item.sourceNumber,
        prompt: item.prompt,
        options: item.options.map(({ key: optionKey, text }) => ({ key: optionKey, text })),
        correctKey: correctOption.key,
        explanation,
        active: true,
        exclusionReason: null,
      });
    }
  }
  return bank;
}

async function main() {
  const markdownList = await Promise.all(pldcSources.map((sourcePath) => readFile(sourcePath, 'utf8')));
  const bank = buildPldcBank(markdownList);
  if (bank.length < 30) throw new Error('Ngân hàng Pháp luật đại cương phải có ít nhất 30 câu hợp lệ.');
  if (!process.argv.includes('--check')) {
    await mkdir(path.dirname(pldcOutputPath), { recursive: true });
    await writeFile(pldcOutputPath, `${JSON.stringify(bank, null, 2)}\n`, 'utf8');
  }
  console.log(`Pháp luật đại cương: ${bank.length} câu hợp lệ (đã lọc trùng và câu thiếu đáp án).`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
