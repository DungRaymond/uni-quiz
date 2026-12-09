export const QUIZ_DURATION_MS: number;
export const MOCK_EXAM_DURATIONS: readonly [20, 30];
export function remainingSeconds(startedAt: number, now?: number, durationMs?: number): number;
export function finishTime(startedAt: number, now?: number, durationMs?: number): number;
export function formatTime(seconds: number): string;
