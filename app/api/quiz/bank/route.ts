import { NextResponse } from 'next/server';
import { loadBank } from '../../../../lib/bank';
import { bankVersion, publicQuestion } from '../../../../lib/quiz-core.mjs';
import { DEFAULT_SUBJECT, isValidSubject } from '../../../../lib/subjects.mjs';

export const runtime = 'nodejs';
export async function GET(request: Request) {
  try {
    const subject = new URL(request.url).searchParams.get('subject') ?? DEFAULT_SUBJECT;
    if (!isValidSubject(subject)) {
      return NextResponse.json({ error: 'Môn học không hợp lệ.' }, { status: 400 });
    }
    const bank = await loadBank(subject);
    const version = bankVersion(bank);
    const headers = { ETag: `"${version}"`, 'Cache-Control': 'no-store' };
    const active = bank.filter((question) => question.active);
    return NextResponse.json({ version, excluded: bank.filter((question) => !question.active).length,
      questions: active.map(publicQuestion),
      answerKeys: active.map((question) => ({
        id: question.id,
        correctKey: question.correctKey,
        explanation: question.explanation,
        ...(question.inputFields ? { fieldAnswers: Object.fromEntries(question.inputFields.map((field) => [field.key, field.answer])) } : {}),
        ...(question.optionExplanations ? { optionExplanations: question.optionExplanations } : {}),
      })) }, { headers });
  } catch (error) {
    console.error('Refresh question cache:', error);
    return NextResponse.json({ error: 'Không tải được ngân hàng câu hỏi. Hãy thử lại.' }, { status: 503 });
  }
}
