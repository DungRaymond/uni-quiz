import { createHmac, randomInt, randomUUID, timingSafeEqual, createHash } from 'node:crypto';
import { validIntegerFields } from './question-fields.mjs';

export const QUIZ_SIZE = 40;
export const TOKEN_TTL = 24 * 60 * 60 * 1000;
export class QuizError extends Error {}

export function validateBank(bank) {
  if (!Array.isArray(bank)) throw new QuizError('Ngân hàng câu hỏi không hợp lệ.');
  const ids = new Set();
  for (const question of bank) {
    if (!question || typeof question.id !== 'string' || !question.id || ids.has(question.id)
      || !Number.isInteger(question.sourceNumber) || question.sourceNumber < 1
      || typeof question.prompt !== 'string' || !question.prompt.trim()
      || typeof question.explanation !== 'string' || !question.explanation.trim()
      || typeof question.active !== 'boolean' || !Array.isArray(question.options)) {
      throw new QuizError('Ngân hàng có câu hỏi thiếu hoặc sai định dạng.');
    }
    if (question.inputFields !== undefined) {
      if (!validIntegerFields(question.inputFields) || question.options.length
        || question.correctKey !== null || question.optionExplanations !== undefined) {
        throw new QuizError('Ngân hàng có câu điền giá trị sai định dạng.');
      }
    } else if (question.options.length < 2 || question.options.length > 5
      || question.options.some((option, index) => !option || option.key !== 'ABCDE'[index] || typeof option.text !== 'string' || !option.text.trim())
      || (!(question.correctKey === null && !question.active)
        && !question.options.some((option) => option.key === question.correctKey))) {
      throw new QuizError('Ngân hàng có phương án hoặc đáp án sai định dạng.');
    }
    if (question.optionExplanations !== undefined) {
      if (!question.optionExplanations || typeof question.optionExplanations !== 'object' || Array.isArray(question.optionExplanations)) {
        throw new QuizError('Ngân hàng có giải thích phương án sai định dạng.');
      }
      const validKeys = new Set(question.options.map((option) => option.key));
      for (const [key, value] of Object.entries(question.optionExplanations)) {
        if (!validKeys.has(key) || typeof value !== 'string' || !value.trim()) {
          throw new QuizError('Ngân hàng có giải thích phương án sai định dạng.');
        }
      }
    }
    ids.add(question.id);
  }
  return bank;
}

export function sampleQuestions(bank, count = QUIZ_SIZE) {
  const questions = bank.filter((question) => question.active);
  if (questions.length < count) throw new QuizError(`Cần ít nhất ${count} câu hợp lệ để tạo đề.`);
  for (let index = questions.length - 1; index > 0; index--) {
    const swap = randomInt(index + 1);
    [questions[index], questions[swap]] = [questions[swap], questions[index]];
  }
  return questions.slice(0, count);
}

export function publicQuestion(question) {
  const result = { id: question.id, sourceNumber: question.sourceNumber, prompt: question.prompt, options: question.options };
  if (typeof question.chapterId === 'string' && question.chapterId) result.chapterId = question.chapterId;
  if (typeof question.chapterName === 'string' && question.chapterName) result.chapterName = question.chapterName;
  if (question.inputFields) {
    result.inputFields = question.inputFields.map(({ key, label, type, unit, tolerance }) => ({
      key,
      label,
      type,
      ...(typeof unit === 'string' && unit ? { unit } : {}),
      ...(typeof tolerance === 'number' ? { tolerance } : {}),
    }));
  }
  return result;
}

export function bankVersion(bank) {
  return createHash('sha256').update(JSON.stringify(bank)).digest('hex');
}

