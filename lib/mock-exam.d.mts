import type { OptionKey, Question } from './types';

export type MockReviewItem = {
  question: Question;
  isCorrect: boolean;
  isSkipped: boolean;
  selectedKey: OptionKey | null;
  submittedFields: Record<string, string> | null;
};

export type MockExamResult = {
  total: number;
  correct: number;
  wrong: number;
  skipped: number;
  score10: number;
  review: MockReviewItem[];
};

export function gradeMockAttempt(
  questions: Question[],
  choiceAnswers?: Record<string, OptionKey | undefined>,
  formValues?: Record<string, Record<string, string>>,
): MockExamResult;
