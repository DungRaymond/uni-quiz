import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LY_DUOC_HARD_CHAPTERS,
  HOA_VO_CO_CHAPTERS,
  MODUL_Y_DUOC_CHAPTERS,
  SUBJECTS,
} from '../lib/subjects.mjs';
import { validateMindmapClosure as runEngineClosure, getNodeClosure as runEngineNodeClosure } from '../lib/mindmap-engine.mjs';
import { LY_DUOC_MINDMAP_SPEC } from '../lib/ly-duoc-mindmap.mjs';
import { HOA_VO_CO_MINDMAP_SPEC } from '../lib/hoa-vo-co-mindmap.mjs';
import { MODUL_Y_DUOC_MINDMAP_SPEC } from '../lib/modul-y-duoc-mindmap.mjs';
import { MINDMAP_SUBJECT_IDS, getMindmapForSubject, getMindmapHref } from '../lib/mindmaps.mjs';
import {
  CANVAS,
  MINDMAP_EDGES,
  MINDMAP_MODULES,
  MINDMAP_NODES,
  computePinchViewBox,
  getNodeClosure,
  validateMindmapClosure,
} from '../lib/pldc-mindmap.mjs';
import { PLDC_CHAPTERS } from '../lib/subjects.mjs';

test('PLDC OOP mind map satisfies strict structural, geometric, and encapsulation closure', () => {
  const report = validateMindmapClosure();
  assert.equal(report.ok, true, `Closure errors: ${report.errors.join('; ')}`);
  assert.deepEqual(report.errors, []);
  assert.equal(report.stats.moduleCount, 6);
  assert.equal(report.stats.nodeCount, 27);
  assert.equal(report.stats.edgeCount, 35);
  assert.equal(report.stats.boundaryLeaks, 0);
  assert.equal(report.stats.coreLoopModules, 6);

  const chapterIds = new Set(PLDC_CHAPTERS.map((c) => c.id));
  for (const mod of MINDMAP_MODULES) {
    assert.ok(chapterIds.has(mod.quizChapterId), `Invalid quizChapterId on ${mod.id}`);
  }
  assert.equal(new Set(MINDMAP_MODULES.map((m) => m.quizChapterId)).size, PLDC_CHAPTERS.length);
});

test('getNodeClosure returns incoming, outgoing, and internal peers for inspected classes', () => {
  const nhaNuoc = getNodeClosure('NhaNuoc');
  assert.ok(nhaNuoc);
  assert.equal(nhaNuoc.module?.id, 'module-nha-nuoc');
  assert.ok(nhaNuoc.outgoing.some((edge) => edge.to === 'PhapLuat'));
  assert.ok(nhaNuoc.incoming.some((edge) => edge.from === 'TrachNhiemPhapLy'));
  assert.equal(nhaNuoc.internalPeers.length, 3);

  const viPham = getNodeClosure('ViPhamPhapLuat');
  assert.ok(viPham);
  assert.ok(viPham.outgoing.some((edge) => edge.to === 'TrachNhiemPhapLy'));

  const nganhLuat = getNodeClosure('HeThongNganhLuat');
  assert.ok(nganhLuat);
  assert.equal(nganhLuat.module?.id, 'module-nganh-luat');
  assert.ok(nganhLuat.incoming.some((edge) => edge.from === 'QuanHePhapLuat'));
  assert.ok(nganhLuat.outgoing.some((edge) => edge.to === 'ViPhamPhapLuat'));
  assert.ok(nganhLuat.outgoing.some((edge) => edge.to === 'TrachNhiemPhapLy'));
  assert.equal(nganhLuat.internalPeers.length, 5);

  assert.equal(getNodeClosure('NonExistent'), null);
});

