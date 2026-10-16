import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Disable GSAP's lag-smoothing clamp: a tab that was backgrounded (or a
// throttled renderer) would otherwise have tweens stay stuck near their
// starting frame instead of catching up once ticks resume.
gsap.ticker.lagSmoothing(0);

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduced) {
  const lenis = new Lenis({
    duration: 1.1,
    smoothWheel: true,
  });

  lenis.on('scroll', ScrollTrigger.update);

  function raf(time: number) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Smooth-scroll same-page anchor links (nav, footer, CTAs).
  document.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement)?.closest('a[href^="#"]');
    if (!target) return;
    const id = target.getAttribute('href');
    if (!id || id === '#') return;
    if (id === '#top') {
      e.preventDefault();
      lenis.scrollTo(0);
      return;
    }
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    lenis.scrollTo(el as HTMLElement, { offset: -20 });
  });
}

// ScrollTrigger already refreshes itself on `load`; the variable font can
// still swap in after that, so re-measure once it has settled.
if (document.fonts?.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
