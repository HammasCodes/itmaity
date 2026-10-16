import ScrollVelocity from '@/components/bits/ScrollVelocity';
import { techStack } from '@/data/content';

const half = Math.ceil(techStack.length / 2);
const rowA = techStack.slice(0, half);
const rowB = techStack.slice(half);

function Row({ items, outline }: { items: string[]; outline?: boolean }) {
  return (
    <span className={`inline-flex items-center ${outline ? 'text-outline' : 'text-ink'}`}>
      {items.map((name) => (
        <span key={name} className="inline-flex items-center">
          <span className="px-[0.35em]">{name}</span>
          <span aria-hidden="true" className="mx-[0.25em] inline-block h-[0.14em] w-[0.14em] rounded-full bg-accent-soft" />
        </span>
      ))}
    </span>
  );
}

export default function TechVelocity() {
  return (
    <div aria-label={`Technologies we build with: ${techStack.join(', ')}`} role="img">
      <ScrollVelocity
        texts={[<Row items={rowA} />, <Row items={rowB} outline />]}
        velocity={38}
        numCopies={4}
        damping={50}
        stiffness={400}
        parallaxClassName="py-1"
        scrollerClassName="text-[clamp(2.8rem,8.5vw,7.5rem)] leading-[1.08] font-medium tracking-[-0.045em]"
      />
    </div>
  );
}
