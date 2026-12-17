/* Diagonal Organic Wavefront View Transition for Language Switching */
import { fbm } from './organicWaveMath';
import { buildCardIsoPath } from './cardInkMorph';

const CELL = 10;
const MARGIN = 2;
const DURATION = 900;

interface LangField {
  key: string;
  cols: number;
  rows: number;
  maxT: number;
  T: Float32Array;
}

let cachedLangField: LangField | null = null;
let activeLangVT: ViewTransition | null = null;
let activeLangRaf = 0;
let activeLangAnim: Animation | null = null;
let langSheetRule: CSSStyleRule | null = null;
let langToken = 0;

function setLangClipPath(value: string) {
  if (!langSheetRule && typeof CSSStyleSheet !== 'undefined' && 'adoptedStyleSheets' in document) {
    try {
      const sheet = new CSSStyleSheet();
      sheet.insertRule('::view-transition-new(root) { clip-path: none; }', 0);
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
      langSheetRule = sheet.cssRules[0] as CSSStyleRule;
    } catch {
      langSheetRule = null;
    }
  }
  if (langSheetRule) {
    langSheetRule.style.clipPath = value;
  }
}

function buildDiagonalWaveField(originX: number, originY: number): LangField {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const key = `diag-${W}x${H}@${Math.round(originX)},${Math.round(originY)}`;
  if (cachedLangField && cachedLangField.key === key) return cachedLangField;

  const cols = Math.ceil(W / CELL) + 1 + MARGIN * 2;
  const rows = Math.ceil(H / CELL) + 1 + MARGIN * 2;
  const T = new Float32Array(cols * rows);
  const A = Math.max(W, H, 1);

  // Sweep diagonally from top-right (near language pill) toward bottom-left
  const dirX = originX > W * 0.5 ? -0.78 : 0.78;
  const dirY = 0.62;
  let minT = Infinity;
  let maxT = -Infinity;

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
      const proj = (x - originX) * dirX + (y - originY) * dirY;
      // Organic ripple + diagonal fBm wave along the sweep front
      const ripple = Math.sin(proj * 0.025) * 28;
      const warp = fbm((x / A) * 3.2, (y / A) * 3.2, 4, 37) * A * 0.24;
      const tVal = proj + ripple + warp;
      T[idx] = tVal;
      if (tVal < minT) minT = tVal;
      if (tVal > maxT) maxT = tVal;
    }
  }

  // Shift so minT starts at 0
  for (let r = 1; r < rows - 1; r++) {
    for (let c = 1; c < cols - 1; c++) {
      T[r * cols + c] -= minT;
    }
  }

  cachedLangField = { key, cols, rows, maxT: maxT - minT, T };
  return cachedLangField;
}

export function cancelLiquidWave() {
  langToken++;
  if (activeLangVT) {
    try {
      activeLangVT.skipTransition();
    } catch {
      // Ignore
    }
    activeLangVT = null;
  }
  if (activeLangRaf) cancelAnimationFrame(activeLangRaf);
  if (activeLangAnim) {
    activeLangAnim.cancel();
    activeLangAnim = null;
  }
  setLangClipPath('none');
}

export function runLiquidWaveTransition(
  originX: number,
  originY: number,
  applyNewLanguageDOM: () => void,
) {
  cancelLiquidWave();
  const token = ++langToken;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const docWithVT = document as Document & {
    startViewTransition?: (cb: () => void) => ViewTransition;
  };

  if (reduceMotion || typeof docWithVT.startViewTransition !== 'function') {
    applyNewLanguageDOM();
    setLangClipPath('none');
    return;
  }

  const supportsPath = typeof CSS !== 'undefined' && CSS.supports?.('clip-path', 'path("M0 0Z")');
  if (supportsPath) {
    setLangClipPath('path("M0 0Z")');
  }

  const transition = docWithVT.startViewTransition(() => {
    applyNewLanguageDOM();
  });
  activeLangVT = transition;

  transition.ready
    .then(() => {
      if (langToken !== token) return;

      if (!supportsPath) {
        const anim = document.documentElement.animate(
          { clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'] },
          {
            duration: 550,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
        activeLangAnim = anim;
        anim.finished.finally(() => {
          if (langToken === token) setLangClipPath('none');
        });
        return;
      }

      const field = buildDiagonalWaveField(originX, originY);
      const anim = document.documentElement.animate(
        { opacity: [1, 1] },
        { duration: DURATION, pseudoElement: '::view-transition-new(root)' },
      );
      activeLangAnim = anim;

      const step = () => {
        if (langToken !== token) return;
        const ct = typeof anim.currentTime === 'number' ? anim.currentTime : 0;
        const raw = Math.min(1, Math.max(0, ct / DURATION));
        const p = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
        const R = -24 + p * (field.maxT + 48);
        const svgPath = buildCardIsoPath(field as never, R);
        setLangClipPath(`path(evenodd, "${svgPath}")`);

        if (raw < 1) {
          activeLangRaf = requestAnimationFrame(step);
        } else {
          setLangClipPath('none');
        }
      };

      activeLangRaf = requestAnimationFrame(step);
    })
    .catch(() => {
      setLangClipPath('none');
    });

  transition.finished.finally(() => {
    if (langToken === token) {
      if (activeLangRaf) cancelAnimationFrame(activeLangRaf);
      if (activeLangAnim) activeLangAnim.cancel();
      setLangClipPath('none');
      activeLangVT = null;
    }
  });
}
