import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import CardSwap, { Card, type CardSwapHandle } from '@/components/bits/CardSwap';
import { hardware } from '@/data/content';

const EASE = [0.16, 1, 0.3, 1] as const;
const total = String(hardware.length).padStart(2, '0');

export default function HardwareDeck() {
  const deckRef = useRef<CardSwapHandle>(null);
  const [active, setActive] = useState(0);

  // The deck only exposes next(); step forward until the chosen card is in front.
  const bringToFront = (target: number) => {
    const steps = (target - active + hardware.length) % hardware.length;
    for (let i = 0; i < steps; i++) deckRef.current?.next();
  };

  return (
    <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
      <ol className="border-t border-line">
        {hardware.map((item, i) => {
          const on = i === active;
          return (
            <li key={item.title} className="relative border-b border-line">
              {on && (
                <motion.span
                  layoutId="hardware-bar"
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 -left-px w-[2px] bg-accent-soft"
                  transition={{ duration: 0.5, ease: EASE }}
                />
              )}
              <button
                type="button"
                onClick={() => bringToFront(i)}
                aria-current={on ? 'true' : undefined}
                className="flex w-full items-baseline gap-6 py-5 pl-5 text-left"
              >
                <span className="w-7 shrink-0 font-mono text-xs text-ink-dim">{String(i + 1).padStart(2, '0')}</span>
                <span
                  className={`flex-1 text-[clamp(1.2rem,2vw,1.6rem)] font-medium tracking-[-0.03em] transition-colors duration-500 ${
                    on ? 'text-ink' : 'text-ink-dim hover:text-ink-muted'
                  }`}
                >
                  {item.title}
                </span>
                <span className="hidden font-mono text-[11px] tracking-[0.14em] text-ink-dim uppercase sm:block">
                  {item.category}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div data-cursor="Drag" className="relative mx-auto w-full max-w-[560px]">
        <CardSwap
          ref={deckRef}
          width={430}
          height={300}
          cardDistance={46}
          verticalDistance={54}
          depth={80}
          skewAmount={4}
          delay={3600}
          cardRadius={24}
          dim={0.55}
          theme="light"
          onChange={setActive}
        >
          {hardware.map((item, i) => (
            <Card key={item.title} className="flex flex-col justify-between p-7">
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-ink-dim uppercase">
                <span>{item.category}</span>
                <span>
                  {String(i + 1).padStart(2, '0')} / {total}
                </span>
              </div>
              <div>
                <h3 className="text-[1.9rem] leading-[1.05] font-medium tracking-[-0.035em] text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </div>
              <div className="flex items-center justify-between border-t border-line pt-4 text-xs text-ink-dim">
                <span>Configured and supported in-house</span>
                <span className="text-ink">Get Quote</span>
              </div>
            </Card>
          ))}
        </CardSwap>
      </div>
    </div>
  );
}
