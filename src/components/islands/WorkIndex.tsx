import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { createPortal, flushSync } from 'react-dom';
import { gsap } from 'gsap';
import { portfolioWeb, portfolioApps, type PortfolioProject } from '@/data/content';
import { hostOf, type WorkShots } from './workShots';

type Group = 'web' | 'app';
type Project = PortfolioProject & { group: Group; number: string };

const projects: Project[] = [
  ...portfolioWeb.map((p) => ({ ...p, group: 'web' as const })),
  ...portfolioApps.map((p) => ({ ...p, group: 'app' as const })),
].map((p, i) => ({ ...p, number: String(i + 1).padStart(2, '0') }));

const filters: { id: 'all' | Group; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'web', label: 'Websites & portals' },
  { id: 'app', label: 'Apps & gaming' },
];

const INITIAL = 10;
const EASE = [0.16, 1, 0.3, 1] as const;
const PREVIEW_W = 420;

// Adapted from React Bits FlowingMenu: a solid band slides in from the edge
// nearest the pointer and carries a looping marquee of the project's details,
// with a pill of the live site's screenshot between the phrases.
function WorkRow({
  project,
  order,
  shot,
  hidden,
  onHover,
}: {
  project: Project;
  order: number;
  shot?: WorkShots[string];
  hidden?: boolean;
  onHover: (p: Project | null) => void;
}) {
  const rowRef = useRef<HTMLLIElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const loopRef = useRef<gsap.core.Tween | null>(null);
  // The marquee band (three copies of the ticker, plus a screenshot pill) is
  // only built on first hover: 23 rows of it was ~550 hidden DOM nodes, and its
  // lazy screenshots loaded as you scrolled past rows you never hovered.
  const [armed, setArmed] = useState(false);

  useEffect(() => () => {
    loopRef.current?.kill();
  }, []);

  // Built on first hover so the loop distance is measured with the final font.
  const ensureLoop = () => {
    if (loopRef.current || !trackRef.current) return;
    const part = trackRef.current.querySelector<HTMLElement>('.marquee-part');
    if (!part) return;
    loopRef.current = gsap.to(trackRef.current, { x: -part.offsetWidth, duration: 18, ease: 'none', repeat: -1, paused: true });
  };

  const edgeOf = (e: React.PointerEvent) => {
    const rect = rowRef.current!.getBoundingClientRect();
    return e.clientY - rect.top < rect.height / 2 ? 'top' : 'bottom';
  };

  const enter = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch' || !bandRef.current || !trackRef.current) return;
    // Synchronous so the ticker exists before the slide-in starts this frame.
    if (!armed) flushSync(() => setArmed(true));
    onHover(project);
    const edge = edgeOf(e);
    ensureLoop();
    loopRef.current?.play();
    // GSAP absorbs the Tailwind translate-y-[101%] class as a fixed pixel `y`;
    // zero it so only yPercent drives the band.
    gsap
      .timeline({ defaults: { duration: 0.6, ease: 'expo.out' } })
      .set(bandRef.current, { y: 0, yPercent: edge === 'top' ? -101 : 101 }, 0)
      .set(trackRef.current, { y: 0, yPercent: edge === 'top' ? 101 : -101 }, 0)
      .to([bandRef.current, trackRef.current], { yPercent: 0 }, 0);
  };

  const leave = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch' || !bandRef.current || !trackRef.current) return;
    const edge = edgeOf(e);
    gsap
      .timeline({ defaults: { duration: 0.6, ease: 'expo.out' }, onComplete: () => loopRef.current?.pause() })
      .to(bandRef.current, { yPercent: edge === 'top' ? -101 : 101 }, 0)
      .to(trackRef.current, { yPercent: edge === 'top' ? 101 : -101 }, 0);
  };

  const dot = <span className="h-2 w-2 shrink-0 rounded-full bg-white/70" />;
  const ticker = (
    <>
      <span className="px-7 text-[clamp(1.5rem,3.4vw,2.8rem)] font-medium tracking-[-0.035em]">{project.name}</span>
      {shot ? (
        <img
          src={shot.wall}
          alt=""
          loading="lazy"
          decoding="async"
          className="mx-2 h-[58%] w-auto shrink-0 rounded-full object-cover object-top [aspect-ratio:16/7]"
        />
      ) : (
        dot
      )}
      <span className="px-7 font-mono text-xs tracking-[0.14em] uppercase opacity-70">
        {project.category} / {project.type}
      </span>
      {dot}
      <span className="px-7 text-base opacity-80">{project.description}</span>
      {dot}
      {shot && <span className="px-7 font-mono text-xs tracking-[0.14em] uppercase">Visit {hostOf(project.url)} ↗</span>}
      {shot && dot}
    </>
  );

  return (
    <motion.li
      ref={rowRef}
      layout="position"
      hidden={hidden}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
      transition={{ duration: 0.7, delay: Math.min(order, 10) * 0.04, ease: EASE }}
      onPointerEnter={enter}
      onPointerLeave={leave}
      data-cursor={shot ? "Visit" : undefined}
      className="relative overflow-hidden border-b border-line"
    >
      <div className="grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-4 py-6 md:grid-cols-[4rem_minmax(0,1.5fr)_minmax(0,1fr)_7.5rem] md:gap-6 md:py-8">
        <span className="self-start pt-2 font-mono text-xs text-ink-dim md:self-center md:pt-0">{project.number}</span>
        <div className="min-w-0">
          <h3 className="text-[clamp(1.5rem,3.4vw,2.8rem)] leading-[1.05] font-medium tracking-[-0.035em] text-ink">
            {project.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted md:hidden">{project.description}</p>
          {shot && (
            <div className="mt-5 overflow-hidden rounded-xl border border-line-strong md:hidden">
              <img
                src={shot.preview}
                alt={`${project.name} landing page`}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
          )}
        </div>
        <span className="hidden text-sm text-ink-muted md:block">{project.category}</span>
        <span className="self-start justify-self-end rounded-full border border-line-strong px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-ink-dim uppercase md:self-center">
          {project.type}
        </span>
      </div>

      {shot && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-20"
          aria-label={`Visit ${project.name} (${hostOf(project.url)}), opens in a new tab`}
        />
      )}

      <div
        ref={bandRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 translate-y-[101%] overflow-hidden bg-accent text-white"
      >
        <div ref={trackRef} className="flex h-full w-max items-center">
          {armed &&
            [0, 1, 2].map((n) => (
              <div key={n} className="marquee-part flex h-full shrink-0 items-center whitespace-nowrap">
                {ticker}
              </div>
            ))}
        </div>
      </div>
    </motion.li>
  );
}

