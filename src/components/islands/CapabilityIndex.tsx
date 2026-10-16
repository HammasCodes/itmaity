import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import InfiniteMenu, { type InfiniteMenuItem } from '@/components/bits/InfiniteMenu';
import DecryptedText from '@/components/bits/DecryptedText';
import { capabilities } from '@/data/content';
import { buildCapabilityTiles } from './capabilityTiles';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function CapabilityIndex() {
  const [active, setActive] = useState(0);
  const [tiles, setTiles] = useState<InfiniteMenuItem[] | null>(null);
  // The sphere auto-rotates; only let it drive the list while the visitor is
  // actually dragging it, so the accordion doesn't reflow under them unprompted.
  const draggingRef = useRef(false);
  const releaseTimer = useRef<number | undefined>(undefined);
  const current = capabilities[active];

  useEffect(() => {
    let cancelled = false;
    buildCapabilityTiles().then((images) => {
      if (cancelled) return;
      setTiles(
        capabilities.map((cap, i) => ({ image: images[i], title: cap.title, description: cap.description })),
      );
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const grab = () => {
    window.clearTimeout(releaseTimer.current);
    draggingRef.current = true;
  };
  const release = () => {
    window.clearTimeout(releaseTimer.current);
    releaseTimer.current = window.setTimeout(() => {
      draggingRef.current = false;
    }, 1600);
  };

  return (
    <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
      <div>
        <div
          className="relative aspect-square w-full max-w-[540px] cursor-grab overflow-hidden rounded-[28px] border border-line bg-bg-raised active:cursor-grabbing"
          data-cursor="Drag"
          onPointerDown={grab}
          onPointerUp={release}
          onPointerCancel={release}
          onPointerLeave={release}
        >
          {tiles && (
            <InfiniteMenu
              items={tiles}
              count={96}
              tileSize={0.72}
              roundness={0.16}
              zoom={1.5}
              autoplay={3}
              grayscale={false}
              dim={0.6}
              showInfo={false}
              theme="dark"
              accentColor="#a78bfa"
              backgroundColor="#0b0b0e"
              onActiveChange={(_, index) => {
                if (draggingRef.current) setActive(index % capabilities.length);
              }}
            />
          )}
          <div className="pointer-events-none absolute inset-x-6 top-6 font-mono text-[11px] tracking-[0.14em] text-ink-dim uppercase">
            Drag to explore
          </div>
          <div className="pointer-events-none absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 font-mono text-[11px] tracking-[0.14em] text-ink-dim uppercase">
            <span>
              <span className="text-accent-soft">{current.index}</span> / 08
            </span>
            <span className="text-right">{current.tags.join('  ·  ')}</span>
          </div>
        </div>
      </div>

      <ul className="border-t border-line">
        {capabilities.map((cap, i) => {
          const open = i === active;
          return (
            <li key={cap.title} className="relative border-b border-line">
              {open && (
                <motion.span
                  layoutId="capability-bar"
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 -left-px w-[2px] bg-accent-soft"
                  transition={{ duration: 0.55, ease: EASE }}
                />
              )}
              <button
                type="button"
                aria-expanded={open}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group flex w-full items-baseline gap-5 py-6 pl-5 text-left md:gap-8 md:py-7 md:pl-7"
              >
                <span className="w-8 shrink-0 font-mono text-xs text-ink-dim">
                  {open ? (
                    <DecryptedText
                      key={`idx-${active}`}
                      text={cap.index}
                      animateOn="view"
                      speed={45}
                      maxIterations={8}
                      characters="0123456789ABCDEF"
                      className="text-accent-soft"
                      encryptedClassName="text-ink-dim"
                    />
                  ) : (
                    cap.index
                  )}
                </span>
                <span
                  className={`flex-1 text-[clamp(1.55rem,3.1vw,2.6rem)] leading-[1.05] font-medium tracking-[-0.035em] transition-[color,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                    open ? 'translate-x-2 text-ink' : 'text-ink-dim group-hover:text-ink-muted'
                  }`}
                >
                  {cap.title}
                </span>
                <span
                  aria-hidden="true"
                  className={`relative h-3 w-3 shrink-0 self-center transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                    open ? 'rotate-45 text-accent-soft' : 'text-ink-dim'
                  }`}
                >
                  <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 bg-current" />
                  <span className="absolute top-0 left-1/2 h-3 w-px -translate-x-1/2 bg-current" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    key="body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col gap-5 pr-2 pb-8 pl-[3.25rem] md:flex-row md:items-end md:justify-between md:pl-[4.75rem]">
                      <p className="max-w-md text-[1.02rem] leading-relaxed text-ink-muted">{cap.description}</p>
                      <ul className="flex flex-wrap gap-2">
                        {cap.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-line-strong px-3 py-1 font-mono text-[11px] text-ink-muted"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
