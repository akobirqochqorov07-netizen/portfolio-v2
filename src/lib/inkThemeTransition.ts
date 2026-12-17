/* Organic Ink-in-Water View Transitions Theme Engine */
import { computeOrganicArrivalTime } from './organicWaveMath';

declare global {
  interface Window {
    __thT?: number;
  }
}

const CELL = 8;
const MARGIN = 2;
const DURATION = 1150;

interface FieldCache {
  key: string;
  cols: number;
  rows: number;
  maxT: number;
  T: Float32Array;
}

let cachedField: FieldCache | null = null;
let activeTransition: ViewTransition | null = null;
let activeRaf = 0;
let activeAnim: Animation | null = null;
let sheetRule: CSSStyleRule | null = null;
let fallbackStyleEl: HTMLStyleElement | null = null;

// Reusable typed arrays for marching squares (zero per-frame allocations)
let segCount = 0;
let segX1 = new Float32Array(0);
let segY1 = new Float32Array(0);
let segX2 = new Float32Array(0);
let segY2 = new Float32Array(0);
let segE1 = new Int32Array(0);
let segE2 = new Int32Array(0);
let visitedSeg = new Uint8Array(0);
let edgeOwnerA = new Int32Array(0);
let edgeOwnerB = new Int32Array(0);

function ensureSegmentCapacity(needed: number) {
  if (segX1.length >= needed) return;
  const cap = Math.max(needed, segX1.length * 2, 4096);
  segX1 = new Float32Array(cap);
  segY1 = new Float32Array(cap);
  segX2 = new Float32Array(cap);
  segY2 = new Float32Array(cap);
  segE1 = new Int32Array(cap);
  segE2 = new Int32Array(cap);
  visitedSeg = new Uint8Array(cap);
}

function ensureEdgeCapacity(totalEdges: number) {
  if (edgeOwnerA.length >= totalEdges) return;
  edgeOwnerA = new Int32Array(totalEdges);
  edgeOwnerB = new Int32Array(totalEdges);
}

export function getToggleCenter(fallbackX?: number, fallbackY?: number): { cx: number; cy: number } {
  const btns = document.querySelectorAll<HTMLElement>('[data-theme-btn]');
  if (btns.length >= 2) {
    const r1 = btns[0].getBoundingClientRect();
    const r2 = btns[1].getBoundingClientRect();
    return {
      cx: (r1.left + r1.right + r2.left + r2.right) / 4,
      cy: (r1.top + r1.bottom + r2.top + r2.bottom) / 4,
    };
  }
  if (btns.length === 1) {
    const r = btns[0].getBoundingClientRect();
    return { cx: (r.left + r.right) / 2, cy: (r.top + r.bottom) / 2 };
  }
  return {
    cx: fallbackX ?? window.innerWidth / 2,
    cy: fallbackY ?? 40,
  };
}

export function buildField(cx: number, cy: number): FieldCache {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const key = `${W}x${H}@${Math.round(cx)},${Math.round(cy)}`;
  if (cachedField && cachedField.key === key) return cachedField;

  const cols = Math.ceil(W / CELL) + 1 + MARGIN * 2;
  const rows = Math.ceil(H / CELL) + 1 + MARGIN * 2;
  const T = new Float32Array(cols * rows);

  let maxT = 0;

  for (let row = 0; row < rows; row++) {
    const y = (row - MARGIN) * CELL;
    const isOuterRow = row === 0 || row === rows - 1;

    for (let col = 0; col < cols; col++) {
      const idx = row * cols + col;
      if (isOuterRow || col === 0 || col === cols - 1) {
        T[idx] = 1e7;
        continue;
      }

      const x = (col - MARGIN) * CELL;
      const tVal = computeOrganicArrivalTime(x, y, cx, cy, W, H);
      T[idx] = tVal;
      if (tVal > maxT) maxT = tVal;
    }
  }

  cachedField = { key, cols, rows, maxT, T };
  return cachedField;
}

/* ---------------- Marching Squares Contour ---------------- */

function roundHalf(v: number): number {
  return Math.round(v * 2) * 0.5;
}

