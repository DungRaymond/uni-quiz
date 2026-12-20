import { matchFieldAnswer } from './question-fields.mjs';

/**
 * Grade a completed mock exam attempt across both single-choice and numeric-form questions.
 */
export function gradeMockAttempt(questions, choiceAnswers = {}, formValues = {}) {
  let correct = 0;
  let wrong = 0;
  let skipped = 0;

  const review = questions.map((question) => {
    if (question.inputFields && question.inputFields.length > 0) {
      const raw = formValues[question.id] ?? {};
      const submittedFields = {};
      let hasAny = false;
      let allMatch = true;

      for (const field of question.inputFields) {
        const text = String(raw[field.key] ?? '').trim();
        submittedFields[field.key] = text;
        if (text.length > 0) hasAny = true;
        if (!matchFieldAnswer(field, text)) {
          allMatch = false;
        }
      }

      const isSkipped = !hasAny;
      const isCorrect = !isSkipped && allMatch;
      if (isSkipped) skipped++;
      else if (isCorrect) correct++;
      else wrong++;

      return {
        question,
        isCorrect,
        isSkipped,
        selectedKey: null,
        submittedFields,
      };
    }

    const selectedKey = choiceAnswers[question.id] ?? null;
    const isSkipped = !selectedKey;
    const isCorrect = Boolean(selectedKey && selectedKey === question.correctKey);
    if (isSkipped) skipped++;
    else if (isCorrect) correct++;
    else wrong++;

    return {
      question,
      isCorrect,
      isSkipped,
      selectedKey,
      submittedFields: null,
    };
  });

  const total = questions.length;
  const score10 = total > 0 ? Math.round((correct / total) * 1000) / 100 : 0;

  return { total, correct, wrong, skipped, score10, review };
}
