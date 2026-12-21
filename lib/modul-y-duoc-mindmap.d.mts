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
export const MODUL_Y_DUOC_MINDMAP_SPEC: MindmapSpec;

export function validateModulYDuocClosure(): MindmapClosureReport;
export function getModulYDuocNodeClosure(nodeId: string): NodeClosure | null;