function buildIsoPath(field: FieldCache, R: number): string {
  const { cols, rows, T } = field;
  segCount = 0;

  const totalEdges = cols * rows * 2;
  ensureEdgeCapacity(totalEdges);
  edgeOwnerA.fill(-1, 0, totalEdges);
  edgeOwnerB.fill(-1, 0, totalEdges);
  ensureSegmentCapacity((cols + rows) * 6);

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

      const b0 = v00 < R ? 8 : 0;
      const b1 = v10 < R ? 4 : 0;
      const b2 = v11 < R ? 2 : 0;
      const b3 = v01 < R ? 1 : 0;
      const code = b0 | b1 | b2 | b3;
      if (code === 0 || code === 15) continue;

      const x0 = (c - MARGIN) * CELL;
      const x1 = x0 + CELL;

      const interp = (va: number, vb: number) => {
        const denom = vb - va;
        if (Math.abs(denom) < 1e-6) return 0.5;
        return Math.min(1, Math.max(0, (R - va) / denom));
      };

      // Exact integer grid edge IDs (top, right, bottom, left)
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

      const pushSeg = (ax: number, ay: number, cxp: number, cyp: number, ea: number, eb: number) => {
        ensureSegmentCapacity(segCount + 2);
        const idx = segCount++;
        segX1[idx] = ax;
        segY1[idx] = ay;
        segX2[idx] = cxp;
        segY2[idx] = cyp;
        segE1[idx] = ea;
        segE2[idx] = eb;

        if (edgeOwnerA[ea] === -1) edgeOwnerA[ea] = idx;
        else edgeOwnerB[ea] = idx;
        if (edgeOwnerA[eb] === -1) edgeOwnerA[eb] = idx;
        else edgeOwnerB[eb] = idx;
      };

      switch (code) {
        case 1:
          pushSeg(lx, ly, bx, by, eLeft, eBottom);
          break;
        case 2:
          pushSeg(bx, by, rx, ry, eBottom, eRight);
          break;
        case 3:
          pushSeg(lx, ly, rx, ry, eLeft, eRight);
          break;
        case 4:
          pushSeg(tx, ty, rx, ry, eTop, eRight);
          break;
        case 5:
          pushSeg(lx, ly, tx, ty, eLeft, eTop);
          pushSeg(bx, by, rx, ry, eBottom, eRight);
          break;
        case 6:
          pushSeg(tx, ty, bx, by, eTop, eBottom);
          break;
        case 7:
          pushSeg(lx, ly, tx, ty, eLeft, eTop);
          break;
        case 8:
          pushSeg(tx, ty, lx, ly, eTop, eLeft);
          break;
        case 9:
          pushSeg(tx, ty, bx, by, eTop, eBottom);
          break;
        case 10:
          pushSeg(tx, ty, rx, ry, eTop, eRight);
          pushSeg(lx, ly, bx, by, eLeft, eBottom);
          break;
        case 11:
          pushSeg(tx, ty, rx, ry, eTop, eRight);
          break;
        case 12:
          pushSeg(lx, ly, rx, ry, eLeft, eRight);
          break;
        case 13:
          pushSeg(bx, by, rx, ry, eBottom, eRight);
          break;
        case 14:
          pushSeg(lx, ly, bx, by, eLeft, eBottom);
          break;
      }
    }
  }

  if (segCount === 0) return 'M0 0Z';

  visitedSeg.fill(0, 0, segCount);
  let path = '';

  for (let i = 0; i < segCount; i++) {
    if (visitedSeg[i]) continue;
    visitedSeg[i] = 1;

    const startEdge = segE1[i];
    let curEdge = segE2[i];

    path += `M${roundHalf(segX1[i])} ${roundHalf(segY1[i])}L${roundHalf(segX2[i])} ${roundHalf(segY2[i])}`;

    let safety = segCount;
    while (safety-- > 0 && curEdge !== startEdge) {
      const a = edgeOwnerA[curEdge];
      const b = edgeOwnerB[curEdge];
      let next = -1;
      if (a !== -1 && !visitedSeg[a]) next = a;
      else if (b !== -1 && !visitedSeg[b]) next = b;
      if (next === -1) break;

      visitedSeg[next] = 1;
      if (segE1[next] === curEdge) {
        path += `L${roundHalf(segX2[next])} ${roundHalf(segY2[next])}`;
        curEdge = segE2[next];
      } else {
        path += `L${roundHalf(segX1[next])} ${roundHalf(segY1[next])}`;
        curEdge = segE1[next];
      }
    }
    path += 'Z';
  }

  return path || 'M0 0Z';
}

/* ---------------- Dynamic Stylesheet Rule ---------------- */