/**
 * A browser-framed preview of the hovered project's live landing page that
 * trails the cursor with inertia and leans into horizontal velocity.
 */
function CursorPreview({ project, shots }: { project: Project | null; shots: WorkShots }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  // Portaled to <body>: sections get scroll-driven transforms, and a transformed
  // ancestor would turn this position: fixed preview into an absolute one.
  const [host, setHost] = useState<HTMLElement | null>(null);
  const shot = project ? shots[project.slug] : undefined;

  useEffect(() => setHost(document.body), []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
    const rTo = gsap.quickTo(el, 'rotation', { duration: 0.9, ease: 'power3' });
    let lastX = 0;
    let settle: number | undefined;

    const move = (e: PointerEvent) => {
      const h = PREVIEW_W * 0.68;
      const flip = e.clientX + 36 + PREVIEW_W > window.innerWidth;
      xTo(flip ? e.clientX - 36 - PREVIEW_W : e.clientX + 36);
      yTo(Math.min(Math.max(e.clientY - h / 2, 16), window.innerHeight - h - 16));
      const v = e.clientX - lastX;
      lastX = e.clientX;
      rTo(Math.max(-7, Math.min(7, v * 0.35)));
      window.clearTimeout(settle);
      settle = window.setTimeout(() => rTo(0), 120);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      window.clearTimeout(settle);
    };
  }, [host]);

  if (!host) return null;
  return createPortal(
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-40 hidden [@media(hover:hover)_and_(pointer:fine)]:block"
      style={{ width: PREVIEW_W }}
    >
      <AnimatePresence>
        {project && shot && (
          <motion.div
            key="frame"
            initial={{ opacity: 0, scale: 0.86, clipPath: 'inset(48% 48% 48% 48% round 14px)' }}
            animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 14px)' }}
            exit={{ opacity: 0, scale: 0.92, clipPath: 'inset(48% 48% 48% 48% round 14px)' }}
            transition={{ duration: 0.55, ease: EASE }}
            className="overflow-hidden rounded-[14px] border border-line-strong bg-panel shadow-[0_40px_90px_-20px_rgba(11,11,14,0.28)]"
          >
            <div className="flex items-center gap-3 border-b border-line px-3.5 py-2.5">
              <span className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-line-strong" />
                <span className="h-2 w-2 rounded-full bg-line-strong" />
                <span className="h-2 w-2 rounded-full bg-line-strong" />
              </span>
              <span className="flex-1 truncate rounded-full bg-bg-raised px-3 py-1 font-mono text-[10px] text-ink-dim">
                {hostOf(project.url)}
              </span>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden bg-bg-raised">
              <AnimatePresence initial={false}>
                <motion.img
                  key={project.slug}
                  src={shot.preview}
                  alt=""
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    host,
  );
}

export default function WorkIndex({ shots }: { shots: WorkShots }) {
  const [filter, setFilter] = useState<'all' | Group>('all');
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState<Project | null>(null);

  const visible = useMemo(
    () => projects.filter((p) => filter === 'all' || p.group === filter),
    [filter],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-1 rounded-full border border-line p-1 md:w-fit" role="tablist" aria-label="Filter work by type">
        {filters.map((f) => {
          const on = f.id === filter;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => {
                setFilter(f.id);
                setExpanded(false);
              }}
              className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors duration-300 ${
                on ? 'text-btn-ink' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {on && (
                <motion.span
                  layoutId="work-filter-pill"
                  className="absolute inset-0 rounded-full bg-white-btn"
                  transition={{ duration: 0.5, ease: EASE }}
                />
              )}
              <span className="relative">
                {f.label}
                <span className="ml-1.5 font-mono opacity-60">
                  {f.id === 'all' ? projects.length : projects.filter((p) => p.group === f.id).length}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <ul className="mt-12 border-t border-line" onPointerLeave={() => setHovered(null)}>
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, i) => (
            <WorkRow
              key={`${filter}-${project.name}`}
              project={project}
              order={i}
              shot={shots[project.slug]}
              hidden={!expanded && i >= INITIAL}
              onHover={setHovered}
            />
          ))}
        </AnimatePresence>
      </ul>

      <CursorPreview project={hovered} shots={shots} />

      {visible.length > INITIAL && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="group mt-10 inline-flex items-center gap-3 text-sm font-medium text-ink"
        >
          <span className="relative">
            {expanded ? 'Show fewer projects' : `Show all ${visible.length} projects`}
            <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-ink transition-transform duration-500 group-hover:scale-x-0" />
          </span>
          <span
            aria-hidden="true"
            className={`font-mono text-ink-dim transition-transform duration-500 ${expanded ? 'rotate-180' : ''}`}
          >
            ↓
          </span>
        </button>
      )}
    </div>
  );
}