test('PLDC OOP mind map prose contains zero abbreviations', () => {
  const abbrRe =
    /(?<![\p{L}\p{N}])(?:ĐCS(?:VN)?|BLLĐ|VPPL|TNPL|HNGĐ|XLVPHC|BLTT(?:HS|DS)|VKSNDTC|TANDTC|UBTVQH|UBND|HĐND|TAND|VKSND|CQNN|QPPL|VBQPPL|VBPL|HTPL|QHXH|QHPL|NLHV(?:DS)?|NLPL|ADPL|TCXH|SKPL|CXNT|PLĐC|BLDS|BLHS|XHCN|CHXHCN|CHXNCN|NNCHXHCN|CNXH|TNHH|TNCS|KT\s*-\s*XH|TP\.?\s*HCM|VN)(?![\p{L}\p{N}])/u;

  for (const mod of MINDMAP_MODULES) {
    assert.equal(abbrRe.test(mod.label), false, `Abbreviation in module label: ${mod.label}`);
    assert.equal(abbrRe.test(mod.description), false, `Abbreviation in module description: ${mod.description}`);
  }

  for (const node of MINDMAP_NODES) {
    for (const attr of node.attributes) {
      assert.equal(attr.type.includes(', ') || attr.type.includes('|'), false, `Inline list in type ${node.id}.${attr.name}: ${attr.type}`);
    }
    const texts = [
      node.name,
      node.summary,
      ...node.attributes.flatMap((a) => [a.name, a.type, a.note, ...(a.items ?? [])]),
      ...node.methods.flatMap((m) => [m.signature, m.effect, ...(m.items ?? [])]),
      ...node.invariants.flatMap((inv) => (typeof inv === 'string' ? [inv] : [inv.text, ...inv.items])),
    ];
    for (const text of texts) {
      assert.equal(abbrRe.test(text), false, `Abbreviation in ${node.id}: ${text}`);
      assert.equal(/\b[A-Z]{2,}_[A-Z0-9_]+\b/.test(text), false, `Unlocalized SNAKE_CASE in ${node.id}: ${text}`);
    }
  }

  for (const edge of MINDMAP_EDGES) {
    assert.equal(abbrRe.test(edge.label), false, `Abbreviation in edge ${edge.id}: ${edge.label}`);
    assert.equal(abbrRe.test(edge.explanation), false, `Abbreviation in edge ${edge.id}: ${edge.explanation}`);
  }
});

test('computePinchViewBox zooms around focal midpoint and clamps bounds', () => {
  const origViewBox = { x: 0, y: 0, w: CANVAS.width, h: CANVAS.height };
  const rect = { left: 0, top: 0, width: 990, height: 660 };
  const mid = { x: 495, y: 330 };

  const zoomedIn = computePinchViewBox({
    origViewBox,
    rect,
    startMid: mid,
    curMid: mid,
    startDist: 100,
    curDist: 200,
  });
  assert.equal(Math.round(zoomedIn.w), CANVAS.width / 2);
  assert.equal(Math.round(zoomedIn.x + zoomedIn.w / 2), CANVAS.width / 2);
  assert.equal(Math.round(zoomedIn.y + zoomedIn.h / 2), CANVAS.height / 2);

  const zoomedOut = computePinchViewBox({
    origViewBox: zoomedIn,
    rect,
    startMid: mid,
    curMid: mid,
    startDist: 200,
    curDist: 100,
  });
  assert.equal(Math.round(zoomedOut.w), CANVAS.width);

  const maxZoomIn = computePinchViewBox({
    origViewBox,
    rect,
    startMid: mid,
    curMid: mid,
    startDist: 100,
    curDist: 10000,
  });
  assert.equal(maxZoomIn.w, 540);
});

const EXTRA_SPECS = [
  {
    name: 'Lý – Dược',
    spec: LY_DUOC_MINDMAP_SPEC,
    chapters: LY_DUOC_HARD_CHAPTERS,
    expectedModules: 7,
    expectedNodes: 21,
  },
  {
    name: 'Lý – Dược (Nâng cao)',
    spec: getMindmapForSubject('ly-duoc-hard'),
    chapters: LY_DUOC_HARD_CHAPTERS,
    expectedModules: 7,
    expectedNodes: 21,
  },
  {
    name: 'Hóa vô cơ',
    spec: HOA_VO_CO_MINDMAP_SPEC,
    chapters: HOA_VO_CO_CHAPTERS,
    expectedModules: 7,
    expectedNodes: 21,
  },
  {
    name: 'Môđun Y Dược',
    spec: MODUL_Y_DUOC_MINDMAP_SPEC,
    chapters: MODUL_Y_DUOC_CHAPTERS,
    expectedModules: 6,
    expectedNodes: 18,
  },
];

function anchorPoint(node, side) {
  if (side === 'top') return [node.x + node.w / 2, node.y];
  if (side === 'bottom') return [node.x + node.w / 2, node.y + node.h];
  if (side === 'left') return [node.x, node.y + node.h / 2];
  return [node.x + node.w, node.y + node.h / 2];
}

