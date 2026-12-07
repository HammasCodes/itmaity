import PixelTransition from '@/components/bits/PixelTransition';
import { team } from '@/data/content';

export default function TeamPixels() {
  // Four cards fill the top row. The remaining cards start half a card in,
  // so each one sits in the gap of the row above.
  const colStart = [
    'lg:col-start-1',
    'lg:col-start-3',
    'lg:col-start-5',
    'lg:col-start-7',
    'lg:col-start-2',
    'lg:col-start-4',
    'lg:col-start-6',
  ];

  return (
    <ul className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-8 lg:items-start lg:overflow-visible lg:px-0 lg:pb-0">
      {team.map((member, i) => (
        <li
          key={member.name}
          className={`w-[72vw] max-w-[260px] shrink-0 snap-start lg:w-auto lg:max-w-none lg:col-span-2 ${colStart[i] ?? ''}`}
        >
          <PixelTransition
            className="w-full! rounded-[22px]! border border-line"
            aspectRatio="128%"
            gridSize={12}
            pixelColor="#1456c8"
            pattern="ripple"
            pixelAnimation="pop"
            pixelShape="square"
            animationStepDuration={0.35}
            trigger="hover"
            firstContent={
              <div className="relative h-full w-full overflow-hidden bg-panel">
                <img
                  src={member.photo.src}
                  width={member.photo.width}
                  height={member.photo.height}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-top grayscale transition-[filter] duration-500 hover:grayscale-0"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-[linear-gradient(to_top,rgba(11,11,14,0.80),rgba(11,11,14,0))] p-4 pt-14">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-white/70 uppercase">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-right text-sm font-medium text-white">{member.name}</span>
                </div>
              </div>
            }
            secondContent={
              <div className="relative h-full w-full overflow-hidden bg-panel text-white">
                <img
                  src={member.photo.src}
                  width={member.photo.width}
                  height={member.photo.height}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end bg-[linear-gradient(to_top,rgba(11,11,14,0.85),rgba(11,11,14,0))] p-5 pt-16">
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase opacity-80">{member.role}</span>
                  <span className="mt-2 text-2xl leading-tight font-medium tracking-[-0.03em]">{member.name}</span>
                </div>
              </div>
            }
          />
        </li>
      ))}
    </ul>
  );
}
