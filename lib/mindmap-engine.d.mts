export type MindmapSide = 'top' | 'right' | 'bottom' | 'left';
export type MindmapVisibility = 'public' | 'internal';
export type MindmapStereotype = 'Class' | 'Abstract' | 'Component' | 'Enum' | 'Event';
export type MindmapEdgeKind = 'composition' | 'aggregation' | 'inheritance' | 'association' | 'dependency';

export interface MindmapModule {
  id: string;
  label: string;
  shortLabel: string;
  quizChapterId: string;
  color: string;
  tint: string;
  description: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface MindmapAttribute {
  visibility: '+' | '-' | '#';
  name: string;
  type: string;
  refNodeId?: string;
  note: string;
  items?: string[];
}

export interface MindmapMethod {
  visibility: '+' | '-' | '#';
  signature: string;
  refNodeIds?: string[];
  effect: string;
  items?: string[];
}

export type MindmapInvariant = string | { text: string; items: string[] };

export interface MindmapNode {
  id: string;
  moduleId: string;
  stereotype: MindmapStereotype;
  visibility: MindmapVisibility;
  isCoreLoop?: boolean;
  name: string;
  codeName: string;
  summary: string;
  attributes: MindmapAttribute[];
  methods: MindmapMethod[];
  invariants: MindmapInvariant[];
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface MindmapEdge {
  id: string;
  from: string;
  to: string;
  fromSide: MindmapSide;
  toSide: MindmapSide;
  kind: MindmapEdgeKind;
  label: string;
  isCoreLoop?: boolean;
  curveOffset?: number;
  waypoints?: [number, number][];
  labelPos?: [number, number];
  explanation: string;
}

export interface MindmapCanvas {
  width: number;
  height: number;
}

export interface MindmapSpec {
  subjectId: string;
  quizChapterSubjectId?: string;
  title: string;
  subtitle: string;
  loopTitle: string;
  loopDescription: string;
  loopStartId: string;
  canvas: MindmapCanvas;
  modules: MindmapModule[];
  nodes: MindmapNode[];
  edges: MindmapEdge[];
}

export interface MindmapClosureReport {
  ok: boolean;
  errors: string[];
  stats: {
    moduleCount: number;
    nodeCount: number;
    publicCount: number;
    internalCount: number;
    edgeCount: number;
    crossModuleEdges: number;
    boundaryLeaks: number;
    coreLoopModules: number;
  };
}

export interface NodeClosure {
  node: MindmapNode;
  module: MindmapModule | null;
  incoming: MindmapEdge[];
  outgoing: MindmapEdge[];
  neighborIds: string[];
  internalPeers: MindmapNode[];
}

export interface MindmapViewBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface MindmapRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface MindmapPoint {
  x: number;
  y: number;
}

export function validateMindmapClosure(spec: {
  canvas: MindmapCanvas;
  modules: MindmapModule[];
  nodes: MindmapNode[];
  edges: MindmapEdge[];
  loopStartId?: string;
}): MindmapClosureReport;

export function getNodeClosure(
  spec: {
    modules: MindmapModule[];
    nodes: MindmapNode[];
    edges: MindmapEdge[];
  },
  nodeId: string,
): NodeClosure | null;

export function clampMindmapViewBox(canvas: MindmapCanvas, next: MindmapViewBox): MindmapViewBox;

export function computePinchViewBox(
  canvas: MindmapCanvas,
  params: {
    origViewBox: MindmapViewBox;
    rect: MindmapRect;
    startMid: MindmapPoint;
    curMid: MindmapPoint;
    startDist: number;
    curDist: number;
  },
): MindmapViewBox;