function sampleEdgeGeometry(edge, nodeMap, canvas) {
  const fromNode = nodeMap.get(edge.from);
  const toNode = nodeMap.get(edge.to);
  const [x1, y1] = anchorPoint(fromNode, edge.fromSide);
  const [x2, y2] = anchorPoint(toNode, edge.toSide);
  const pts = [];
  let labelX;
  let labelY;
  if (edge.waypoints?.length) {
    const poly = [[x1, y1], ...edge.waypoints, [x2, y2]];
    let curX = poly[0][0];
    let curY = poly[0][1];
    for (let i = 1; i < poly.length - 1; i++) {
      const [ax, ay] = poly[i - 1];
      const [bx, by] = poly[i];
      const [cx, cy] = poly[i + 1];
      const len1 = Math.hypot(bx - ax, by - ay);
      const len2 = Math.hypot(cx - bx, cy - by);
      const r = Math.min(14, len1 / 2, len2 / 2);
      if (r <= 0.5 || len1 === 0 || len2 === 0) {
        for (let k = 0; k <= 12; k++) {
          const u = k / 12;
          pts.push([curX * (1 - u) + bx * u, curY * (1 - u) + by * u]);
        }
        curX = bx;
        curY = by;
      } else {
        const p1x = bx - ((bx - ax) / len1) * r;
        const p1y = by - ((by - ay) / len1) * r;
        const p2x = bx + ((cx - bx) / len2) * r;
        const p2y = by + ((cy - by) / len2) * r;
        for (let k = 0; k <= 12; k++) {
          const u = k / 12;
          pts.push([curX * (1 - u) + p1x * u, curY * (1 - u) + p1y * u]);
        }
        for (let k = 0; k <= 10; k++) {
          const u = k / 10;
          const v = 1 - u;
          pts.push([
            v * v * p1x + 2 * v * u * bx + u * u * p2x,
            v * v * p1y + 2 * v * u * by + u * u * p2y,
          ]);
        }
        curX = p2x;
        curY = p2y;
      }
    }
    const last = poly[poly.length - 1];
    for (let k = 0; k <= 12; k++) {
      const u = k / 12;
      pts.push([curX * (1 - u) + last[0] * u, curY * (1 - u) + last[1] * u]);
    }
    if (edge.labelPos) {
      [labelX, labelY] = edge.labelPos;
    } else {
      const startSeg = poly.length >= 4 ? 1 : 0;
      const endSeg = poly.length >= 4 ? poly.length - 2 : poly.length - 1;
      let bestLen = -1;
      for (let i = startSeg; i < endSeg; i++) {
        const segLen = Math.hypot(poly[i + 1][0] - poly[i][0], poly[i + 1][1] - poly[i][1]);
        if (segLen > bestLen) {
          bestLen = segLen;
          labelX = (poly[i][0] + poly[i + 1][0]) / 2;
          labelY = (poly[i][1] + poly[i + 1][1]) / 2;
        }
      }
    }
  } else {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy) || 1;
    const pull = Math.min(130, Math.max(46, dist * 0.36));
    const dir = (side) => (side === 'top' ? [0, -1] : side === 'right' ? [1, 0] : side === 'bottom' ? [0, 1] : [-1, 0]);
    const [d1x, d1y] = dir(edge.fromSide);
    const [d2x, d2y] = dir(edge.toSide);
    const off = edge.curveOffset ?? 0;
    const nx = -dy / dist;
    const ny = dx / dist;
    const c1x = x1 + d1x * pull + nx * off;
    const c1y = y1 + d1y * pull + ny * off;
    const c2x = x2 + d2x * pull + nx * off;
    const c2y = y2 + d2y * pull + ny * off;
    for (let k = 0; k <= 40; k++) {
      const u = k / 40;
      const v = 1 - u;
      pts.push([
        v * v * v * x1 + 3 * v * v * u * c1x + 3 * v * u * u * c2x + u * u * u * x2,
        v * v * v * y1 + 3 * v * v * u * c1y + 3 * v * u * u * c2y + u * u * u * y2,
      ]);
    }
    labelX = edge.labelPos ? edge.labelPos[0] : 0.125 * x1 + 0.375 * c1x + 0.375 * c2x + 0.125 * x2;
    labelY = edge.labelPos ? edge.labelPos[1] : 0.125 * y1 + 0.375 * c1y + 0.375 * c2y + 0.125 * y2;
  }
  const labelW = Math.min(208, edge.label.length * 7.4 + 28);
  const halfW = labelW / 2;
  const clampedLabelX = Math.max(halfW + 8, Math.min(canvas.width - halfW - 8, labelX));
  const clampedLabelY = Math.max(18, Math.min(canvas.height - 18, labelY));
  return { pts, labelX: clampedLabelX, labelY: clampedLabelY, halfW };
}

