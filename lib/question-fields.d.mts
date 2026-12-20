import type { NumericField } from './types';

export function validInputFields(fields: unknown): fields is NumericField[];
export function validIntegerFields(fields: unknown): fields is NumericField[];
export function normalizeNumericText(raw: unknown): string;
export function matchFieldAnswer(field: NumericField, rawValue: unknown): boolean;
export function formatFieldAnswer(field: NumericField): string;
