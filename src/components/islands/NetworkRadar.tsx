import Radar from '@/components/bits/Radar';
import { networking } from '@/data/content';

export default function NetworkRadar() {
  return (
    <Radar
      color="#a78bfa"
      speed={0.7}
      trail={0.3}
      ringCount={5}
      spokeCount={12}
      targets={networking.locations.length}
      clutter={0.15}
      glow={0.35}
      gridOpacity={0.55}
      grain={0}
    />
  );
}
