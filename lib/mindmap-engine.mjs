function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

/**
 * Validate strict OOP encapsulation, geometric containment, non-overlap,
 * global closed causal loop, and graph connectivity for a mindmap spec.
 */
export function validateMindmapClosure({ canvas, modules, nodes, edges, loopStartId }) {
  const errors = [];
  const moduleById = new Map();

  for (const mod of modules) {
    if (moduleById.has(mod.id)) errors.push(`Trùng mã miền: ${mod.id}`);
    moduleById.set(mod.id, mod);
    if (mod.x < 0 || mod.y < 0 || mod.x + mod.w > canvas.width || mod.y + mod.h > canvas.height) {
      errors.push(`Miền ${mod.id} vượt ngoài khung canvas.`);
    }
  }

  for (let i = 0; i < modules.length; i++) {
    for (let j = i + 1; j < modules.length; j++) {
      if (rectsOverlap(modules[i], modules[j])) {
        errors.push(`Hai miền chồng lấn hình học: ${modules[i].id} và ${modules[j].id}`);
      }
    }
  }

  const nodeById = new Map();
  for (const node of nodes) {
    if (nodeById.has(node.id)) errors.push(`Trùng mã lớp: ${node.id}`);
    nodeById.set(node.id, node);
    const mod = moduleById.get(node.moduleId);
    if (!mod) {
      errors.push(`Lớp ${node.id} tham chiếu miền không tồn tại: ${node.moduleId}`);
    } else if (
      node.x < mod.x ||
      node.y < mod.y ||
      node.x + node.w > mod.x + mod.w ||
      node.y + node.h > mod.y + mod.h
    ) {
      errors.push(`Lớp ${node.id} vượt ngoài biên bao đóng của ${mod.id}.`);
    }
  }

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (rectsOverlap(nodes[i], nodes[j])) {
        errors.push(`Hai lớp chồng lấn: ${nodes[i].id} và ${nodes[j].id}`);
      }
    }
  }

  let boundaryLeaks = 0;
  for (const node of nodes) {
    for (const attr of node.attributes) {
      if (!attr.refNodeId) continue;
      const target = nodeById.get(attr.refNodeId);
      if (!target) {
        errors.push(`Thuộc tính ${node.id}.${attr.name} tham chiếu lớp không tồn tại: ${attr.refNodeId}`);
      } else if (target.moduleId !== node.moduleId && target.visibility !== 'public') {
        boundaryLeaks++;
        errors.push(`Rò rỉ biên đóng gói ở thuộc tính ${node.id}.${attr.name} -> ${target.id} (internal).`);
      }
    }
    for (const method of node.methods) {
      for (const refId of method.refNodeIds ?? []) {
        const target = nodeById.get(refId);
        if (!target) {
          errors.push(`Phương thức ${node.id}.${method.signature} tham chiếu lớp không tồn tại: ${refId}`);
        } else if (target.moduleId !== node.moduleId && target.visibility !== 'public') {
          boundaryLeaks++;
          errors.push(`Rò rỉ biên đóng gói ở phương thức ${node.id}.${method.signature} -> ${target.id} (internal).`);
        }
      }
    }
  }

  const edgeIds = new Set();
  let crossModuleEdges = 0;
  for (const edge of edges) {
    if (edgeIds.has(edge.id)) errors.push(`Trùng mã liên kết: ${edge.id}`);
    edgeIds.add(edge.id);
    const fromNode = nodeById.get(edge.from);
    const toNode = nodeById.get(edge.to);
    if (!fromNode || !toNode) {
      errors.push(`Liên kết ${edge.id} có đầu mút không tồn tại.`);
      continue;
    }
    if (fromNode.moduleId !== toNode.moduleId) {
      crossModuleEdges++;
      if (fromNode.visibility !== 'public' || toNode.visibility !== 'public') {
        boundaryLeaks++;
        errors.push(`Rò rỉ biên đóng gói ở liên kết ${edge.id}: ${fromNode.id} (${fromNode.visibility}) -> ${toNode.id} (${toNode.visibility}).`);
      }
    }
  }

  const startId = loopStartId ?? nodes[0]?.id;
  const loopEdges = edges.filter((edge) => edge.isCoreLoop);
  const loopModules = new Set();
  const nextByFrom = new Map();
  for (const edge of loopEdges) {
    nextByFrom.set(edge.from, edge.to);
    const fromNode = nodeById.get(edge.from);
    if (fromNode) loopModules.add(fromNode.moduleId);
  }
  let cursor = startId;
  const visitedLoop = new Set();
  while (cursor && !visitedLoop.has(cursor)) {
    visitedLoop.add(cursor);
    cursor = nextByFrom.get(cursor);
  }
  if (!startId || cursor !== startId || visitedLoop.size !== loopEdges.length || loopModules.size !== modules.length) {
    errors.push(`Vòng lặp cốt lõi toàn cục chưa khép kín đầy đủ cả ${modules.length} miền.`);
  }

  const adjacency = new Map(nodes.map((n) => [n.id, new Set()]));
  for (const edge of edges) {
    adjacency.get(edge.from)?.add(edge.to);
    adjacency.get(edge.to)?.add(edge.from);
  }
  const reachable = new Set();
  const queue = startId ? [startId] : [];
  while (queue.length > 0) {
    const current = queue.shift();
    if (!current || reachable.has(current)) continue;
    reachable.add(current);
    for (const neighbor of adjacency.get(current) ?? []) {
      if (!reachable.has(neighbor)) queue.push(neighbor);
    }
  }
  for (const node of nodes) {
    if (!reachable.has(node.id)) errors.push(`Lớp ${node.id} bị cô lập khỏi đồ thị khép kín.`);
  }

  return {
    ok: errors.length === 0,
    errors,
    stats: {
      moduleCount: modules.length,
      nodeCount: nodes.length,
      publicCount: nodes.filter((n) => n.visibility === 'public').length,
      internalCount: nodes.filter((n) => n.visibility === 'internal').length,
      edgeCount: edges.length,
      crossModuleEdges,
      boundaryLeaks,
      coreLoopModules: loopModules.size,
    },
  };
}

