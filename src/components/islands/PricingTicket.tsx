import TearTicket from '@/components/bits/TearTicket';

export default function PricingTicket() {
  const go = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex justify-center">
      <TearTicket
        imageAlt=""
        ariaLabel="Get quote. Start a project. Tear to begin."
        scrim
        orientation="horizontal"
        width={520}
        height={210}
        stubSize={168}
        radius={18}
        holes={12}
        holeSize={6}
        notch={3}
        rotate={0}
        tilt
        tiltMax={6}
        parallax={5}
        background="#ffffff"
        borderColor="rgba(11,11,14,0.18)"
        color="#0b0b0e"
        stubBackground="#f4f5f8"
        onTear={go}
        stub={
          <div className="flex h-full flex-col justify-between">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase opacity-60">Get quote</span>
            <div>
              <p className="text-sm font-medium">Start a project</p>
              <p className="mt-1 font-mono text-[10px] opacity-60">Tear to begin</p>
            </div>
          </div>
        }
      >
        <div className="flex h-full flex-col justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase opacity-60">ITMAITY · Pricing</span>
          <div>
            <h3 className="text-2xl leading-tight font-medium tracking-[-0.03em]">
              Clear scope. Fixed quote.
            </h3>
            <p className="mt-2 max-w-[18rem] text-sm leading-relaxed opacity-70">
              Every package is scoped in writing before work starts. Tear the stub to open the enquiry form.
            </p>
          </div>
        </div>
      </TearTicket>
    </div>
  );
}
