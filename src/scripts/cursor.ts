// Custom cursor behaviour; loaded by Cursor.astro after the first paint.
import { gsap } from 'gsap';

type Mode = 'default' | 'hover' | 'label' | 'hidden';

const INTERACTIVE = 'a, button, summary, [role="tab"], label[for]';
const TEXT_INPUT = 'input, textarea, select, [contenteditable="true"]';

const ring = document.getElementById('cursor-ring');
const dot = document.getElementById('cursor-dot');
const labelEl = document.getElementById('cursor-label');

if (ring && dot && labelEl && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  ring.style.visibility = 'visible';
  dot.style.visibility = 'visible';
  document.documentElement.classList.add('has-cursor');

  gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });
  const dotX = gsap.quickTo(dot, 'x', { duration: reduced ? 0 : 0.08, ease: 'power3' });
  const dotY = gsap.quickTo(dot, 'y', { duration: reduced ? 0 : 0.08, ease: 'power3' });
  const ringX = gsap.quickTo(ring, 'x', { duration: reduced ? 0 : 0.5, ease: 'power3' });
  const ringY = gsap.quickTo(ring, 'y', { duration: reduced ? 0 : 0.5, ease: 'power3' });

  let current: Mode = 'hidden';
  let currentLabel = '';

  const render = (mode: Mode, label: string) => {
    const size = mode === 'label' ? 92 : mode === 'hover' ? 58 : 34;
    ring.style.width = `${size}px`;
    ring.style.height = `${size}px`;
    ring.style.opacity = mode === 'hidden' ? '0' : '1';
    // Accent-based so the cursor stays legible on both the black hero and the
    // white content panels below it.
    ring.style.border = `1px solid ${mode === 'default' ? 'rgba(20,86,200,0.65)' : 'transparent'}`;
    ring.style.backgroundColor = mode === 'hover' || mode === 'label' ? '#1456c8' : 'transparent';
    ring.style.mixBlendMode = 'normal';
    labelEl.textContent = label;
    labelEl.style.opacity = mode === 'label' ? '1' : '0';
    dot.style.opacity = mode === 'default' ? '1' : '0';
  };

  const apply = (next: Mode, nextLabel = '') => {
    if (next === current && nextLabel === currentLabel) return;
    current = next;
    currentLabel = nextLabel;
    render(next, nextLabel);
  };

  const resolve = (target: EventTarget | null) => {
    const el = target instanceof Element ? target : null;
    if (!el) return apply('default');
    if (el.closest(TEXT_INPUT)) return apply('hidden');
    const labelled = el.closest<HTMLElement>('[data-cursor]');
    if (labelled?.dataset.cursor) return apply('label', labelled.dataset.cursor);
    if (el.closest(INTERACTIVE)) return apply('hover');
    apply('default');
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      resolve(e.target);
    },
    { passive: true },
  );
  window.addEventListener('pointerdown', () => gsap.to(ring, { scale: 0.82, duration: 0.18, ease: 'power2.out' }));
  window.addEventListener('pointerup', () => gsap.to(ring, { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' }));
  const leave = () => apply('hidden');
  document.documentElement.addEventListener('pointerleave', leave);
  window.addEventListener('blur', leave);
}