/**
 * Return the local encapsulation closure (module, incoming/outgoing edges, neighbors, internal peers) for a node.
 */
export function getNodeClosure({ modules, nodes, edges }, nodeId) {
  const node = nodes.find((item) => item.id === nodeId);
  if (!node) return null;
  const mod = modules.find((item) => item.id === node.moduleId) ?? null;
  const incoming = edges.filter((edge) => edge.to === node.id);
  const outgoing = edges.filter((edge) => edge.from === node.id);
  const neighborIds = [...new Set([
    ...incoming.map((edge) => edge.from),
    ...outgoing.map((edge) => edge.to),
  ])];
  const internalPeers = nodes.filter((item) => item.moduleId === node.moduleId && item.id !== node.id);
  return { node, module: mod, incoming, outgoing, neighborIds, internalPeers };
}

/**
 * Clamp an SVG viewBox within allowed zoom/pan bounds for a given canvas.
 */
export function clampMindmapViewBox(canvas, next) {
  const minW = 540;
  const maxW = canvas.width * 1.15;
  const w = Math.max(minW, Math.min(maxW, next.w));
  const h = (w / canvas.width) * canvas.height;
  const x = Math.max(-180, Math.min(canvas.width - w + 180, next.x));
  const y = Math.max(-140, Math.min(canvas.height - h + 140, next.y));
  return { x, y, w, h };
}

/**
 * Compute an anchored pinch-zoom viewBox for touch gestures.
 */
export function computePinchViewBox(canvas, { origViewBox, rect, startMid, curMid, startDist, curDist }) {
  const safeWidth = Math.max(1, rect.width);
  const safeHeight = Math.max(1, rect.height);
  const origScale = Math.min(safeWidth / origViewBox.w, safeHeight / origViewBox.h);
  const origOffsetX = rect.left + (safeWidth - origViewBox.w * origScale) / 2;
  const origOffsetY = rect.top + (safeHeight - origViewBox.h * origScale) / 2;

  const focalX = origViewBox.x + (startMid.x - origOffsetX) / origScale;
  const focalY = origViewBox.y + (startMid.y - origOffsetY) / origScale;

  const ratio = Math.max(10, startDist) / Math.max(10, curDist);
  const clampedW = Math.max(540, Math.min(canvas.width * 1.15, origViewBox.w * ratio));
  const clampedH = (clampedW / canvas.width) * canvas.height;

  const nextScale = Math.min(safeWidth / clampedW, safeHeight / clampedH);
  const nextOffsetX = rect.left + (safeWidth - clampedW * nextScale) / 2;
  const nextOffsetY = rect.top + (safeHeight - clampedH * nextScale) / 2;

  const nextX = focalX - (curMid.x - nextOffsetX) / nextScale;
  const nextY = focalY - (curMid.y - nextOffsetY) / nextScale;

  return clampMindmapViewBox(canvas, { x: nextX, y: nextY, w: clampedW, h: clampedH });
}
