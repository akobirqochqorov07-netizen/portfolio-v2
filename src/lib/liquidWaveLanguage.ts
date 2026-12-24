/* Monochrome Prism Sweep Transition for Language Switching */

const PRISM_DURATION = 460;

let activeToken = 0;
let activeOverlay: HTMLDivElement | null = null;
let activeVT: ViewTransition | null = null;
let activeOldAnim: Animation | null = null;
let activeNewAnim: Animation | null = null;
let activeTimer: ReturnType<typeof setTimeout> | null = null;

function removeOverlay() {
  if (activeOverlay && activeOverlay.parentNode) {
    activeOverlay.parentNode.removeChild(activeOverlay);
  }
  activeOverlay = null;
}

export function cancelLiquidWave() {
  activeToken++;
  if (activeTimer) {
    clearTimeout(activeTimer);
    activeTimer = null;
  }
  if (activeOldAnim) {
    activeOldAnim.cancel();
    activeOldAnim = null;
  }
  if (activeNewAnim) {
    activeNewAnim.cancel();
    activeNewAnim = null;
  }
  if (activeVT) {
    try {
      activeVT.skipTransition();
    } catch {
      // Ignore
    }
    activeVT = null;
  }
  removeOverlay();
}

function createPrismOverlay(
  originX: number,
  originY: number,
  prevLang?: string,
  nextLang?: string,
): HTMLDivElement {
  const isDark = document.body.classList.contains('dark');
  const vw = window.innerWidth || 1440;
  const vh = window.innerHeight || 900;
  const maxDist = Math.hypot(
    Math.max(originX, vw - originX),
    Math.max(originY, vh - originY),
  );
  const targetScale = Math.max(12, (maxDist * 2.15) / 24);

  const ringColor = isDark ? 'rgba(255,255,255,0.88)' : 'rgba(17,18,20,0.82)';
  const ringGlow = isDark
    ? '0 0 28px 4px rgba(255,255,255,0.28), inset 0 0 18px rgba(255,255,255,0.16)'
    : '0 0 24px 4px rgba(17,18,20,0.16), inset 0 0 16px rgba(17,18,20,0.1)';
  const washGradient = isDark
    ? 'radial-gradient(circle, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.05) 45%, rgba(255,255,255,0) 72%)'
    : 'radial-gradient(circle, rgba(17,18,20,0.12) 0%, rgba(17,18,20,0.04) 45%, rgba(17,18,20,0) 72%)';

  const overlay = document.createElement('div');
  overlay.setAttribute('data-lang-prism-overlay', 'true');
  overlay.style.cssText =
    'position:fixed;inset:0;z-index:99999;pointer-events:none;overflow:hidden;';

  // Soft prism wash expanding from the clicked button
  const wash = document.createElement('div');
  wash.style.cssText = `
    position:absolute;
    left:${originX}px;
    top:${originY}px;
    width:24px;
    height:24px;
    margin:-12px 0 0 -12px;
    border-radius:9999px;
    background:${washGradient};
    opacity:0.95;
    transform:scale(1);
    will-change:transform,opacity;
    transition:transform ${PRISM_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1), opacity ${PRISM_DURATION}ms ease-out;
  `;
  overlay.appendChild(wash);

  // Crisp monochrome shockwave ring
  const ring = document.createElement('div');
  ring.style.cssText = `
    position:absolute;
    left:${originX}px;
    top:${originY}px;
    width:24px;
    height:24px;
    margin:-12px 0 0 -12px;
    border-radius:9999px;
    border:1.5px solid ${ringColor};
    box-shadow:${ringGlow};
    opacity:0.9;
    transform:scale(1);
    will-change:transform,opacity;
    transition:transform ${PRISM_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1), opacity ${Math.round(PRISM_DURATION * 0.9)}ms ease-out;
  `;
  overlay.appendChild(ring);

  // Minimal language morph indicator pill below navbar
  const pill = document.createElement('div');
  const fromLabel = prevLang ? prevLang.toUpperCase() : '';
  const toLabel = nextLang ? nextLang.toUpperCase() : 'LANG';
  const arrowColor = isDark ? 'rgba(255,255,255,0.9)' : 'rgba(17,18,20,0.9)';
  const dotBg = isDark ? '#ffffff' : '#111214';
  const dotGlow = isDark ? '0 0 8px rgba(255,255,255,0.75)' : '0 0 6px rgba(17,18,20,0.35)';

  const textHtml = fromLabel
    ? `<span style="opacity:0.5">${fromLabel}</span><span style="color:${arrowColor};font-size:11px">→</span><span>${toLabel}</span>`
    : `<span>${toLabel}</span>`;

  const pillBg = isDark ? 'rgba(12,14,18,0.84)' : 'rgba(255,255,255,0.88)';
  const pillBorder = isDark ? 'rgba(255,255,255,0.22)' : 'rgba(17,18,20,0.18)';
  const pillText = isDark ? '#f4f2ed' : '#111214';
  const pillShadow = isDark
    ? '0 10px 30px rgba(0,0,0,0.4), 0 0 20px rgba(255,255,255,0.08)'
    : '0 10px 30px rgba(17,18,20,0.14)';

  pill.style.cssText = `
    position:absolute;
    top:76px;
    left:50%;
    transform:translate3d(-50%,-8px,0) scale(0.95);
    display:inline-flex;
    align-items:center;
    gap:8px;
    padding:6px 14px;
    border-radius:9999px;
    background:${pillBg};
    backdrop-filter:blur(14px);
    -webkit-backdrop-filter:blur(14px);
    border:1px solid ${pillBorder};
    box-shadow:${pillShadow};
    color:${pillText};
    font-family:ui-monospace,SFMono-Regular,Menlo,monospace;
    font-size:11px;
    font-weight:700;
    letter-spacing:0.14em;
    opacity:0;
    will-change:transform,opacity;
    transition:transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease-out;
  `;
  pill.innerHTML = `<span style="width:6px;height:6px;border-radius:9999px;background:${dotBg};box-shadow:${dotGlow};"></span>${textHtml}`;
  overlay.appendChild(pill);

  document.body.appendChild(overlay);

  requestAnimationFrame(() => {
    wash.style.transform = `scale(${targetScale.toFixed(2)})`;
    wash.style.opacity = '0';
    ring.style.transform = `scale(${targetScale.toFixed(2)})`;
    ring.style.opacity = '0';
    pill.style.opacity = '1';
    pill.style.transform = 'translate3d(-50%,0,0) scale(1)';
  });

  // Fade pill out gracefully near the end
  setTimeout(() => {
    if (pill.isConnected) {
      pill.style.opacity = '0';
      pill.style.transform = 'translate3d(-50%,-4px,0) scale(0.97)';
    }
  }, PRISM_DURATION - 140);

  return overlay;
}

