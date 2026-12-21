import type { MindmapSpec } from './mindmap-engine.mjs';

export const MINDMAP_SUBJECT_IDS: string[];

export function getMindmapForSubject(subjectId: string): MindmapSpec | null;

export function getMindmapHref(subjectId: string): string | null;
