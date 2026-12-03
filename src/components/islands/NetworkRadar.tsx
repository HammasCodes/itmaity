import Radar from '@/components/bits/Radar';
import { networking } from '@/data/content';

export default function NetworkRadar() {
  return (
    <Radar
      color="#1456c8"
      lightMode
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