function setClipPath(value: string) {
  if (!sheetRule && typeof CSSStyleSheet !== 'undefined' && 'adoptedStyleSheets' in document) {
    try {
      const sheet = new CSSStyleSheet();
      sheet.insertRule('::view-transition-new(root) { clip-path: none; }', 0);
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
      sheetRule = sheet.cssRules[0] as CSSStyleRule;
    } catch {
      sheetRule = null;
    }
  }

  if (sheetRule) {
    sheetRule.style.clipPath = value;
    return;
  }

  if (!fallbackStyleEl) {
    fallbackStyleEl = document.createElement('style');
    document.head.appendChild(fallbackStyleEl);
  }
  fallbackStyleEl.textContent = `::view-transition-new(root) { clip-path: ${value}; }`;
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function notifyIframes(theme: 'dark' | 'light') {
  document.querySelectorAll('iframe').forEach((frame) => {
    try {
      frame.contentWindow?.postMessage({ theme }, '*');
    } catch {
      // Ignore cross-origin restrictions
    }
  });
}

function applyThemeDOM(isDark: boolean) {
  document.body.classList.toggle('dark', isDark);
  try {
    localStorage.setItem('akobir-theme', isDark ? 'dark' : 'light');
  } catch {
    // Ignore storage errors
  }
  notifyIframes(isDark ? 'dark' : 'light');
}

export function runInkThemeTransition(
  isDark: boolean,
  event?: { clientX: number; clientY: number } | null,
) {
  const token = (window.__thT = (window.__thT ?? 0) + 1);

  if (activeTransition) {
    try {
      activeTransition.skipTransition();
    } catch {
      // Ignore
    }
    activeTransition = null;
  }
  if (activeRaf) cancelAnimationFrame(activeRaf);
  if (activeAnim) {
    activeAnim.cancel();
    activeAnim = null;
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const docWithVT = document as Document & {
    startViewTransition?: (cb: () => void) => ViewTransition;
  };

  if (!event || reduceMotion || typeof docWithVT.startViewTransition !== 'function') {
    applyThemeDOM(isDark);
    setClipPath('none');
    return;
  }

  const { cx, cy } = getToggleCenter(event.clientX, event.clientY);
  const supportsPath = typeof CSS !== 'undefined' && CSS.supports?.('clip-path', 'path("M0 0Z")');

  if (supportsPath) {
    setClipPath('path("M0 0Z")');
  } else {
    setClipPath(`circle(0px at ${cx}px ${cy}px)`);
  }

  const transition = docWithVT.startViewTransition(() => {
    applyThemeDOM(isDark);
  });
  activeTransition = transition;

  transition.ready
    .then(() => {
      if (window.__thT !== token) return;

      if (!supportsPath) {
        const maxR = Math.hypot(
          Math.max(cx, window.innerWidth - cx),
          Math.max(cy, window.innerHeight - cy),
        );
        const anim = document.documentElement.animate(
          { clipPath: [`circle(0px at ${cx}px ${cy}px)`, `circle(${maxR}px at ${cx}px ${cy}px)`] },
          {
            duration: 700,
            easing: 'cubic-bezier(0.62, 0.02, 0.32, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
        activeAnim = anim;
        anim.finished.finally(() => {
          if (window.__thT === token) setClipPath('none');
        });
        return;
      }

      const field = buildField(cx, cy);
      const anim = document.documentElement.animate(
        { opacity: [1, 1] },
        { duration: DURATION, pseudoElement: '::view-transition-new(root)' },
      );
      activeAnim = anim;

      const step = () => {
        if (window.__thT !== token) return;
        const ct = typeof anim.currentTime === 'number' ? anim.currentTime : 0;
        const raw = Math.min(1, Math.max(0, ct / DURATION));
        const p = easeInOutQuad(raw);
        const R = -30 + p * (field.maxT + 36);
        const svgPath = buildIsoPath(field, R);
        setClipPath(`path(evenodd, "${svgPath}")`);

        if (raw < 1) {
          activeRaf = requestAnimationFrame(step);
        } else {
          setClipPath('none');
        }
      };

      activeRaf = requestAnimationFrame(step);
    })
    .catch(() => {
      setClipPath('none');
    });

  transition.finished.finally(() => {
    if (window.__thT === token) {
      if (activeRaf) cancelAnimationFrame(activeRaf);
      if (activeAnim) activeAnim.cancel();
      setClipPath('none');
      activeTransition = null;
    }
  });
}

export function scheduleFieldPrecompute() {
  const schedule = () => {
    const { cx, cy } = getToggleCenter();
    buildField(cx, cy);
  };

  const ric = (window as Window & { requestIdleCallback?: (cb: () => void) => number })
    .requestIdleCallback;
  const timer = window.setTimeout(() => {
    if (typeof ric === 'function') ric(schedule);
    else schedule();
  }, 900);

  let resizeTimer = 0;
  const onResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      cachedField = null;
      schedule();
    }, 500);
  };

  window.addEventListener('resize', onResize, { passive: true });
  return () => {
    window.clearTimeout(timer);
    window.clearTimeout(resizeTimer);
    window.removeEventListener('resize', onResize);
  };
}
