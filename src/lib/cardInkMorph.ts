/* Card-level 60fps Marching Squares Organic Ink-Drop Morph */

const CELL = 8;
const MARGIN = 2;

interface CardField {
  key: string;
  cols: number;
  rows: number;
  maxT: number;
  T: Float32Array;
}

const fieldCache = new Map<string, CardField>();

function hash2D(ix: number, iy: number, seed: number): number {
  let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  h = (h ^ (h >>> 13)) | 0;
  h = Math.imul(h, 1274126177);
  h = (h ^ (h >>> 16)) >>> 0;
  return h / 4294967295;
}

function valueNoise(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2D(ix, iy, seed);
  const b = hash2D(ix + 1, iy, seed);
  const c = hash2D(ix, iy + 1, seed);
  const d = hash2D(ix + 1, iy + 1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x: number, y: number, octaves: number, seed: number): number {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    val += amp * valueNoise(x * freq, y * freq, seed + i * 19);
    norm += amp;
    amp *= 0.5;
    freq *= 2.03;
  }
  return val / norm - 0.5;
}

export function getCardField(W: number, H: number, cx: number, cy: number): CardField {
  const key = `${Math.round(W)}x${Math.round(H)}@${Math.round(cx)},${Math.round(cy)}`;
  const hit = fieldCache.get(key);
  if (hit) return hit;

  const cols = Math.ceil(W / CELL) + 1 + MARGIN * 2;
  const rows = Math.ceil(H / CELL) + 1 + MARGIN * 2;
  const T = new Float32Array(cols * rows);

  const A = Math.max(W, H, 1);
  const L = 0.26 * A;
  const seedA = 13;
  const seedB = 73;
  let maxT = 0;

  for (let r = 0; r < rows; r++) {
    const y = (r - MARGIN) * CELL;
    const outerR = r === 0 || r === rows - 1;
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      if (outerR || c === 0 || c === cols - 1) {
        T[idx] = 1e7;
        continue;
      }
      const x = (c - MARGIN) * CELL;
      const dx = x - cx;
      const dy = y - cy;
      const d = Math.hypot(dx, dy);
      const theta = Math.atan2(dy, dx);

      const px = (x / L) * 1.6;
      const py = (y / L) * 1.6;
      const qx = fbm(px, py, 4, seedA);
      const qy = fbm(px + 4.1, py + 1.9, 4, seedB);
      const m = fbm(px + 3.8 * qx, py + 3.8 * qy, 4, seedA);
      const st = fbm(theta * 9, d / (0.32 * A), 3, seedB);
      const lobe = fbm(x / (0.5 * A), y / (0.5 * A), 2, seedA);

      const tNorm = Math.min(1, d / (0.28 * A));
      const amp = 0.12 + 0.88 * (tNorm * tNorm * (3 - 2 * tNorm));
      const tVal = d + amp * A * (0.44 * m + 0.16 * st + 0.14 * lobe);
      T[idx] = tVal;
      if (tVal > maxT) maxT = tVal;
    }
  }

  const field = { key, cols, rows, maxT, T };
  if (fieldCache.size > 8) fieldCache.clear();
  fieldCache.set(key, field);
  return field;
}

// Reusable typed arrays
let segCount = 0;
let segX1 = new Float32Array(0);
let segY1 = new Float32Array(0);
let segX2 = new Float32Array(0);
let segY2 = new Float32Array(0);
let segE1 = new Int32Array(0);
let segE2 = new Int32Array(0);
let visited = new Uint8Array(0);
let ownerA = new Int32Array(0);
let ownerB = new Int32Array(0);

function ensureCap(segCap: number, edgeCap: number) {
  if (segX1.length < segCap) {
    const cap = Math.max(segCap, 2048);
    segX1 = new Float32Array(cap);
    segY1 = new Float32Array(cap);
    segX2 = new Float32Array(cap);
    segY2 = new Float32Array(cap);
    segE1 = new Int32Array(cap);
    segE2 = new Int32Array(cap);
    visited = new Uint8Array(cap);
  }
  if (ownerA.length < edgeCap) {
    ownerA = new Int32Array(edgeCap);
    ownerB = new Int32Array(edgeCap);
  }
}

const rHalf = (v: number) => Math.round(v * 2) * 0.5;

