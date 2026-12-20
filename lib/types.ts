export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';
export type NumericField =
  | { key: string; label: string; type: 'integer'; answer: number; unit?: string; tolerance?: undefined }
  | { key: string; label: string; type: 'number'; answer: number; tolerance?: number; unit?: string };
export type IntegerField = NumericField;
export type PublicNumericField =
  | { key: string; label: string; type: 'integer'; unit?: string }
  | { key: string; label: string; type: 'number'; tolerance?: number; unit?: string };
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
  inputFields: NumericField[];
  optionExplanations?: never;
};
export type Question = ChoiceQuestion | FormQuestion;
export type BankQuestion = (Question & { active: boolean; exclusionReason: string | null })
  | (Omit<ChoiceQuestion, 'correctKey'> & { active: false; exclusionReason: string; correctKey: null });
export type PublicQuestion = Omit<QuestionBase, 'explanation'> & {
  options: ChoiceQuestion['options'];
  inputFields?: PublicNumericField[];
};
export type Attempt = { token: string; questions: Question[] };
export type Result = {
  total: number;
  correct: number;
  wrong: number;
  skipped: number;
  review: (ChoiceQuestion & { selectedKey: OptionKey | null; isCorrect: boolean })[];
};
