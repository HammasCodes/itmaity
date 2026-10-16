import type { CSSProperties } from 'react';
import CountUp from '@/components/bits/CountUp';
import { heroStats, liveMetrics } from '@/data/content';

const stats = [...heroStats, ...liveMetrics].map((s) => {
  // "120+" -> 120 + "+", "24/7" -> 24 + "/7", "99.99%" -> 99.99 + "%"
  const match = s.value.match(/^([\d.]+)(.*)$/);
  return {
    label: s.label,
    to: match ? parseFloat(match[1]) : 0,
    suffix: match ? match[2] : s.value,
  };
});

// Hairline dividers between cells, recomputed per column count (2 / 3 / 6).
function dividers(i: number) {
  return [
    i % 2 === 1 ? 'border-l' : 'border-l-0',
    i >= 2 ? 'border-t' : 'border-t-0',
    i % 3 !== 0 ? 'md:border-l' : 'md:border-l-0',
    i >= 3 ? 'md:border-t' : 'md:border-t-0',
    i > 0 ? 'xl:border-l' : 'xl:border-l-0',
    'xl:border-t-0',
  ].join(' ');
}

// Entrance is the CSS .reveal-item transition (driven from Stats.astro), so the
// figures are visible in the server HTML and never depend on hydration.
export default function StatsBand() {
  return (
    <div className="stats-band grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={`reveal-item border-line px-6 py-10 md:px-8 md:py-12 ${dividers(i)}`}
          style={{ '--reveal-delay': `${i * 70}ms` } as CSSProperties}
        >
          <p className="flex items-baseline text-[clamp(2.4rem,4.6vw,3.9rem)] leading-none font-medium tracking-[-0.045em] text-ink tabular-nums">
            <CountUp to={stat.to} duration={2.2} delay={0.2 + i * 0.07} />
            <span className="text-ink-dim">{stat.suffix}</span>
          </p>
          <p className="mt-4 font-mono text-[11px] tracking-[0.14em] text-ink-dim uppercase">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
