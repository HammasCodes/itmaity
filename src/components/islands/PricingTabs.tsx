import { useState } from 'react';
import { motion } from 'motion/react';
import Magnet from '@/components/bits/Magnet';
import { pricingTabs, pricingNote } from '@/data/content';

const EASE = [0.16, 1, 0.3, 1] as const;

const promises = [
  { title: 'Transparent pricing', body: 'No hidden package changes.' },
  { title: 'Flexible scope', body: 'Packages can be customized.' },
  { title: 'Direct support', body: 'Discuss your requirements directly.' },
];

export default function PricingTabs() {
  const [tabId, setTabId] = useState(pricingTabs[0].id);

  return (
    <div>
      <div
        className="-mx-6 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mx-0 md:px-0"
        role="tablist"
        aria-label="Pricing categories"
      >
        <div className="flex w-max gap-1 rounded-full border border-line p-1">
          {pricingTabs.map((t) => {
            const on = t.id === tabId;
            return (
              <button
                key={t.id}
                id={`pricing-tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls={`pricing-panel-${t.id}`}
                onClick={() => setTabId(t.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-300 ${
                  on ? 'text-btn-ink' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="pricing-pill"
                    className="absolute inset-0 rounded-full bg-white-btn"
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-12 min-h-[22rem] border-t border-line">
        {pricingTabs.map((t) => {
          const on = t.id === tabId;
          return (
            <div
              key={t.id}
              id={`pricing-panel-${t.id}`}
              role="tabpanel"
              aria-labelledby={`pricing-tab-${t.id}`}
              hidden={!on}
            >
              <motion.ul
                initial={false}
                animate={on ? 'show' : 'hidden'}
                variants={{
                  hidden: { opacity: 0 },
                  show: { opacity: 1, transition: { staggerChildren: 0.07 } },
                }}
              >
                {t.items.map((item, i) => (
                  <motion.li
                    key={item.name}
                    variants={{
                      hidden: { opacity: 0, y: 22, filter: 'blur(6px)' },
                      show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.65, ease: EASE } },
                    }}
                    className="group relative border-b border-line"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 origin-left scale-x-0 bg-panel transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
                    />
                    <div className="relative grid gap-6 px-1 py-8 md:grid-cols-[3.5rem_minmax(0,1fr)_auto_auto] md:items-center md:gap-10 md:px-5">
                      <span className="hidden font-mono text-xs text-ink-dim md:block">{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <h3 className="text-[clamp(1.25rem,2.2vw,1.65rem)] font-medium tracking-[-0.025em] text-ink">{item.name}</h3>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">{item.description}</p>
                      </div>
                      <div className="flex items-baseline gap-4 md:flex-col md:items-end md:gap-1.5">
                        <span className="font-mono text-[11px] tracking-[0.14em] text-ink-dim uppercase">{item.term}</span>
                        <span className="text-[clamp(1.35rem,2.3vw,1.85rem)] font-medium tracking-[-0.03em] text-ink tabular-nums">
                          {item.price}
                        </span>
                      </div>
                      <Magnet padding={60} magnetStrength={3} maxOffset={14}>
                        <a
                          href="#contact"
                          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-xs font-medium text-ink transition-colors duration-300 hover:border-white-btn hover:bg-white-btn hover:text-btn-ink"
                        >
                          Get Quote
                        </a>
                      </Magnet>
                    </div>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          );
        })}
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-[1fr_1fr_1fr_1.4fr] md:gap-10">
        {promises.map((p) => (
          <div key={p.title} className="border-t border-line-strong pt-5">
            <p className="text-sm font-medium text-ink">{p.title}</p>
            <p className="mt-1.5 text-sm text-ink-dim">{p.body}</p>
          </div>
        ))}
        <p className="border-t border-line pt-5 text-xs leading-relaxed text-ink-dim">{pricingNote}</p>
      </div>
    </div>
  );
}
