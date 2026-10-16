import DotGrid from '@/components/bits/DotGrid';

export default function ContactField() {
  return (
    <DotGrid
      dotSize={3}
      gap={22}
      baseColor="#26262e"
      activeColor="#a78bfa"
      proximity={130}
      swell={0.7}
      glow={0}
      shockRadius={260}
      shockStrength={4}
    />
  );
}
