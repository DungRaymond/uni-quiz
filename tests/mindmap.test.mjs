import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MINDMAP_EDGES,
  MINDMAP_MODULES,
  MINDMAP_NODES,
  getNodeClosure,
  validateMindmapClosure,
} from '../lib/pldc-mindmap.mjs';
import { PLDC_CHAPTERS } from '../lib/subjects.mjs';

test('PLDC OOP mind map satisfies strict structural, geometric, and encapsulation closure', () => {
  const report = validateMindmapClosure();
  assert.equal(report.ok, true, `Closure errors: ${report.errors.join('; ')}`);
  assert.deepEqual(report.errors, []);
  assert.equal(report.stats.moduleCount, 5);
  assert.equal(report.stats.nodeCount, 21);
  assert.equal(report.stats.boundaryLeaks, 0);
  assert.equal(report.stats.coreLoopModules, 5);

  const chapterIds = new Set(PLDC_CHAPTERS.map((c) => c.id));
  for (const mod of MINDMAP_MODULES) {
    assert.ok(chapterIds.has(mod.quizChapterId), `Invalid quizChapterId on ${mod.id}`);
  }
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
    const texts = [
      node.name,
      node.summary,
      ...node.attributes.flatMap((a) => [a.name, a.type, a.note]),
      ...node.methods.flatMap((m) => [m.signature, m.effect]),
      ...node.invariants,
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
