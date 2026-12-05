import { useRef, useState } from 'react';
import SlideCommit from '@/components/bits/SlideCommit';
import HoldButton from '@/components/bits/HoldButton';
import LatticeLoader from '@/components/bits/LatticeLoader';
import CodeSlots from '@/components/bits/CodeSlots';

type Status = 'working' | 'done' | 'error';

export default function ContactCommit() {
  const [status, setStatus] = useState<Status>('working');
  const [code, setCode] = useState<string>('');
  const ref = useRef<number | null>(null);

  const send = async () => {
    const form = document.getElementById('contact-form') as HTMLFormElement | null;
    const data = form ? new FormData(form) : null;
    const target = form?.dataset.toEmail ?? 'support@itmaity.com';
    const subject = String(data?.get('subject') || 'Project enquiry');
    const body = [
      `Name: ${data?.get('first-name') ?? ''} ${data?.get('last-name') ?? ''}`,
      `Email: ${data?.get('email') ?? ''}`,
      '',
      String(data?.get('message') ?? ''),
    ].join('\n');

    // Reference code is derived from the message so the same enquiry always
    // gets the same code — no backend, nothing to store.
    let h = 0;
    for (const ch of `${subject}${body}`) h = (Math.imul(h, 31) + ch.charCodeAt(0)) | 0;
    const digits = String(Math.abs(h) % 1000000).padStart(6, '0');
    setCode(digits);

    if (ref.current) window.clearTimeout(ref.current);
    ref.current = window.setTimeout(() => {
      window.location.href = `mailto:${target}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('done');
    }, 900);
  };

  return (
    <div className="mt-8 space-y-5 rounded-2xl border border-line bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-ink">Send the enquiry</p>
          <p className="mt-1 text-xs text-ink-dim">Slide to open your mail app with everything prefilled.</p>
        </div>
        <LatticeLoader
          status={status}
          label="Preparing"
          doneLabel="Opened in"
          errorLabel="Failed after"
          pattern="orbit"
          grid={3}
          shape="round"
          color="#1456c8"
          doneColor="#1456c8"
          cellSize={5}
          gap={2}
          fontSize={12}
          step={90}
          showTimer={false}
          elapsed={undefined}
          style={{}}
        />
      </div>

      <SlideCommit
        label="Slide to send"
        doneLabel="Mail app opened"
        errorLabel="Could not open mail app"
        onConfirm={send}
        onDone={() => {}}
        onError={() => {}}
        trackColor="#e8eaf0"
        handleColor="#1456c8"
        successColor="#1456c8"
        dangerColor="#e5484d"
        width={300}
        height={54}
        radius={27}
        icon={null}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <div>
          <p className="text-sm font-medium text-ink">Your reference code</p>
          <p className="mt-1 text-xs text-ink-dim">Quote this when you follow up.</p>
        </div>
        <CodeSlots
          length={6}
          value={code}
          status="idle"
          disabled
          caret={false}
          accentColor="#1456c8"
          inkColor="#1456c8"
          slotColor="#f4f5f8"
          digitColor="#ffffff"
          slotSize={34}
          gap={6}
          radius={9}
          onChange={() => {}}
          onComplete={() => {}}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <div>
          <p className="text-sm font-medium text-ink">Or confirm directly</p>
          <p className="mt-1 text-xs text-ink-dim">Hold to open WhatsApp with the same message.</p>
        </div>
        <HoldButton
          doneLabel="Opening"
          backgroundColor="#0b0b0e"
          fillColor="#1456c8"
          textColor="#ffffff"
          fillTextColor="#ffffff"
          size="sm"
          radius={12}
          holdTime={1100}
          glow={false}
          onHold={() => {
            const form = document.getElementById('contact-form') as HTMLFormElement | null;
            const data = form ? new FormData(form) : null;
            const text = [
              `Hi, I'm ${data?.get('first-name') ?? ''} ${data?.get('last-name') ?? ''}.`,
              String(data?.get('message') ?? ''),
            ].join(' ');
            window.open(`https://wa.me/918759027112?text=${encodeURIComponent(text.trim())}`, '_blank', 'noopener');
          }}
          onTap={() => {}}
        >
          Hold to send
        </HoldButton>
      </div>
    </div>
  );
}
