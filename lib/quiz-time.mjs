export const QUIZ_DURATION_MS = 15 * 60 * 1000;
export const MOCK_EXAM_DURATIONS = [20, 30];

export function remainingSeconds(startedAt, now = Date.now(), durationMs = QUIZ_DURATION_MS) {
  return Math.max(0, Math.min(durationMs / 1000, Math.ceil((startedAt + durationMs - now) / 1000)));
}

export function finishTime(startedAt, now = Date.now(), durationMs = QUIZ_DURATION_MS) {
  return Math.max(startedAt, Math.min(now, startedAt + durationMs));
}

export function formatTime(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}
