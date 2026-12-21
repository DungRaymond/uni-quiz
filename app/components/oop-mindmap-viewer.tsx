'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  clampMindmapViewBox,
  computePinchViewBox,
  getNodeClosure,
  validateMindmapClosure,
  type MindmapEdge,
  type MindmapEdgeKind,
  type MindmapNode,
  type MindmapSide,
  type MindmapSpec,
  type MindmapStereotype,
  type MindmapVisibility,
} from '../../lib/mindmap-engine.mjs';

type ViewMode = 'all' | 'core-loop' | 'boundary';

interface ViewBoxState {
  x: number;
  y: number;
  w: number;
  h: number;
}

const EDGE_KIND_LABELS: Record<MindmapEdgeKind, string> = {
  composition: 'Hợp thành (◆)',
  aggregation: 'Tập hợp (◇)',
  inheritance: 'Kế thừa (▷)',
  association: 'Liên kết (→)',
  dependency: 'Phụ thuộc (⇢)',
};

const STEREOTYPE_LABELS: Record<MindmapStereotype, string> = {
  Class: 'Lớp đối tượng',
  Abstract: 'Lớp trừu tượng',
  Component: 'Thành phần',
  Enum: 'Phân loại',
  Event: 'Sự kiện',
};

const VISIBILITY_LABELS: Record<MindmapVisibility, string> = {
  public: 'Công khai',
  internal: 'Nội bộ',
};

function anchorPoint(node: MindmapNode, side: MindmapSide): [number, number] {
  if (side === 'top') return [node.x + node.w / 2, node.y];
  if (side === 'right') return [node.x + node.w, node.y + node.h / 2];
  if (side === 'bottom') return [node.x + node.w / 2, node.y + node.h];
  return [node.x, node.y + node.h / 2];
}

function buildEdgeGeometry(
  edge: MindmapEdge,
  nodeMap: Map<string, MindmapNode>,
): { d: string; labelX: number; labelY: number } {
  const fromNode = nodeMap.get(edge.from);
  const toNode = nodeMap.get(edge.to);
  if (!fromNode || !toNode) return { d: '', labelX: 0, labelY: 0 };

  const [x1, y1] = anchorPoint(fromNode, edge.fromSide);
  const [x2, y2] = anchorPoint(toNode, edge.toSide);

  if (edge.waypoints && edge.waypoints.length > 0) {
    const pts: [number, number][] = [[x1, y1], ...edge.waypoints, [x2, y2]];
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i - 1];
      const [bx, by] = pts[i];
      const [cx, cy] = pts[i + 1];
      const len1 = Math.hypot(bx - ax, by - ay);
      const len2 = Math.hypot(cx - bx, cy - by);
      const r = Math.min(14, len1 / 2, len2 / 2);
      if (r <= 0.5 || len1 === 0 || len2 === 0) {
        d += ` L ${bx} ${by}`;
      } else {
        const p1x = bx - ((bx - ax) / len1) * r;
        const p1y = by - ((by - ay) / len1) * r;
        const p2x = bx + ((cx - bx) / len2) * r;
        const p2y = by + ((cy - by) / len2) * r;
        d += ` L ${p1x} ${p1y} Q ${bx} ${by} ${p2x} ${p2y}`;
      }
    }
    const last = pts[pts.length - 1];
    d += ` L ${last[0]} ${last[1]}`;

    if (edge.labelPos) {
      return { d, labelX: edge.labelPos[0], labelY: edge.labelPos[1] };
    }

    const startSeg = pts.length >= 4 ? 1 : 0;
    const endSeg = pts.length >= 4 ? pts.length - 2 : pts.length - 1;
    let bestLen = -1;
    let labelX = pts[Math.floor(pts.length / 2)][0];
    let labelY = pts[Math.floor(pts.length / 2)][1];
    for (let i = startSeg; i < endSeg; i++) {
      const [ax, ay] = pts[i];
      const [bx, by] = pts[i + 1];
      const segLen = Math.hypot(bx - ax, by - ay);
      if (segLen > bestLen) {
        bestLen = segLen;
        labelX = (ax + bx) / 2;
        labelY = (ay + by) / 2;
      }
    }
    return { d, labelX, labelY };
  }

  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const pull = Math.min(130, Math.max(46, dist * 0.36));

  const dir = (side: MindmapSide): [number, number] => {
    if (side === 'top') return [0, -1];
    if (side === 'right') return [1, 0];
    if (side === 'bottom') return [0, 1];
    return [-1, 0];
  };

  const [d1x, d1y] = dir(edge.fromSide);
  const [d2x, d2y] = dir(edge.toSide);
  const offset = edge.curveOffset ?? 0;
  const nx = -dy / dist;
  const ny = dx / dist;

  const c1x = x1 + d1x * pull + nx * offset;
  const c1y = y1 + d1y * pull + ny * offset;
  const c2x = x2 + d2x * pull + nx * offset;
  const c2y = y2 + d2y * pull + ny * offset;

  const labelX = edge.labelPos ? edge.labelPos[0] : 0.125 * x1 + 0.375 * c1x + 0.375 * c2x + 0.125 * x2;
  const labelY = edge.labelPos ? edge.labelPos[1] : 0.125 * y1 + 0.375 * c1y + 0.375 * c2y + 0.125 * y2;

  return {
    d: `M ${x1} ${y1} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${x2} ${y2}`,
    labelX,
    labelY,
  };
}

function wrapText(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    const usedWords = lines.join(' ').split(/\s+/).filter(Boolean).length;
    const rest = words.slice(usedWords).join(' ');
    lines.push(rest.length > maxChars + 2 ? `${rest.slice(0, maxChars - 1)}…` : rest);
  }
  return lines;
}

