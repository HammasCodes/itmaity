import PixelTransition from '@/components/bits/PixelTransition';
import { team } from '@/data/content';

const initials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('');

export default function TeamPixels() {
  return (
    <ul className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-5 lg:items-start lg:overflow-visible lg:px-0 lg:pb-0">
      {team.map((member, i) => (
        <li key={member.name} className={`w-[72vw] max-w-[260px] shrink-0 snap-start lg:w-auto lg:max-w-none ${i % 2 ? 'lg:mt-16' : ''}`}>
          <PixelTransition
            className="w-full! rounded-[22px]! border border-line"
            aspectRatio="128%"
            gridSize={12}
            pixelColor="#a78bfa"
            pattern="ripple"
            pixelAnimation="pop"
            pixelShape="square"
            animationStepDuration={0.35}
            trigger="hover"
            firstContent={
              <div className="flex h-full flex-col justify-between bg-panel p-5">
                <span className="font-mono text-[11px] tracking-[0.14em] text-ink-dim uppercase">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-[clamp(3.5rem,6vw,5rem)] leading-none font-medium tracking-[-0.06em] text-ink">
                  {initials(member.name)}
                </span>
                <span className="text-sm text-ink-muted">{member.name}</span>
              </div>
            }
            secondContent={
              <div className="flex h-full flex-col justify-end bg-accent-soft p-5 text-btn-ink">
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase opacity-70">{member.role}</span>
                <span className="mt-2 text-2xl leading-tight font-medium tracking-[-0.03em]">{member.name}</span>
              </div>
            }
          />
        </li>
      ))}
    </ul>
  );
}
