import type {
  MindmapCanvas,
  MindmapClosureReport,
  MindmapEdge,
  MindmapModule,
  MindmapNode,
  MindmapSpec,
  NodeClosure,
} from './mindmap-engine.mjs';

export const CANVAS: MindmapCanvas;
export const MINDMAP_MODULES: MindmapModule[];
export const MINDMAP_NODES: MindmapNode[];
export const MINDMAP_EDGES: MindmapEdge[];
export const HOA_VO_CO_MINDMAP_SPEC: MindmapSpec;

export function validateHoaVoCoClosure(): MindmapClosureReport;
export function getHoaVoCoNodeClosure(nodeId: string): NodeClosure | null;
