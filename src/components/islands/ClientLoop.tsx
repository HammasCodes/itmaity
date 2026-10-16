import LogoLoop from '@/components/bits/LogoLoop';
import { clients } from '@/data/content';

const logos = clients.map((name) => ({
  title: name,
  node: (
    <span className="inline-flex items-center gap-[3.5rem]">
      <span className="text-[clamp(1.4rem,2.4vw,2rem)] font-medium tracking-[-0.03em] whitespace-nowrap text-ink-dim transition-colors duration-300 hover:text-ink">
        {name}
      </span>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-line-strong" />
    </span>
  ),
}));

export default function ClientLoop() {
  return (
    <LogoLoop
      logos={logos}
      speed={45}
      direction="left"
      logoHeight={44}
      gap={56}
      pauseOnHover
      scaleOnHover
      fadeOut={false}
      ariaLabel="Clients we have partnered with"
    />
  );
}
