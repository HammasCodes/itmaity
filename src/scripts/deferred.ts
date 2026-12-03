/**
 * Runs `callback` on the first sign of intent, or after a long fallback.
 * The fallback is deliberately late: first load should stay free of the
 * animation and analytics bundles, but nothing is lost for a visitor who
 * never interacts.
 */
export function onFirstIntent(callback: () => void, timeoutMs = 60000): void {
  let done = false;
  const events = ['pointerdown', 'keydown', 'touchstart', 'wheel'] as const;
  let timer = 0;

  const run = () => {
    if (done) return;
    done = true;
    events.forEach((name) => window.removeEventListener(name, run, true));
    window.clearTimeout(timer);
    callback();
  };

  events.forEach((name) => window.addEventListener(name, run, { capture: true, passive: true }));
  timer = window.setTimeout(run, timeoutMs);
}
