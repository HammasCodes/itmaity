import { useEffect, useState } from 'react';
import DriftWall from '@/components/bits/DriftWall';
import { portfolioWeb, portfolioApps } from '@/data/content';
import type { WorkShots } from './workShots';

export default function WorkWall({ shots }: { shots: WorkShots }) {
  // Client-only render: the wall is decorative (aria-hidden) and only takes
  // its 3D shape once DriftWall measures it, so server-rendering its ~100 KB
  // of cloned tiles bought nothing but page weight. The island hydrates well
  // before it scrolls into view (see OurWork.astro), so it is built unseen.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const items = [...portfolioWeb, ...portfolioApps]
    .filter((p) => shots[p.slug])
    .map((p) => ({ image: shots[p.slug].wall, title: p.name }));

  return (
    <div aria-hidden="true" data-cursor="Explore" className="h-full w-full">
      {mounted && <DriftWall
        items={items}
        columns={6}
        tileWidth={300}
        tileHeight={188}
        gap={22}
        radius={14}
        tilt={20}
        turn={-14}
        roll={0}
        depth={150}
        speed={26}
        variance={0.5}
        parallax={0.7}
        lift={60}
        fade={0}
        dim={0.45}
        grayscale
        overlayColor="#050507"
      />}
    </div>
  );
}
