import ScrollReveal from '@/components/bits/ScrollReveal';

// Astro passes island children as an HTML slot, not a string, and
// ScrollReveal needs the raw string to split into words.
export default function MissionReveal({ text }: { text: string }) {
  return (
    <ScrollReveal
      baseOpacity={0.14}
      enableBlur
      blurStrength={6}
      baseRotation={1.5}
      wordAnimationEnd="bottom 60%"
      textClassName="text-[clamp(1.7rem,3.6vw,3.1rem)] leading-[1.18] font-medium tracking-[-0.03em] text-ink"
    >
      {text}
    </ScrollReveal>
  );
}
