// Helpers to author new Hóa vô cơ questions. Numeric answers are computed in code.
export const items = [];
export const R = 8.314;
export const F = 96485;
export const fmt = (x, d = 2) => x.toFixed(d).replace('.', ',');
export const r = (x, d = 2) => Number(x.toFixed(d));

/** field: [key, label, type, answer, unit?, tolerance?] */
export function form(chapterId, prompt, fields, explanation) {
  items.push({
    kind: 'form', chapterId, prompt, explanation,
    inputFields: fields.map(([key, label, type, answer, unit, tolerance]) => ({
      key, label, type, answer,
      ...(unit ? { unit } : {}),
      ...(type === 'number' ? { tolerance: tolerance ?? 0.01 } : {}),
    })),
  });
}

/** options: first is correct. wrong: 3 explanations for the 3 wrong options in given order. */
export function mcq(chapterId, prompt, options, explanation, wrong) {
  items.push({ kind: 'mcq', chapterId, prompt, options, explanation, wrong });
}
