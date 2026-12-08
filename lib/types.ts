export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';
export type IntegerField = { key: string; label: string; type: 'integer'; answer: number };
type QuestionBase = {
  id: string;
  sourceNumber: number;
  chapterId?: string;
  chapterName?: string;
  prompt: string;
  explanation: string;
};
export type ChoiceQuestion = QuestionBase & {
  options: { key: OptionKey; text: string }[];
  correctKey: OptionKey;
  optionExplanations?: Partial<Record<OptionKey, string>>;
  inputFields?: never;
};
export type FormQuestion = QuestionBase & {
  options: [];
  correctKey: null;
  inputFields: IntegerField[];
  optionExplanations?: never;
};
export type Question = ChoiceQuestion | FormQuestion;
export type BankQuestion = (Question & { active: boolean; exclusionReason: string | null })
  | (Omit<ChoiceQuestion, 'correctKey'> & { active: false; exclusionReason: string; correctKey: null });
export type PublicQuestion = Omit<QuestionBase, 'explanation'> & {
  options: ChoiceQuestion['options'];
  inputFields?: Omit<IntegerField, 'answer'>[];
};
export type Attempt = { token: string; questions: Question[] };
export type Result = {
  total: number;
  correct: number;
  wrong: number;
  skipped: number;
  review: (ChoiceQuestion & { selectedKey: OptionKey | null; isCorrect: boolean })[];
};
