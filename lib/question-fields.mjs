export function validInputFields(fields) {
  return Array.isArray(fields)
    && fields.length > 0
    && fields.length <= 6
    && fields.every((field) => {
      if (!field || typeof field.key !== 'string' || !/^[a-z][a-z0-9_]*$/.test(field.key)) return false;
      if (typeof field.label !== 'string' || !field.label.trim()) return false;
      if (field.unit !== undefined && (typeof field.unit !== 'string' || !field.unit.trim())) return false;
      if (field.type === 'integer') {
        return Number.isSafeInteger(field.answer) && field.tolerance === undefined;
      }
      if (field.type === 'number') {
        if (typeof field.answer !== 'number' || !Number.isFinite(field.answer)) return false;
        if (field.tolerance !== undefined) {
          if (typeof field.tolerance !== 'number' || !Number.isFinite(field.tolerance) || field.tolerance < 0 || field.tolerance > 10) {
            return false;
          }
        }
        return true;
      }
      return false;
    })
    && new Set(fields.map((field) => field.key)).size === fields.length;
}

export const validIntegerFields = validInputFields;

export function normalizeNumericText(raw) {
  return String(raw ?? '').trim().replace(/[\u2212\u2013\u2014]/g, '-');
}

export function matchFieldAnswer(field, rawValue) {
  const text = normalizeNumericText(rawValue);
  if (!text) return false;
  if (field.type === 'integer') {
    return /^[+-]?\d+$/.test(text) && Number(text) === field.answer;
  }
  if (field.type === 'number') {
    let normalized = text;
    if (normalized.includes(',')) {
      if (normalized.includes('.') || normalized.split(',').length > 2) return false;
      normalized = normalized.replace(',', '.');
    }
    if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(normalized)) return false;
    const parsed = Number(normalized);
    if (!Number.isFinite(parsed)) return false;
    const tolerance = typeof field.tolerance === 'number' ? field.tolerance : 1e-6;
    return Math.abs(parsed - field.answer) <= tolerance + 1e-12;
  }
  return false;
}

export function formatFieldAnswer(field) {
  const base = field.type === 'number'
    ? String(field.answer).replace('.', ',')
    : String(field.answer);
  return field.unit ? `${base} ${field.unit}` : base;
}
