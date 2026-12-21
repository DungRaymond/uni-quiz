import { PLDC_MINDMAP_SPEC } from './pldc-mindmap.mjs';
import { LY_DUOC_MINDMAP_SPEC } from './ly-duoc-mindmap.mjs';
import { HOA_VO_CO_MINDMAP_SPEC } from './hoa-vo-co-mindmap.mjs';
import { MODUL_Y_DUOC_MINDMAP_SPEC } from './modul-y-duoc-mindmap.mjs';

const LY_DUOC_HARD_MINDMAP_SPEC = {
  ...LY_DUOC_MINDMAP_SPEC,
  subjectId: 'ly-duoc-hard',
  quizChapterSubjectId: 'ly-duoc-hard',
  title: 'Sơ đồ tư duy Lý – Dược (Nâng cao)',
};

const MINDMAP_REGISTRY = {
  pldc: PLDC_MINDMAP_SPEC,
  'ly-duoc': LY_DUOC_MINDMAP_SPEC,
  'ly-duoc-hard': LY_DUOC_HARD_MINDMAP_SPEC,
  'hoa-vo-co': HOA_VO_CO_MINDMAP_SPEC,
  'modul-y-duoc': MODUL_Y_DUOC_MINDMAP_SPEC,
};

export const MINDMAP_SUBJECT_IDS = Object.keys(MINDMAP_REGISTRY);

export function getMindmapForSubject(subjectId) {
  return MINDMAP_REGISTRY[subjectId] ?? null;
}

export function getMindmapHref(subjectId) {
  if (!getMindmapForSubject(subjectId)) return null;
  return subjectId === 'pldc' ? '/pldc/mindmap' : `/mindmap/${subjectId}`;
}