function truncateLine(text: string, maxChars: number): string {
  return text.length > maxChars ? `${text.slice(0, maxChars - 1)}…` : text;
}

export default function OopMindmapViewer({ spec }: { spec: MindmapSpec }) {
  const CANVAS = spec.canvas;
  const MINDMAP_MODULES = spec.modules;
  const MINDMAP_NODES = spec.nodes;
  const MINDMAP_EDGES = spec.edges;
  const FULL_VIEWBOX: ViewBoxState = useMemo(
    () => ({ x: 0, y: 0, w: CANVAS.width, h: CANVAS.height }),
    [CANVAS.width, CANVAS.height],
  );
  const CORE_LOOP_IDS = useMemo(
    () => MINDMAP_NODES.filter((n) => n.isCoreLoop).map((n) => n.id),
    [MINDMAP_NODES],
  );
  const quizSubjectId = spec.quizChapterSubjectId ?? spec.subjectId;

  const closureReport = useMemo(() => validateMindmapClosure(spec), [spec]);
  const moduleMap = useMemo(() => new Map(MINDMAP_MODULES.map((m) => [m.id, m])), [MINDMAP_MODULES]);
  const nodeMap = useMemo(() => new Map(MINDMAP_NODES.map((n) => [n.id, n])), [MINDMAP_NODES]);

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(spec.loopStartId);
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('all');
  const [viewBox, setViewBox] = useState<ViewBoxState>(FULL_VIEWBOX);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFsDrawer, setShowFsDrawer] = useState(false);

  const svgRef = useRef<SVGSVGElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const usedNativeFsRef = useRef(false);
  const viewBoxRef = useRef<ViewBoxState>(FULL_VIEWBOX);
  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchRef = useRef<{
    active: boolean;
    startDist: number;
    startMid: { x: number; y: number };
    origViewBox: ViewBoxState;
  } | null>(null);
  const suppressClickRef = useRef(false);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    onNodeCard: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: null,
    onNodeCard: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    moved: false,
  });

  useEffect(() => {
    viewBoxRef.current = viewBox;
  }, [viewBox]);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement && usedNativeFsRef.current) {
        usedNativeFsRef.current = false;
        setIsFullscreen(false);
        setShowFsDrawer(false);
      } else if (document.fullscreenElement) {
        usedNativeFsRef.current = true;
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
        setShowFsDrawer(false);
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen]);

  function enterFullscreen() {
    setIsFullscreen(true);
    const el = stageRef.current;
    if (el && typeof el.requestFullscreen === 'function' && !document.fullscreenElement) {
      el.requestFullscreen().then(() => {
        usedNativeFsRef.current = true;
      }).catch(() => {
        usedNativeFsRef.current = false;
      });
    }
  }

  function exitFullscreen() {
    setIsFullscreen(false);
    setShowFsDrawer(false);
    usedNativeFsRef.current = false;
    if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
      document.exitFullscreen().catch(() => {});
    }
  }

  const selectedClosure = useMemo(
    () => (selectedNodeId ? getNodeClosure(spec, selectedNodeId) : null),
    [spec, selectedNodeId],
  );

  const zoomPercent = Math.round((CANVAS.width / viewBox.w) * 100);

  function zoomBy(factor: number) {
    setViewBox((prev) => {
      const nextW = prev.w * factor;
      const nextH = (nextW / CANVAS.width) * CANVAS.height;
      const cx = prev.x + prev.w / 2;
      const cy = prev.y + prev.h / 2;
      return clampMindmapViewBox(CANVAS, { x: cx - nextW / 2, y: cy - nextH / 2, w: nextW, h: nextH });
    });
  }

  function focusModule(moduleId: string | null) {
    setActiveModuleId(moduleId);
    if (!moduleId) {
      setViewBox(FULL_VIEWBOX);
      return;
    }
    const mod = moduleMap.get(moduleId);
    if (!mod) return;
    const pad = 70;
    const aspect = CANVAS.width / CANVAS.height;
    let w = mod.w + pad * 2;
    let h = mod.h + pad * 2;
    if (w / h < aspect) w = h * aspect;
    else h = w / aspect;
    const cx = mod.x + mod.w / 2;
    const cy = mod.y + mod.h / 2;
    setViewBox(clampMindmapViewBox(CANVAS, { x: cx - w / 2, y: cy - h / 2, w, h }));
  }

  function selectNode(nodeId: string) {
    setSelectedNodeId(nodeId);
    if (isFullscreen) setShowFsDrawer(true);
  }

  function isNodeHighlighted(node: MindmapNode): boolean {
    if (viewMode === 'core-loop') return Boolean(node.isCoreLoop);
    if (viewMode === 'boundary') return node.visibility === 'public';
    if (activeModuleId) return node.moduleId === activeModuleId;
    if (selectedClosure) {
      return (
        node.id === selectedClosure.node.id ||
        selectedClosure.neighborIds.includes(node.id)
      );
    }
    return true;
  }

  function isEdgeHighlighted(edge: MindmapEdge): boolean {
    if (viewMode === 'core-loop') return Boolean(edge.isCoreLoop);
    if (viewMode === 'boundary') {
      const fromNode = nodeMap.get(edge.from);
      const toNode = nodeMap.get(edge.to);
      return Boolean(fromNode && toNode && fromNode.moduleId !== toNode.moduleId);
    }
    if (activeModuleId) {
      const fromNode = nodeMap.get(edge.from);
      const toNode = nodeMap.get(edge.to);
      return fromNode?.moduleId === activeModuleId || toNode?.moduleId === activeModuleId;
    }
    if (selectedNodeId) {
      return edge.from === selectedNodeId || edge.to === selectedNodeId;
    }
    return Boolean(edge.isCoreLoop);
  }

  function getTwoPointerMetrics() {
    const pts = [...activePointersRef.current.values()];
    if (pts.length < 2) return null;
    const [p1, p2] = pts;
    const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
    return { dist, mid };
  }

  function handlePointerDown(e: React.PointerEvent<SVGSVGElement>) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointersRef.current.size === 2) {
      const metrics = getTwoPointerMetrics();
      if (metrics) {
        dragRef.current.active = false;
        suppressClickRef.current = true;
        pinchRef.current = {
          active: true,
          startDist: Math.max(10, metrics.dist),
          startMid: metrics.mid,
          origViewBox: viewBoxRef.current,
        };
      }
      try {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.setPointerCapture(e.pointerId);
        }
      } catch { /* ignore unsupported capture */ }
      return;
    }

    if (activePointersRef.current.size === 1) {
      const onNodeCard = Boolean((e.target as HTMLElement).closest('[data-node-card="true"]'));
      dragRef.current = {
        active: true,
        pointerId: e.pointerId,
        onNodeCard,
        startX: e.clientX,
        startY: e.clientY,
        origX: viewBoxRef.current.x,
        origY: viewBoxRef.current.y,
        moved: false,
      };
      if (!onNodeCard) {
        try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      }
    }
  }

  function handlePointerMove(e: React.PointerEvent<SVGSVGElement>) {
    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    if (pinchRef.current?.active && activePointersRef.current.size >= 2) {
      const metrics = getTwoPointerMetrics();
      if (!metrics) return;
      const next = computePinchViewBox(CANVAS, {
        origViewBox: pinchRef.current.origViewBox,
        rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
        startMid: pinchRef.current.startMid,
        curMid: metrics.mid,
        startDist: pinchRef.current.startDist,
        curDist: metrics.dist,
      });
      viewBoxRef.current = next;
      setViewBox(next);
      return;
    }

    if (dragRef.current.active && dragRef.current.pointerId === e.pointerId) {
      const dxPx = e.clientX - dragRef.current.startX;
      const dyPx = e.clientY - dragRef.current.startY;
      if (!dragRef.current.moved && Math.hypot(dxPx, dyPx) > 6) {
        dragRef.current.moved = true;
        suppressClickRef.current = true;
        try {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.setPointerCapture(e.pointerId);
          }
        } catch { /* ignore */ }
      }
      if (!dragRef.current.moved && dragRef.current.onNodeCard) return;

      const cur = viewBoxRef.current;
      const scale = Math.min(rect.width / cur.w, rect.height / cur.h);
      const next = clampMindmapViewBox(CANVAS, {
        ...cur,
        x: dragRef.current.origX - dxPx / scale,
        y: dragRef.current.origY - dyPx / scale,
      });
      viewBoxRef.current = next;
      setViewBox(next);
    }
  }

  function handlePointerUp(e: React.PointerEvent<SVGSVGElement>) {
    activePointersRef.current.delete(e.pointerId);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch { /* ignore */ }

    if (pinchRef.current?.active && activePointersRef.current.size < 2) {
      pinchRef.current = null;
      if (activePointersRef.current.size === 1) {
        const [remId, remPos] = [...activePointersRef.current.entries()][0];
        dragRef.current = {
          active: true,
          pointerId: remId,
          onNodeCard: false,
          startX: remPos.x,
          startY: remPos.y,
          origX: viewBoxRef.current.x,
          origY: viewBoxRef.current.y,
          moved: true,
        };
        return;
      }
    }

    if (activePointersRef.current.size === 0) {
      dragRef.current.active = false;
      dragRef.current.pointerId = null;
      if (suppressClickRef.current) {
        window.setTimeout(() => { suppressClickRef.current = false; }, 0);
      }
    }
  }

  function handleWheel(e: React.WheelEvent<SVGSVGElement>) {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    if (!svgRef.current) {
      zoomBy(e.deltaY > 0 ? 1.12 : 0.89);
      return;
    }
    const rect = svgRef.current.getBoundingClientRect();
    const cursor = { x: e.clientX, y: e.clientY };
    const next = computePinchViewBox(CANVAS, {
      origViewBox: viewBoxRef.current,
      rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
      startMid: cursor,
      curMid: cursor,
      startDist: 100,
      curDist: e.deltaY > 0 ? 89 : 112,
    });
    viewBoxRef.current = next;
    setViewBox(next);
  }

  const selectedModule = selectedClosure?.module ?? null;

  return (
    <>
      <header className="container header">
        <Link className="brand" href={`/?subject=${spec.subjectId}`}>
          <div className="brand-mark" aria-hidden="true">U<span>.</span></div>
          <div className="brand-name">Uni<span>{spec.title}</span></div>
        </Link>
        <div className="header-right">
          <span className="subject-badge">
            <i className="dot" />
            {closureReport.ok
              ? `Bao đóng hợp lệ · ${closureReport.stats.boundaryLeaks} rò rỉ biên`
              : 'Kiểm tra bao đóng'}
          </span>
          <Link className="button secondary" href={`/?subject=${spec.subjectId}`}>
            Luyện trắc nghiệm →
          </Link>
        </div>
      </header>

      <main className="container mindmap-shell">
        <section className="mindmap-hero">
          <div>
            <p className="eyebrow">PHƯƠNG PHÁP HƯỚNG ĐỐI TƯỢNG &amp; BAO ĐÓNG CHẶT CHẼ</p>
            <h1>{spec.title}</h1>
            <p className="muted mindmap-subtitle">{spec.subtitle}</p>
          </div>
          <div className="closure-summary-card">
            <div className="closure-stat">
              <strong>{closureReport.stats.nodeCount}</strong>
              <span>Lớp khái niệm</span>
            </div>
            <div className="closure-stat">
              <strong>{closureReport.stats.moduleCount}</strong>
              <span>Miền bao đóng</span>
            </div>
            <div className="closure-stat">
              <strong>{closureReport.stats.edgeCount}</strong>
              <span>Quan hệ liên kết</span>
            </div>
            <div className="closure-stat">
              <strong>{closureReport.stats.boundaryLeaks}</strong>
              <span>Rò rỉ biên</span>
            </div>
          </div>
        </section>

        <section className="mindmap-toolbar card" aria-label="Điều khiển sơ đồ">
          <div className="mindmap-filter-row">
            <button
              type="button"
              className={`chapter-pill${viewMode === 'all' && !activeModuleId ? ' active' : ''}`}
              onClick={() => {
                setViewMode('all');
                focusModule(null);
              }}
            >
              Toàn bộ ({closureReport.stats.nodeCount})
            </button>
            <button
              type="button"
              className={`chapter-pill${viewMode === 'core-loop' ? ' active' : ''}`}
              onClick={() => {
                setViewMode('core-loop');
                setActiveModuleId(null);
                setViewBox(FULL_VIEWBOX);
              }}
            >
              Vòng khép kín cốt lõi ({CORE_LOOP_IDS.length})
            </button>
            <button
              type="button"
              className={`chapter-pill${viewMode === 'boundary' ? ' active' : ''}`}
              onClick={() => {
                setViewMode('boundary');
                setActiveModuleId(null);
                setViewBox(FULL_VIEWBOX);
              }}
            >
              Biên giao tiếp công khai ({closureReport.stats.publicCount})
            </button>
            {MINDMAP_MODULES.map((mod) => (
              <button
                key={mod.id}
                type="button"
                className={`chapter-pill${activeModuleId === mod.id ? ' active' : ''}`}
                onClick={() => {
                  setViewMode('all');
                  focusModule(activeModuleId === mod.id ? null : mod.id);
                }}
              >
                {mod.shortLabel}
              </button>
            ))}
          </div>

          <div className="mindmap-zoom-row">
            <label className="sr-only" htmlFor="mindmap-jump">Chọn nhanh lớp khái niệm</label>
            <select
              id="mindmap-jump"
              className="mindmap-select"
              value={selectedNodeId ?? ''}
              onChange={(e) => {
                const id = e.target.value;
                if (id) {
                  setViewMode('all');
                  setActiveModuleId(null);
                  selectNode(id);
                }
              }}
            >
              <option value="">Chọn nhanh lớp khái niệm…</option>
              {MINDMAP_NODES.map((node) => (
                <option key={node.id} value={node.id}>
                  {node.name}
                </option>
              ))}
            </select>

            <div className="zoom-controls">
              <button type="button" className="zoom-btn" onClick={() => zoomBy(1.18)} aria-label="Thu nhỏ">
                −
              </button>
              <span className="zoom-label">{zoomPercent}%</span>
              <button type="button" className="zoom-btn" onClick={() => zoomBy(0.84)} aria-label="Phóng to">
                +
              </button>
              <button
                type="button"
                className="zoom-btn zoom-reset"
                onClick={() => {
                  setActiveModuleId(null);
                  setViewBox(FULL_VIEWBOX);
                }}
              >
                Vừa khung
              </button>
            </div>

            <button
              type="button"
              className="button secondary fullscreen-trigger"
              onClick={enterFullscreen}
              aria-label="Xem sơ đồ toàn màn hình"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Toàn màn hình
            </button>
          </div>
        </section>

        <section className="mindmap-workspace">
          <div
            ref={stageRef}
            className={`card mindmap-stage${isFullscreen ? ' is-fullscreen' : ''}`}
          >
            {isFullscreen && (
              <div className="mindmap-fs-bar" role="toolbar" aria-label="Điều khiển toàn màn hình">
                <div className="mindmap-fs-filters">
                  <button
                    type="button"
                    className={`chapter-pill${viewMode === 'all' && !activeModuleId ? ' active' : ''}`}
                    onClick={() => {
                      setViewMode('all');
                      focusModule(null);
                    }}
                  >
                    Toàn bộ
                  </button>
                  <button
                    type="button"
                    className={`chapter-pill${viewMode === 'core-loop' ? ' active' : ''}`}
                    onClick={() => {
                      setViewMode('core-loop');
                      setActiveModuleId(null);
                      setViewBox(FULL_VIEWBOX);
                    }}
                  >
                    Vòng cốt lõi
                  </button>
                  <button
                    type="button"
                    className={`chapter-pill${viewMode === 'boundary' ? ' active' : ''}`}
                    onClick={() => {
                      setViewMode('boundary');
                      setActiveModuleId(null);
                      setViewBox(FULL_VIEWBOX);
                    }}
                  >
                    Biên công khai
                  </button>
                  {MINDMAP_MODULES.map((mod) => (
                    <button
                      key={mod.id}
                      type="button"
                      className={`chapter-pill${activeModuleId === mod.id ? ' active' : ''}`}
                      onClick={() => {
                        setViewMode('all');
                        focusModule(activeModuleId === mod.id ? null : mod.id);
                      }}
                    >
                      {mod.shortLabel}
                    </button>
                  ))}
                </div>

                <div className="mindmap-fs-actions">
                  <div className="zoom-controls">
                    <button type="button" className="zoom-btn" onClick={() => zoomBy(1.18)} aria-label="Thu nhỏ">
                      −
                    </button>
                    <span className="zoom-label">{zoomPercent}%</span>
                    <button type="button" className="zoom-btn" onClick={() => zoomBy(0.84)} aria-label="Phóng to">
                      +
                    </button>
                    <button
                      type="button"
                      className="zoom-btn zoom-reset"
                      onClick={() => {
                        setActiveModuleId(null);
                        setViewBox(FULL_VIEWBOX);
                      }}
                    >
                      Vừa khung
                    </button>
                  </div>

                  {selectedClosure && (
                    <button
                      type="button"
                      className={`chapter-pill${showFsDrawer ? ' active' : ''}`}
                      onClick={() => setShowFsDrawer((prev) => !prev)}
                    >
                      Chi tiết lớp
                    </button>
                  )}

                  <button
                    type="button"
                    className="button secondary fullscreen-exit-btn"
                    onClick={exitFullscreen}
                  >
                    Thoát toàn màn hình
                  </button>
                </div>
              </div>
            )}
            <svg
              ref={svgRef}
              className="mindmap-svg"
              viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
              role="img"
              aria-label={`${spec.title} gồm ${closureReport.stats.moduleCount} miền bao đóng và ${closureReport.stats.nodeCount} lớp khái niệm`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onLostPointerCapture={handlePointerUp}
              onWheel={handleWheel}
            >
              <defs>
                <filter id="node-shadow" x="-8%" y="-8%" width="116%" height="120%">
                  <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#182f27" floodOpacity="0.14" />
                </filter>

                {/* Filled arrow: association */}
                <marker id="arrow-muted" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
                  <path d="M 1 2 L 10 6 L 1 10 z" fill="#718076" />
                </marker>
                <marker id="arrow-active" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
                  <path d="M 1 2 L 10 6 L 1 10 z" fill="#174b37" />
                </marker>

                {/* Open arrow: dependency */}
                <marker id="dep-muted" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
                  <path d="M 2 2 L 10 6 L 2 10" fill="none" stroke="#718076" strokeWidth="1.8" />
                </marker>
                <marker id="dep-active" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
                  <path d="M 2 2 L 10 6 L 2 10" fill="none" stroke="#8f2d34" strokeWidth="2" />
                </marker>

                {/* Hollow triangle: inheritance */}
                <marker id="inh-muted" viewBox="0 0 14 14" refX="12" refY="7" markerWidth="10" markerHeight="10" orient="auto-start-reverse">
                  <path d="M 2 2 L 12 7 L 2 12 z" fill="#fffefa" stroke="#718076" strokeWidth="1.8" />
                </marker>
                <marker id="inh-active" viewBox="0 0 14 14" refX="12" refY="7" markerWidth="11" markerHeight="11" orient="auto-start-reverse">
                  <path d="M 2 2 L 12 7 L 2 12 z" fill="#fffefa" stroke="#1f5c6b" strokeWidth="2" />
                </marker>

                {/* Filled diamond: composition (start) */}
                <marker id="comp-muted" viewBox="0 0 16 12" refX="2" refY="6" markerWidth="11" markerHeight="9" orient="auto">
                  <path d="M 1 6 L 7 2 L 14 6 L 7 10 z" fill="#718076" />
                </marker>
                <marker id="comp-active" viewBox="0 0 16 12" refX="2" refY="6" markerWidth="12" markerHeight="10" orient="auto">
                  <path d="M 1 6 L 7 2 L 14 6 L 7 10 z" fill="#174b37" />
                </marker>

                {/* Hollow diamond: aggregation (start) */}
                <marker id="agg-muted" viewBox="0 0 16 12" refX="2" refY="6" markerWidth="11" markerHeight="9" orient="auto">
                  <path d="M 1 6 L 7 2 L 14 6 L 7 10 z" fill="#fffefa" stroke="#718076" strokeWidth="1.6" />
                </marker>
                <marker id="agg-active" viewBox="0 0 16 12" refX="2" refY="6" markerWidth="12" markerHeight="10" orient="auto">
                  <path d="M 1 6 L 7 2 L 14 6 L 7 10 z" fill="#fffefa" stroke="#174b37" strokeWidth="1.8" />
                </marker>
              </defs>

              <rect x={0} y={0} width={CANVAS.width} height={CANVAS.height} fill="#f9f7f0" />

              {/* LAYER 1: 5 MODULE CLOSURE HULLS */}
              {MINDMAP_MODULES.map((mod) => {
                const dim = activeModuleId !== null && activeModuleId !== mod.id;
                return (
                  <g key={mod.id} opacity={dim ? 0.32 : 1}>
                    <rect
                      x={mod.x}
                      y={mod.y}
                      width={mod.w}
                      height={mod.h}
                      rx={18}
                      fill={mod.tint}
                      stroke={mod.color}
                      strokeWidth={activeModuleId === mod.id ? 2.8 : 1.8}
                      strokeDasharray="8 6"
                    />
                    <g
                      style={{ cursor: 'pointer' }}
                      onClick={() => {
                        setViewMode('all');
                        focusModule(activeModuleId === mod.id ? null : mod.id);
                      }}
                    >
                      <rect
                        x={mod.x + 14}
                        y={mod.y + 10}
                        width={Math.min(mod.w - 28, Math.max(200, Math.ceil(mod.label.length * 7.8 + 26)))}
                        height={28}
                        rx={8}
                        fill={mod.color}
                      />
                      <text
                        x={mod.x + 26}
                        y={mod.y + 29}
                        fill="#ffffff"
                        fontSize={13}
                        fontWeight={700}
                      >
                        {mod.label}
                      </text>
                    </g>
                  </g>
                );
              })}

              {/* LAYER 2: TYPED UML EDGES */}
              {MINDMAP_EDGES.map((edge) => {
                const { d, labelX, labelY } = buildEdgeGeometry(edge, nodeMap);
                const highlighted = isEdgeHighlighted(edge);
                const active = highlighted;
                const strokeColor = !active
                  ? '#9aa89e'
                  : edge.kind === 'dependency'
                    ? '#8f2d34'
                    : edge.kind === 'inheritance'
                      ? '#1f5c6b'
                      : '#174b37';

                const markerEnd =
                  edge.kind === 'dependency'
                    ? `url(#dep-${active ? 'active' : 'muted'})`
                    : edge.kind === 'inheritance'
                      ? `url(#inh-${active ? 'active' : 'muted'})`
                      : edge.kind === 'association'
                        ? `url(#arrow-${active ? 'active' : 'muted'})`
                        : undefined;

                const markerStart =
                  edge.kind === 'composition'
                    ? `url(#comp-${active ? 'active' : 'muted'})`
                    : edge.kind === 'aggregation'
                      ? `url(#agg-${active ? 'active' : 'muted'})`
                      : undefined;

                const showLabel =
                  active &&
                  (viewMode === 'core-loop' ||
                    viewMode === 'boundary' ||
                    selectedNodeId === edge.from ||
                    selectedNodeId === edge.to ||
                    edge.isCoreLoop);

                return (
                  <g key={edge.id} opacity={active ? 1 : 0.28}>
                    <path
                      d={d}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth={active ? (edge.isCoreLoop ? 3 : 2.3) : 1.5}
                      strokeDasharray={edge.kind === 'dependency' ? '6 5' : undefined}
                      markerEnd={markerEnd}
                      markerStart={markerStart}
                    />
                    {showLabel && (() => {
                      const labelW = Math.min(208, edge.label.length * 7.4 + 28);
                      const halfW = labelW / 2;
                      const clampedLabelX = Math.max(halfW + 8, Math.min(CANVAS.width - halfW - 8, labelX));
                      const clampedLabelY = Math.max(18, Math.min(CANVAS.height - 18, labelY));
                      return (
                        <g transform={`translate(${clampedLabelX}, ${clampedLabelY})`}>
                          <rect
                            x={-halfW}
                            y={-12}
                            width={labelW}
                            height={22}
                            rx={11}
                            fill="#fffefa"
                            stroke={strokeColor}
                            strokeWidth={1.2}
                          />
                          <text
                            x={0}
                            y={3}
                            textAnchor="middle"
                            fontSize={11}
                            fontWeight={600}
                            fill={strokeColor}
                          >
                            {edge.label}
                          </text>
                        </g>
                      );
                    })()}
                  </g>
                );
              })}

              {/* LAYER 3: OOP CLASS CARDS */}
              {MINDMAP_NODES.map((node) => {
                const mod = moduleMap.get(node.moduleId);
                const color = mod?.color ?? '#174b37';
                const isSelected = selectedNodeId === node.id;
                const highlighted = isNodeHighlighted(node);
                const isPublic = node.visibility === 'public';
                const titleLines = wrapText(node.name, Math.max(16, Math.floor((node.w - 32) / 9)), 2);
                const headerH = titleLines.length > 1 ? 66 : 52;
                const attrTop = headerH + 14;
                const maxAttrs = Math.min(3, node.attributes.length);
                const methodTop = attrTop + maxAttrs * 18 + 14;
                const maxLineChars = Math.max(24, Math.floor((node.w - 28) / 6.3));

                return (
                  <g
                    key={node.id}
                    data-node-card="true"
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.name} (${VISIBILITY_LABELS[node.visibility]})`}
                    aria-pressed={isSelected}
                    opacity={highlighted ? 1 : 0.25}
                    style={{ cursor: 'pointer' }}
                    filter={isSelected ? 'url(#node-shadow)' : undefined}
                    onClick={() => {
                      if (suppressClickRef.current) return;
                      selectNode(node.id);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        selectNode(node.id);
                      }
                    }}
                  >
                    <rect
                      x={node.x}
                      y={node.y}
                      width={node.w}
                      height={node.h}
                      rx={12}
                      fill="#fffefa"
                      stroke={isSelected ? '#a66b23' : color}
                      strokeWidth={isSelected ? 3.2 : isPublic ? 2 : 1.4}
                      strokeDasharray={isPublic ? undefined : '5 3'}
                    />

                    {/* Header compartment */}
                    <rect
                      x={node.x}
                      y={node.y}
                      width={node.w}
                      height={headerH}
                      rx={12}
                      fill={isPublic ? color : mod?.tint ?? '#eef5f0'}
                    />
                    <rect
                      x={node.x}
                      y={node.y + headerH - 12}
                      width={node.w}
                      height={12}
                      fill={isPublic ? color : mod?.tint ?? '#eef5f0'}
                    />
                    <line
                      x1={node.x}
                      y1={node.y + headerH}
                      x2={node.x + node.w}
                      y2={node.y + headerH}
                      stroke={color}
                      strokeWidth={1.2}
                    />

                    <text
                      x={node.x + 12}
                      y={node.y + 18}
                      fontSize={10.5}
                      fontWeight={600}
                      fill={isPublic ? '#d8e8bd' : color}
                    >
                      {`«${STEREOTYPE_LABELS[node.stereotype]}»`}
                    </text>

                    {/* Visibility badge */}
                    <rect
                      x={node.x + node.w - 82}
                      y={node.y + 7}
                      width={70}
                      height={16}
                      rx={8}
                      fill={isPublic ? 'rgba(255,255,255,0.2)' : '#ffffff'}
                      stroke={isPublic ? 'rgba(255,255,255,0.4)' : color}
                      strokeWidth={0.9}
                    />
                    <text
                      x={node.x + node.w - 47}
                      y={node.y + 18.5}
                      textAnchor="middle"
                      fontSize={9.5}
                      fontWeight={700}
                      fill={isPublic ? '#ffffff' : color}
                    >
                      {VISIBILITY_LABELS[node.visibility]}
                    </text>

                    {titleLines.map((line, i) => (
                      <text
                        key={i}
                        x={node.x + 12}
                        y={node.y + 38 + i * 18}
                        fontSize={14.5}
                        fontWeight={700}
                        fill={isPublic ? '#ffffff' : '#182f27'}
                      >
                        {line}
                      </text>
                    ))}

                    {/* Attributes compartment */}
                    {node.attributes.slice(0, maxAttrs).map((attr, idx) => (
                      <text
                        key={attr.name}
                        x={node.x + 12}
                        y={node.y + attrTop + idx * 18}
                        fontSize={11.5}
                        fontFamily="Arial, 'Times New Roman', sans-serif"
                        fill="#223f36"
                      >
                        {truncateLine(`${attr.visibility} ${attr.name}: ${attr.type}`, maxLineChars)}
                      </text>
                    ))}

                    {/* Divider between attributes and methods */}
                    <line
                      x1={node.x + 10}
                      y1={node.y + methodTop - 12}
                      x2={node.x + node.w - 10}
                      y2={node.y + methodTop - 12}
                      stroke="#dce4d8"
                      strokeWidth={1}
                    />

                    {/* Methods compartment */}
                    {node.methods.slice(0, 2).map((method, idx) => (
                      <text
                        key={method.signature}
                        x={node.x + 12}
                        y={node.y + methodTop + 4 + idx * 18}
                        fontSize={11.5}
                        fontFamily="Arial, 'Times New Roman', sans-serif"
                        fontWeight={500}
                        fill={color}
                      >
                        {truncateLine(`${method.visibility} ${method.signature}`, maxLineChars)}
                      </text>
                    ))}
                  </g>
                );
              })}
            </svg>

            {isFullscreen && showFsDrawer && selectedClosure && (
              <div className="card mindmap-fs-drawer" role="dialog" aria-label={`Chi tiết lớp ${selectedClosure.node.name}`}>
                <div className="fs-drawer-top">
                  <div className="inspector-badges">
                    {selectedModule && (
                      <span
                        className="uml-chip"
                        style={{ backgroundColor: selectedModule.tint, color: selectedModule.color, borderColor: selectedModule.color }}
                      >
                        {selectedModule.shortLabel}
                      </span>
                    )}
                    <span className={`uml-chip ${selectedClosure.node.visibility === 'public' ? 'is-public' : 'is-internal'}`}>
                      {VISIBILITY_LABELS[selectedClosure.node.visibility]} · «{STEREOTYPE_LABELS[selectedClosure.node.stereotype]}»
                    </span>
                  </div>
                  <button
                    type="button"
                    className="fs-drawer-close"
                    onClick={() => setShowFsDrawer(false)}
                    aria-label="Đóng chi tiết lớp"
                  >
                    ×
                  </button>
                </div>
                <h3>{selectedClosure.node.name}</h3>
                <p className="inspector-summary">{selectedClosure.node.summary}</p>
                <div className="inspector-section">
                  <h3>Thuộc tính đóng gói ({selectedClosure.node.attributes.length})</h3>
                  <ul className="inspector-list">
                    {selectedClosure.node.attributes.map((attr) => (
                      <li key={attr.name}>
                        <div className="inspector-sig">
                          <code>{attr.visibility} {attr.name}: {attr.type}</code>
                        </div>
                        <p>{attr.note}</p>
                        {attr.items && attr.items.length > 0 && (
                          <ul className="inspector-sublist">
                            {attr.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="inspector-section">
                  <h3>Phương thức hành vi ({selectedClosure.node.methods.length})</h3>
                  <ul className="inspector-list">
                    {selectedClosure.node.methods.map((method) => (
                      <li key={method.signature}>
                        <div className="inspector-sig">
                          <code>{method.visibility} {method.signature}</code>
                        </div>
                        <p>{method.effect}</p>
                        {method.items && method.items.length > 0 && (
                          <ul className="inspector-sublist">
                            {method.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="inspector-section">
                  <h3>Quy tắc bất biến khép kín</h3>
                  <ul className="inspector-invariants">
                    {selectedClosure.node.invariants.map((inv, idx) => (
                      typeof inv === 'string' ? (
                        <li key={idx}>{inv}</li>
                      ) : (
                        <li key={idx}>
                          {inv.text}
                          <ul className="inspector-sublist">
                            {inv.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </li>
                      )
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <aside className="card mindmap-inspector" aria-live="polite">
            {selectedClosure ? (
              <>
                <div className="inspector-head">
                  <div className="inspector-badges">
                    {selectedModule && (
                      <span
                        className="uml-chip"
                        style={{ backgroundColor: selectedModule.tint, color: selectedModule.color, borderColor: selectedModule.color }}
                      >
                        {selectedModule.label}
                      </span>
                    )}
                    <span className={`uml-chip ${selectedClosure.node.visibility === 'public' ? 'is-public' : 'is-internal'}`}>
                      {VISIBILITY_LABELS[selectedClosure.node.visibility]} · «{STEREOTYPE_LABELS[selectedClosure.node.stereotype]}»
                    </span>
                  </div>
                  <h2>{selectedClosure.node.name}</h2>
                  <p className="inspector-codename">
                    {selectedClosure.node.visibility === 'public'
                      ? 'Phạm vi: Công khai ngoài biên miền'
                      : 'Phạm vi: Đóng gói nội bộ trong miền'}
                  </p>
                  <p className="inspector-summary">{selectedClosure.node.summary}</p>
                </div>

                <div className="inspector-section">
                  <h3>Thuộc tính đóng gói ({selectedClosure.node.attributes.length})</h3>
                  <ul className="inspector-list">
                    {selectedClosure.node.attributes.map((attr) => (
                      <li key={attr.name}>
                        <div className="inspector-sig">
                          <code>{attr.visibility} {attr.name}:</code>{' '}
                          {attr.refNodeId ? (
                            <button
                              type="button"
                              className="inline-node-link"
                              onClick={() => selectNode(attr.refNodeId!)}
                            >
                              {attr.type}
                            </button>
                          ) : (
                            <code>{attr.type}</code>
                          )}
                        </div>
                        <p>{attr.note}</p>
                        {attr.items && attr.items.length > 0 && (
                          <ul className="inspector-sublist">
                            {attr.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="inspector-section">
                  <h3>Phương thức hành vi ({selectedClosure.node.methods.length})</h3>
                  <ul className="inspector-list">
                    {selectedClosure.node.methods.map((method) => (
                      <li key={method.signature}>
                        <div className="inspector-sig">
                          <code>{method.visibility} {method.signature}</code>
                        </div>
                        <p>{method.effect}</p>
                        {method.items && method.items.length > 0 && (
                          <ul className="inspector-sublist">
                            {method.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        )}
                        {method.refNodeIds && method.refNodeIds.length > 0 && (
                          <div className="inspector-ref-row">
                            {method.refNodeIds.map((refId) => (
                              <button
                                key={refId}
                                type="button"
                                className="inline-node-link"
                                onClick={() => selectNode(refId)}
                              >
                                → {nodeMap.get(refId)?.name ?? refId}
                              </button>
                            ))}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="inspector-section">
                  <h3>Quy tắc bất biến khép kín</h3>
                  <ul className="inspector-invariants">
                    {selectedClosure.node.invariants.map((inv, idx) => (
                      typeof inv === 'string' ? (
                        <li key={idx}>{inv}</li>
                      ) : (
                        <li key={idx}>
                          {inv.text}
                          <ul className="inspector-sublist">
                            {inv.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </li>
                      )
                    ))}
                  </ul>
                </div>

                <div className="inspector-section">
                  <h3>Biên liên kết ({selectedClosure.incoming.length} vào · {selectedClosure.outgoing.length} ra)</h3>
                  <div className="closure-links">
                    {selectedClosure.incoming.map((edge) => (
                      <button
                        key={edge.id}
                        type="button"
                        className="closure-edge-btn"
                        onClick={() => selectNode(edge.from)}
                        title={edge.explanation}
                      >
                        <small>{EDGE_KIND_LABELS[edge.kind]}</small>
                        <strong>{nodeMap.get(edge.from)?.name ?? edge.from}</strong>
                        <span>→ {edge.label}</span>
                      </button>
                    ))}
                    {selectedClosure.outgoing.map((edge) => (
                      <button
                        key={edge.id}
                        type="button"
                        className="closure-edge-btn"
                        onClick={() => selectNode(edge.to)}
                        title={edge.explanation}
                      >
                        <small>{EDGE_KIND_LABELS[edge.kind]}</small>
                        <span>{edge.label} →</span>
                        <strong>{nodeMap.get(edge.to)?.name ?? edge.to}</strong>
                      </button>
                    ))}
                  </div>
                </div>

                {selectedModule && (
                  <div className="inspector-footer">
                    <Link
                      className="button primary full"
                      href={`/?subject=${quizSubjectId}&chapter=${selectedModule.quizChapterId}`}
                    >
                      Luyện trắc nghiệm chương này →
                    </Link>
                  </div>
                )}
              </>
            ) : (
              <div className="inspector-head">
                <h2>{spec.loopTitle}</h2>
                <p className="inspector-summary">{spec.loopDescription}</p>
                <div className="closure-links">
                  {CORE_LOOP_IDS.map((id) => {
                    const node = nodeMap.get(id);
                    const mod = node ? moduleMap.get(node.moduleId) : null;
                    return (
                      <button
                        key={id}
                        type="button"
                        className="closure-edge-btn"
                        onClick={() => selectNode(id)}
                      >
                        <strong>{node?.name ?? id}</strong>
                        <span>{mod?.label ?? ''}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>
        </section>

        <section className="card mindmap-legend" aria-label="Chú giải ký hiệu hướng đối tượng">
          <ul className="mindmap-legend-list">
            <li><strong>◆ Hợp thành:</strong> Vòng đời phụ thuộc chặt vào lớp cha</li>
            <li><strong>◇ Tập hợp:</strong> Cấu thành từ các đơn vị độc lập</li>
            <li><strong>▷ Kế thừa:</strong> Chuyên biệt hóa từ lớp trừu tượng hoặc lớp cha</li>
            <li><strong>→ Liên kết:</strong> Quan hệ tác động trực tiếp</li>
            <li><strong>⇢ Phụ thuộc:</strong> Kích hoạt hoặc điều kiện tham chiếu</li>
            <li><strong>Công khai / Nội bộ:</strong> Chỉ lớp <code>Công khai</code> mới được giao tiếp qua biên miền</li>
            <li><strong>Di chuyển:</strong> Kéo một ngón hoặc chuột để dịch chuyển sơ đồ</li>
            <li><strong>Thu phóng:</strong> Chụm hoặc giãn hai ngón tay để phóng to và thu nhỏ</li>
          </ul>
        </section>
      </main>
    </>
  );
}