export function runLiquidWaveTransition(
  originX: number,
  originY: number,
  applyNewLanguageDOM: () => void,
  nextLang?: string,
  prevLang?: string,
) {
  cancelLiquidWave();
  const token = ++activeToken;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    applyNewLanguageDOM();
    return;
  }

  activeOverlay = createPrismOverlay(originX, originY, prevLang, nextLang);

  const docWithVT = document as Document & {
    startViewTransition?: (cb: () => void) => ViewTransition;
  };

  if (typeof docWithVT.startViewTransition === 'function') {
    const transition = docWithVT.startViewTransition(() => {
      applyNewLanguageDOM();
    });
    activeVT = transition;

    transition.ready
      .then(() => {
        if (activeToken !== token) return;
        activeOldAnim = document.documentElement.animate(
          {
            opacity: [1, 0],
            filter: ['blur(0px)', 'blur(4px)'],
          },
          {
            duration: 280,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-old(root)',
            fill: 'forwards',
          },
        );
        activeNewAnim = document.documentElement.animate(
          {
            opacity: [0, 1],
            filter: ['blur(4px)', 'blur(0px)'],
          },
          {
            duration: 320,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
            fill: 'forwards',
          },
        );
      })
      .catch(() => {
        // Ignore view-transition errors
      });

    transition.finished.finally(() => {
      if (activeToken === token) {
        activeVT = null;
        activeOldAnim = null;
        activeNewAnim = null;
      }
    });
  } else {
    applyNewLanguageDOM();
  }

  activeTimer = setTimeout(() => {
    if (activeToken === token) {
      removeOverlay();
    }
  }, PRISM_DURATION + 40);
}
