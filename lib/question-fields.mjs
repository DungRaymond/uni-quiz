export function validIntegerFields(fields) {
  return Array.isArray(fields) && fields.length > 0 && fields.every((field) =>
    field && typeof field.key === 'string' && /^[a-z][a-z0-9_]*$/.test(field.key)
    && typeof field.label === 'string' && field.label.trim()
    && field.type === 'integer' && Number.isSafeInteger(field.answer))
    && new Set(fields.map((field) => field.key)).size === fields.length;
}