export function buildCardIsoPath(field: CardField, R: number): string {
  const { cols, rows, T } = field;
  segCount = 0;
  const totalEdges = cols * rows * 2;
  ensureCap((cols + rows) * 6, totalEdges);
  ownerA.fill(-1, 0, totalEdges);
  ownerB.fill(-1, 0, totalEdges);

  for (let r = 0; r < rows - 1; r++) {
    const y0 = (r - MARGIN) * CELL;
    const y1 = y0 + CELL;
    const rowOff = r * cols;
    for (let c = 0; c < cols - 1; c++) {
      const i00 = rowOff + c;
      const v00 = T[i00];
      const v10 = T[i00 + 1];
      const v11 = T[i00 + cols + 1];
      const v01 = T[i00 + cols];
      const code = (v00 < R ? 8 : 0) | (v10 < R ? 4 : 0) | (v11 < R ? 2 : 0) | (v01 < R ? 1 : 0);
      if (code === 0 || code === 15) continue;

      const x0 = (c - MARGIN) * CELL;
      const x1 = x0 + CELL;
      const interp = (va: number, vb: number) => {
        const d = vb - va;
        return Math.abs(d) < 1e-6 ? 0.5 : Math.min(1, Math.max(0, (R - va) / d));
      };

      const eTop = (r * cols + c) * 2;
      const eRight = (r * cols + (c + 1)) * 2 + 1;
      const eBottom = ((r + 1) * cols + c) * 2;
      const eLeft = (r * cols + c) * 2 + 1;

      const tx = x0 + interp(v00, v10) * CELL;
      const ty = y0;
      const rx = x1;
      const ry = y0 + interp(v10, v11) * CELL;
      const bx = x0 + interp(v01, v11) * CELL;
      const by = y1;
      const lx = x0;
      const ly = y0 + interp(v00, v01) * CELL;

      const push = (ax: number, ay: number, cxp: number, cyp: number, ea: number, eb: number) => {
        ensureCap(segCount + 2, totalEdges);
        const idx = segCount++;
        segX1[idx] = ax;
        segY1[idx] = ay;
        segX2[idx] = cxp;
        segY2[idx] = cyp;
        segE1[idx] = ea;
        segE2[idx] = eb;
        if (ownerA[ea] === -1) ownerA[ea] = idx;
        else ownerB[ea] = idx;
        if (ownerA[eb] === -1) ownerA[eb] = idx;
        else ownerB[eb] = idx;
      };

      switch (code) {
        case 1: push(lx, ly, bx, by, eLeft, eBottom); break;
        case 2: push(bx, by, rx, ry, eBottom, eRight); break;
        case 3: push(lx, ly, rx, ry, eLeft, eRight); break;
        case 4: push(tx, ty, rx, ry, eTop, eRight); break;
        case 5: push(lx, ly, tx, ty, eLeft, eTop); push(bx, by, rx, ry, eBottom, eRight); break;
        case 6: push(tx, ty, bx, by, eTop, eBottom); break;
        case 7: push(lx, ly, tx, ty, eLeft, eTop); break;
        case 8: push(tx, ty, lx, ly, eTop, eLeft); break;
        case 9: push(tx, ty, bx, by, eTop, eBottom); break;
        case 10: push(tx, ty, rx, ry, eTop, eRight); push(lx, ly, bx, by, eLeft, eBottom); break;
        case 11: push(tx, ty, rx, ry, eTop, eRight); break;
        case 12: push(lx, ly, rx, ry, eLeft, eRight); break;
        case 13: push(bx, by, rx, ry, eBottom, eRight); break;
        case 14: push(lx, ly, bx, by, eLeft, eBottom); break;
      }
    }
  }

  if (segCount === 0) return 'M0 0Z';
  visited.fill(0, 0, segCount);
  let path = '';

  for (let i = 0; i < segCount; i++) {
    if (visited[i]) continue;
    visited[i] = 1;
    const startEdge = segE1[i];
    let curEdge = segE2[i];
    path += `M${rHalf(segX1[i])} ${rHalf(segY1[i])}L${rHalf(segX2[i])} ${rHalf(segY2[i])}`;
    let safety = segCount;
    while (safety-- > 0 && curEdge !== startEdge) {
      const a = ownerA[curEdge];
      const b = ownerB[curEdge];
      const next = a !== -1 && !visited[a] ? a : b !== -1 && !visited[b] ? b : -1;
      if (next === -1) break;
      visited[next] = 1;
      if (segE1[next] === curEdge) {
        path += `L${rHalf(segX2[next])} ${rHalf(segY2[next])}`;
        curEdge = segE2[next];
      } else {
        path += `L${rHalf(segX1[next])} ${rHalf(segY1[next])}`;
        curEdge = segE1[next];
      }
    }
    path += 'Z';
  }
  return path || 'M0 0Z';
}
