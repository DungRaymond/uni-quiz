export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';
export type Question = {
  id: string;
  sourceNumber: number;
  chapterId?: string;
  chapterName?: string;
  prompt: string;
  options: { key: OptionKey; text: string }[];
  correctKey: OptionKey;
  explanation: string;
  optionExplanations?: Partial<Record<OptionKey, string>>;
};
export type BankQuestion = Omit<Question, 'correctKey' | 'explanation'> & {
  correctKey: OptionKey;
  explanation: string;
  active: boolean;
  exclusionReason: string | null;
};
export type Attempt = { token: string; questions: Question[] };
export type Result = {
  total: number;
  correct: number;
  wrong: number;
  skipped: number;
  review: (Question & { selectedKey: OptionKey | null; correctKey: OptionKey; explanation: string; isCorrect: boolean })[];
};