for (const entry of EXTRA_SPECS) {
  test(`${entry.name} mindmap passes strict OOP closure and zero boundary leaks`, () => {
    assert.ok(entry.spec);
    const report = runEngineClosure(entry.spec);
    assert.equal(report.ok, true, `Closure errors: ${report.errors.join(' | ')}`);
    assert.equal(report.stats.moduleCount, entry.expectedModules);
    assert.equal(report.stats.nodeCount, entry.expectedNodes);
    assert.equal(report.stats.publicCount, entry.expectedModules);
    assert.equal(report.stats.boundaryLeaks, 0);
    assert.equal(report.stats.coreLoopModules, entry.expectedModules);

    const chapterIds = new Set(entry.chapters.map((ch) => ch.id));
    for (const mod of entry.spec.modules) {
      assert.equal(chapterIds.has(mod.quizChapterId), true, `Unknown quizChapterId ${mod.quizChapterId}`);
    }
  });

  test(`${entry.name} mindmap satisfies geometry, label, and PLDC-grade richness checks`, () => {
    const abbrRe = /\b(QPPL|QHPL|VPPL|TNPL|VBQPPL|TNHH|CTCP|HĐXX|VKS|UBND|CQĐT|XHCN)\b/;
    const nodeMap = new Map(entry.spec.nodes.map((n) => [n.id, n]));

    for (const mod of entry.spec.modules) {
      const pillW = Math.min(mod.w - 28, Math.max(200, Math.ceil(mod.label.length * 7.8 + 26)));
      assert.equal(pillW <= mod.w - 28, true, `Pill too wide for ${mod.id}`);
      assert.equal(pillW >= Math.ceil(mod.label.length * 7.5 + 16), true, `Pill clips label for ${mod.id}`);
    }

    let totalItems = 0;
    const stereotypes = new Set();
    for (const node of entry.spec.nodes) {
      stereotypes.add(node.stereotype);
      assert.equal(node.attributes.length >= 3, true, `${node.id} should have >= 3 attributes`);
      assert.equal(node.methods.length >= 2, true, `${node.id} should have >= 2 methods`);
      assert.equal(node.invariants.length >= 2, true, `${node.id} should have >= 2 invariants`);

      const maxCharsTitle = Math.max(16, Math.floor((node.w - 32) / 9));
      const headerH = node.name.length > maxCharsTitle ? 66 : 52;
      const maxAttrs = Math.min(3, node.attributes.length);
      const methodTop = headerH + 14 + maxAttrs * 18 + 14;
      const methodCount = Math.min(2, node.methods.length);
      const usedH = methodTop + 4 + (methodCount - 1) * 18 + 16;
      const slack = node.h - usedH;
      assert.equal(slack >= 6 && slack <= 76, true, `${node.id} card slack ${slack} out of [6, 76]`);

      const seenAttrNames = new Set();
      for (const attr of node.attributes) {
        assert.equal(seenAttrNames.has(attr.name), false, `Duplicate attr name ${node.id}.${attr.name}`);
        seenAttrNames.add(attr.name);
        const seenItems = new Set();
        for (const item of attr.items ?? []) {
          assert.equal(seenItems.has(item), false, `Duplicate item in ${node.id}.${attr.name}: ${item}`);
          seenItems.add(item);
        }
        totalItems += attr.items?.length ?? 0;
        assert.equal(
          !attr.type.includes(', ') && !attr.type.includes('|'),
          true,
          `Inline-list type in ${node.id}.${attr.name}: ${attr.type}`,
        );
      }
      for (const method of node.methods) {
        totalItems += method.items?.length ?? 0;
      }
      const texts = [
        node.name,
        node.summary,
        ...node.attributes.flatMap((a) => [a.name, a.type, a.note, ...(a.items ?? [])]),
        ...node.methods.flatMap((m) => [m.signature, m.effect, ...(m.items ?? [])]),
        ...node.invariants.flatMap((inv) => (typeof inv === 'string' ? [inv] : [inv.text, ...inv.items])),
      ];
      for (const text of texts) {
        assert.equal(abbrRe.test(text), false, `Abbreviation in ${node.id}: ${text}`);
        assert.equal(/\b[A-Z]{2,}_[A-Z0-9_]+\b/.test(text), false, `Unlocalized SNAKE_CASE in ${node.id}: ${text}`);
      }
      const closure = runEngineNodeClosure(entry.spec, node.id);
      assert.ok(closure);
      assert.ok(closure.module);
    }

    assert.equal(totalItems >= 60, true, `${entry.name} should have >= 60 bullet items (got ${totalItems})`);
    assert.equal(entry.spec.edges.length >= 22, true, `${entry.name} should have >= 22 edges`);
    assert.equal(stereotypes.size >= 3, true, `${entry.name} should use >= 3 UML stereotypes`);

    const edgeGeoms = new Map();
    const portEdges = new Map();
    for (const edge of entry.spec.edges) {
      assert.equal(abbrRe.test(edge.label), false, `Abbreviation in edge ${edge.id}: ${edge.label}`);
      assert.equal(abbrRe.test(edge.explanation), false, `Abbreviation in edge ${edge.id}: ${edge.explanation}`);
      assert.equal(edge.label.length * 6.5 + 16 <= 208, true, `Edge label too wide for 208px pill in ${edge.id}: ${edge.label}`);
      const geom = sampleEdgeGeometry(edge, nodeMap, entry.spec.canvas);
      edgeGeoms.set(edge.id, geom);
      const { pts, labelX, labelY, halfW } = geom;
      assert.equal(
        labelX - halfW >= 0 && labelX + halfW <= entry.spec.canvas.width && labelY - 12 >= 0 && labelY + 12 <= entry.spec.canvas.height,
        true,
        `Edge label ${edge.id} clipped off canvas`,
      );
      for (const [px, py] of pts) {
        for (const n of entry.spec.nodes) {
          if (n.id === edge.from || n.id === edge.to) continue;
          const inside = px > n.x + 1 && px < n.x + n.w - 1 && py > n.y + 1 && py < n.y + n.h - 1;
          assert.equal(inside, false, `Edge ${edge.id} crosses unrelated node ${n.id}`);
        }
      }
      const lRect = { x: labelX - halfW, y: labelY - 12, w: halfW * 2, h: 22 };
      for (const n of entry.spec.nodes) {
        const overlaps = lRect.x < n.x + n.w && lRect.x + lRect.w > n.x && lRect.y < n.y + n.h && lRect.y + lRect.h > n.y;
        assert.equal(overlaps, false, `Edge label ${edge.id} overlaps node ${n.id}`);
      }
      const k1 = `${edge.from}:${edge.fromSide}`;
      const k2 = `${edge.to}:${edge.toSide}`;
      portEdges.set(k1, [...(portEdges.get(k1) ?? []), edge]);
      portEdges.set(k2, [...(portEdges.get(k2) ?? []), edge]);
    }

    for (const [port, list] of portEdges.entries()) {
      if (list.length > 1) {
        const hasCross = list.some((e) => nodeMap.get(e.from).moduleId !== nodeMap.get(e.to).moduleId);
        assert.equal(hasCross, false, `Cross-module shared anchor port ${port}: ${list.map((e) => e.id).join(', ')}`);
      }
    }

    const labelViews = [
      ['core-loop', (e) => Boolean(e.isCoreLoop)],
      ['boundary', (e) => nodeMap.get(e.from).moduleId !== nodeMap.get(e.to).moduleId],
      ...entry.spec.nodes.map((n) => [`select:${n.id}`, (e) => e.from === n.id || e.to === n.id]),
    ];
    for (const [viewName, pred] of labelViews) {
      const visible = entry.spec.edges.filter(pred);
      for (let i = 0; i < visible.length; i++) {
        for (let j = i + 1; j < visible.length; j++) {
          const a = edgeGeoms.get(visible[i].id);
          const b = edgeGeoms.get(visible[j].id);
          const rA = { x: a.labelX - a.halfW, y: a.labelY - 12, w: a.halfW * 2, h: 22 };
          const rB = { x: b.labelX - b.halfW, y: b.labelY - 12, w: b.halfW * 2, h: 22 };
          const collides = rA.x < rB.x + rB.w && rA.x + rA.w > rB.x && rA.y < rB.y + rB.h && rA.y + rA.h > rB.y;
          assert.equal(collides, false, `Simultaneous label overlap in ${viewName}: ${visible[i].id} <-> ${visible[j].id}`);
        }
      }
    }
  });
}

test('mindmap registry covers every active subject with valid hrefs', () => {
  for (const subject of SUBJECTS) {
    assert.equal(MINDMAP_SUBJECT_IDS.includes(subject.id), true, `Missing mindmap for ${subject.id}`);
    const spec = getMindmapForSubject(subject.id);
    assert.ok(spec, `Expected spec for ${subject.id}`);
    const href = getMindmapHref(subject.id);
    assert.ok(href);
    if (subject.id === 'pldc') {
      assert.equal(href, '/pldc/mindmap');
    } else {
      assert.equal(href, `/mindmap/${subject.id}`);
    }
  }
  assert.equal(getMindmapForSubject('unknown-subject'), null);
  assert.equal(getMindmapHref('unknown-subject'), null);
});
