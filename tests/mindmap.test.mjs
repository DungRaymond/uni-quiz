import test from 'node:test';
import assert from 'node:assert/strict';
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
