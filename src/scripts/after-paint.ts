let ready: Promise<void> | null = null;

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/**
 * Resolves once the hero poster (the LCP image) has been decoded and a frame
 * containing it has been rendered. Anything not needed for that first paint
 * (the background video, the smooth-scroll/ScrollTrigger bundle, the custom
 * cursor) waits on this so it never competes with it for bandwidth or the
 * main thread. In a real browser this lands within a few hundred ms of first
 * paint. A timeout guarantees progress if frames are slow to arrive.
 */
export function afterPosterPaint(): Promise<void> {
  if (ready) return ready;
  ready = new Promise<void>((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    window.setTimeout(done, 4000);

    const img = document.querySelector<HTMLImageElement>('#bgPoster img');
    const decoded = img ? img.decode().catch(() => undefined) : Promise.resolve();
    decoded
      .then(frame)
      .then(frame)
      .then(done);
  });
  return ready;
}
