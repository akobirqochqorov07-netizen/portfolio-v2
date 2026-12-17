/* Shared organic domain-warped fBm wavefront math used by Theme & Language transitions */

export function hash2D(ix: number, iy: number, seed: number): number {
  let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  h = (h ^ (h >>> 13)) | 0;
  h = Math.imul(h, 1274126177);
  h = (h ^ (h >>> 16)) >>> 0;
  return h / 4294967295;
}

export function valueNoise(x: number, y: number, seed: number): number {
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

export function fbm(x: number, y: number, octaves: number, seed: number): number {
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

/**
 * Computes arrival time T for point (x, y) from origin (cx, cy) on a viewport of size W x H.
 * T = d + amp * A * (0.48 * m + 0.15 * st + 0.15 * lobe)
 */
export function computeOrganicArrivalTime(
  x: number,
  y: number,
  cx: number,
  cy: number,
  W: number,
  H: number,
): number {
  const A = Math.max(W, H, 1);
  const L = 0.24 * A;
  const w1 = 4.2;
  const w2 = 4.4;
  const seedA = 7;
  const seedB = 7 * 31 + 11;
  const a0 = 0.1;
  const ramp = 0.3 * A;

  const dx = x - cx;
  const dy = y - cy;
  const d = Math.hypot(dx, dy);
  const theta = Math.atan2(dy, dx);

  // Two-stage domain-warped fBm swirl
  const px = (x / L) * 1.5;
  const py = (y / L) * 1.5;
  const qx = fbm(px, py, 5, seedA);
  const qy = fbm(px + 5.2, py + 1.3, 5, seedB);
  const rx = fbm(px + w1 * qx + 1.7, py + w1 * qy + 9.2, 5, seedA);
  const ry = fbm(px + w1 * qx + 8.3, py + w1 * qy + 2.8, 5, seedB);
  const m = fbm(px + w2 * rx, py + w2 * ry, 5, seedA);

  // Radial fibers
  const st = fbm(theta * 11, d / (0.3 * A), 4, seedB);

  // Large lobes
  const lobe = fbm(x / (0.55 * A), y / (0.55 * A), 2, seedA);

  // Smoothstep amplitude ramp
  const tNorm = Math.min(1, Math.max(0, d / ramp));
  const smooth = tNorm * tNorm * (3 - 2 * tNorm);
  const amp = a0 + (1 - a0) * smooth;

  return d + amp * A * (0.48 * m + 0.15 * st + 0.15 * lobe);
}
