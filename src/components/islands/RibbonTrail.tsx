import { useEffect, useRef } from 'react';

interface Props {
  color?: string;
  trail?: number;
  size?: number;
}

/**
 * Cursor-following ribbon: a tapered polyline whose width and opacity fall off
 * along the trail. Drawn on a canvas so it costs one rAF loop and no DOM.
 */
export default function RibbonTrail({ color = '#1456c8', trail = 22, size = 1 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const points: { x: number; y: number }[] = [];
    let raf = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(canvas.clientWidth * dpr);
      canvas.height = Math.floor(canvas.clientHeight * dpr);
    };

    const draw = () => {
      raf = 0;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (points.length < 2) return;

      for (let i = 1; i < points.length; i++) {
        const t = i / points.length;
        ctx.beginPath();
        ctx.moveTo(points[i - 1].x, points[i - 1].y);
        ctx.lineTo(points[i].x, points[i].y);
        ctx.lineWidth = size * 8 * t;
        ctx.lineCap = 'round';
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.55 * t;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      points.push({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      if (points.length > trail) points.shift();
      if (!raf) raf = window.requestAnimationFrame(draw);
    };

    const fade = () => {
      if (!points.length) return;
      points.shift();
      if (!raf) raf = window.requestAnimationFrame(draw);
      if (points.length) window.setTimeout(fade, 16);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    const decay = window.setInterval(() => {
      if (points.length) fade();
    }, 120);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.clearInterval(decay);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [color, trail, size]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
    />
  );
}
