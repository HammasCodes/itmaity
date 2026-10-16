import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Page-level scroll choreography:
 *  1. The hero pins and recedes (scales down, rounds its corners, its copy
 *     fades) while the first content panel rises over it.
 *  2. Every [data-panel] emerges like a card: it enters slightly scaled with
 *     rounded top corners and settles to full bleed as it reaches the top.
 *  3. Panels dim as they scroll away, so focus always sits on the newcomer.
 *  4. Section headings ([data-parallax]) drift a little slower than the page.
 * All of it is scrubbed to scroll position, so it reverses naturally.
 */
/**
 * Nothing this sets up is visible at load (panels start below the fold and the
 * hero is unmoved at scroll 0), so it waits for an idle moment instead of
 * landing ~30 ScrollTriggers and their layout reads in the startup window. Any
 * scroll intent sets it up immediately, before the page has moved.
 */
function whenReady(setup: () => void) {
  let done = false;
  const intents = ['wheel', 'touchstart', 'keydown', 'pointerdown', 'scroll'] as const;
  const run = () => {
    if (done) return;
    done = true;
    intents.forEach((t) => window.removeEventListener(t, run, true));
    setup();
  };
  intents.forEach((t) => window.addEventListener(t, run, { capture: true, passive: true }));
  if (window.scrollY > 0) return run();
  if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(run, { timeout: 2000 });
  else window.setTimeout(run, 1200);
}

const yieldToMain = () => new Promise<void>((resolve) => window.setTimeout(resolve, 0));

/**
 * Built in small steps that yield between them: run as one block this was a
 * ~400 ms main-thread task (each trigger measures layout). The hero goes first
 * because it is the only part that can be on screen when setup begins.
 */
async function setupChoreography() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const hero = document.querySelector<HTMLElement>('.hero');
  if (hero) {
    // One timeline owns both the pin and the scrub; separate triggers on a
    // pinned element never advanced. clip-path rather than scale because the
    // pin owns the hero's transform.
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', pin: true, pinSpacing: false, scrub: true },
    });
    tl.fromTo(hero, { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: 'inset(7% 5% 7% 5% round 36px)', duration: 1 }, 0);
    const copy = hero.querySelector('.hero-inner');
    // Opacity only: .hero-inner is centred with a CSS transform GSAP must not touch.
    if (copy) tl.to(copy, { opacity: 0, duration: 0.45 }, 0);
    // The clip would otherwise slice through the hero's nav; the sticky nav
    // takes over at this point anyway.
    const heroNav = hero.querySelector('.hero-nav');
    if (heroNav) tl.to(heroNav, { opacity: 0, duration: 0.3 }, 0);
  }

  for (const panel of gsap.utils.toArray<HTMLElement>('[data-panel]')) {
    await yieldToMain();
    gsap.fromTo(
      panel,
      { scale: 0.94, '--panel-r': '56px' },
      {
        scale: 1,
        '--panel-r': '0px',
        ease: 'none',
        scrollTrigger: { trigger: panel, start: 'top bottom', end: 'top 15%', scrub: 0.6 },
      },
    );

    gsap.to(panel, {
      opacity: 0.35,
      ease: 'none',
      scrollTrigger: { trigger: panel, start: 'bottom 55%', end: 'bottom top', scrub: true },
    });
  }

  await yieldToMain();
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    gsap.fromTo(
      el,
      { y: 48 },
      {
        y: -48,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });

// Islands hydrate, accordions open and "show all" expands the work list, all
// of which move every trigger below them. Re-measure when the page height
// actually changes (debounced so a burst of hydrations costs one refresh).
let lastHeight = document.documentElement.scrollHeight;
let timer: number | undefined;
new ResizeObserver(() => {
  const h = document.documentElement.scrollHeight;
  if (Math.abs(h - lastHeight) < 2) return;
  lastHeight = h;
  window.clearTimeout(timer);
  timer = window.setTimeout(() => ScrollTrigger.refresh(), 300);
}).observe(document.body);
}

// Last, so every const above is initialised even when setup runs synchronously
// (a reload restored mid-page).
whenReady(() => void setupChoreography());
