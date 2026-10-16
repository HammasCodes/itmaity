type RevealOptions = {
  itemSelector?: string;
  /** Delay step between siblings, in milliseconds. */
  stepMs?: number;
};

/**
 * Reveals items inside `container` with a staggered fade/rise once it first
 * enters the viewport. Driven by IntersectionObserver + a CSS transition
 * (see .reveal-item in global.css) rather than a JS-ticked animation library,
 * so it stays correct regardless of requestAnimationFrame throttling.
 */
export function revealGroup(container: Element | null, options: RevealOptions = {}) {
  if (!container) return;
  if (!document.documentElement.classList.contains('js-reveal')) return;

  const { itemSelector = '.reveal-item', stepMs = 60 } = options;
  const items = Array.from(container.querySelectorAll<HTMLElement>(itemSelector));
  if (!items.length) return;

  items.forEach((item, i) => {
    // Islands render their own delay; writing it here too would make React's
    // hydration see a style attribute the server never sent.
    if (item.style.getPropertyValue('--reveal-delay')) return;
    item.style.setProperty('--reveal-delay', `${Math.min(i, 12) * stepMs}ms`);
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          items.forEach((item) => item.classList.add('is-visible'));
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -5% 0px' },
  );

  io.observe(container);
}
