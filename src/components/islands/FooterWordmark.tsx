import { useRef } from 'react';
import VariableProximity from '@/components/bits/VariableProximity';

export default function FooterWordmark({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div ref={ref} aria-hidden="true" className="relative text-center select-none">
      <VariableProximity
        label={label}
        fromFontVariationSettings="'wght' 260"
        toFontVariationSettings="'wght' 800"
        containerRef={ref}
        radius={240}
        falloff="gaussian"
        className="text-[24vw] leading-[0.82] tracking-[-0.055em] whitespace-nowrap text-ink"
        style={{ fontFamily: 'var(--font-sans)', fontVariationSettings: "'wght' 260" }}
      />
    </div>
  );
}
