import DotGrid from '@/components/bits/DotGrid';

export default function ContactField() {
  return (
    <DotGrid
      dotSize={3}
      gap={22}
      baseColor="#c9cdd6"
      activeColor="#1456c8"
      proximity={130}
      swell={0.7}
      glow={0}
      shockRadius={260}
      shockStrength={4}
    />
  );
}
