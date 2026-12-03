import SlingButton from '@/components/bits/SlingButton';

export default function ContactSling() {
  const send = () => {
    const form = document.getElementById('contact-form') as HTMLFormElement | null;
    if (form) form.requestSubmit();
    else window.location.href = 'mailto:support@itmaity.com';
  };

  return (
    <div className="mt-6 flex items-center gap-4">
      <SlingButton
        onSend={send}
        padColor="#1456c8"
        iconColor="#ffffff"
        accentColor="#1456c8"
        wellColor="#e8eaf0"
        bandColor="#9aa4b8"
        size={52}
        strokeWidth={3}
        armAt={44}
        maxPull={140}
        particles={12}
        flight={100}
        ariaLabel="Send enquiry"
      >
        Send
      </SlingButton>
      <p className="text-xs leading-relaxed text-ink-dim">
        Pull the pad and release to send — same as pressing Submit.
      </p>
    </div>
  );
}