export function signAttempt(ids, version, secret, now = Date.now()) {
  const payload = Buffer.from(JSON.stringify({ id: randomUUID(), ids, version, expires: now + TOKEN_TTL })).toString('base64url');
  const signature = createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

export function verifyAttempt(token, bank, secret, now = Date.now()) {
  if (typeof token !== 'string' || token.length > 8192) throw new QuizError('Mã bài làm không hợp lệ.');
  const [payload, signature, extra] = token.split('.');
  if (!payload || !signature || extra) throw new QuizError('Mã bài làm không hợp lệ.');
  const expected = createHmac('sha256', secret).update(payload).digest();
  const actual = Buffer.from(signature, 'base64url');
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) throw new QuizError('Mã bài làm không hợp lệ.');
  let attempt;
  try { attempt = JSON.parse(Buffer.from(payload, 'base64url').toString()); }
  catch { throw new QuizError('Mã bài làm không hợp lệ.'); }
  if (!Number.isFinite(attempt.expires) || attempt.expires <= now) throw new QuizError('Bài làm hết hạn. Hãy tạo đề mới.');
  if (attempt.version !== bankVersion(bank)) throw new QuizError('Ngân hàng câu hỏi đã cập nhật. Hãy tạo đề mới.');
  if (typeof attempt.id !== 'string' || !Array.isArray(attempt.ids) || attempt.ids.length !== QUIZ_SIZE || new Set(attempt.ids).size !== QUIZ_SIZE) throw new QuizError('Đề thi không hợp lệ.');
  const questions = attempt.ids.map((id) => bank.find((question) => question.id === id && question.active));
  if (questions.some((question) => !question)) throw new QuizError('Câu hỏi trong đề không còn khả dụng.');
  return { id: attempt.id, questions };
}

export function signBankVersion(version, secret) {
  return createHmac('sha256', secret).update(`bank:${version}`).digest('hex');
}

export function verifyCachedAttempt(body, bank, secret, now = Date.now()) {
  if (typeof body.version !== 'string' || !/^[a-f0-9]{64}$/.test(body.version)) throw new QuizError('Phiên bản ngân hàng không hợp lệ.');
  const expected = Buffer.from(signBankVersion(body.version, secret));
  const actual = Buffer.from(typeof body.bankToken === 'string' ? body.bankToken : '');
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) throw new QuizError('Chữ ký ngân hàng không hợp lệ.');
  if (typeof body.attemptId !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.attemptId)) {
    throw new QuizError('Mã bài làm không hợp lệ.');
  }
  if (!Number.isFinite(body.startedAt) || body.startedAt > now + 60000) throw new QuizError('Thời gian bắt đầu không hợp lệ.');
  if (!Number.isFinite(body.completedAt) || body.completedAt < body.startedAt || body.completedAt > now + 60000) {
    throw new QuizError('Thời gian nộp không hợp lệ.');
  }
  if (body.version !== bankVersion(bank)) throw new QuizError('Ngân hàng câu hỏi đã cập nhật. Hãy tạo đề mới.');
  if (!Array.isArray(body.ids) || body.ids.length !== QUIZ_SIZE || new Set(body.ids).size !== QUIZ_SIZE) throw new QuizError('Đề thi không hợp lệ.');
  const questions = body.ids.map((id) => bank.find((question) => question.id === id && question.active));
  if (questions.some((question) => !question)) throw new QuizError('Câu hỏi trong đề không còn khả dụng.');
  // shortcut: self-study allows local selection; server still validates IDs and grades privately.
  return { id: body.attemptId, questions };
}

export function gradeQuestions(questions, answers) {
  if (!answers || typeof answers !== 'object' || Array.isArray(answers)) throw new QuizError('Câu trả lời không hợp lệ.');
  const byId = new Map(questions.map((question) => [question.id, question]));
  for (const [id, key] of Object.entries(answers)) {
    const question = byId.get(id);
    if (!question || !question.options.some((option) => option.key === key)) {
      throw new QuizError('Câu trả lời ngoài đề hoặc lựa chọn không hợp lệ.');
    }
  }
  const review = questions.map((question) => ({ ...publicQuestion(question), selectedKey: answers[question.id] ?? null,
    correctKey: question.correctKey, explanation: question.explanation, isCorrect: answers[question.id] === question.correctKey }));
  const correct = review.filter((item) => item.isCorrect).length;
  const skipped = review.filter((item) => item.selectedKey === null).length;
  return { total: questions.length, correct, wrong: questions.length - correct - skipped, skipped, review };
}
