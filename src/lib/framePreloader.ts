export interface FramePreloadOptions {
  totalFrames: number;
  getSrc: (index: number) => string;
  images: HTMLImageElement[];
  concurrency?: number;
  startIndex?: number;
  onFrameLoaded?: (index: number, loadedCount: number) => void;
  onComplete?: () => void;
}

/**
 * Builds a progressive stride order (0, every 8th, every 4th, every 2nd, remaining)
 * so the entire scroll timeline has usable keyframes within the first few loads.
 */
function buildProgressiveOrder(totalFrames: number, startIndex: number): number[] {
  const seen = new Uint8Array(totalFrames);
  const order: number[] = [];

  const push = (idx: number) => {
    if (idx >= startIndex && idx < totalFrames && !seen[idx]) {
      seen[idx] = 1;
      order.push(idx);
    }
  };

  push(startIndex);
  for (const stride of [8, 4, 2, 1]) {
    for (let i = startIndex; i < totalFrames; i += stride) {
      push(i);
    }
  }
  return order;
}

/**
 * Preloads canvas sequence frames in progressive stride order with bounded concurrency
 * so network bandwidth and main-thread image decoding are never saturated at once.
 */
export function preloadFramesProgressively({
  totalFrames,
  getSrc,
  images,
  concurrency = 6,
  startIndex = 0,
  onFrameLoaded,
  onComplete,
}: FramePreloadOptions): () => void {
  let cancelled = false;
  let loadedCount = 0;
  let cursor = 0;
  const order = buildProgressiveOrder(totalFrames, startIndex);
  const targetTotal = order.length;

  if (targetTotal === 0) {
    onComplete?.();
    return () => {};
  }

  const pump = () => {
    if (cancelled) return;
    while (cursor < targetTotal) {
      const idx = order[cursor++];
      if (images[idx]) {
        loadedCount += 1;
        if (loadedCount >= targetTotal) onComplete?.();
        continue;
      }
      const img = new Image();
      img.decoding = 'async';
      img.src = getSrc(idx);
      const done = () => {
        if (cancelled) return;
        loadedCount += 1;
        onFrameLoaded?.(idx, loadedCount);
        if (loadedCount >= targetTotal) {
          onComplete?.();
        } else {
          pump();
        }
      };
      img.onload = done;
      img.onerror = done;
      images[idx] = img;
      return;
    }
  };

  const workers = Math.min(concurrency, targetTotal);
  for (let w = 0; w < workers; w++) {
    pump();
  }

  return () => {
    cancelled = true;
  };
}
