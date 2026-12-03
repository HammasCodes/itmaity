import Magnet from '@/components/bits/Magnet';

interface Props {
  href: string;
  label: string;
  external?: boolean;
  variant?: 'solid' | 'outline';
}

export default function MagneticLink({ href, label, external = false, variant = 'solid' }: Props) {
  const tone =
    variant === 'solid'
      ? 'bg-white-btn text-btn-ink hover:opacity-90'
      : 'border border-line-strong text-ink hover:border-white-btn';

  return (
    <Magnet padding={90} magnetStrength={2.6} maxOffset={22}>
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={`inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-medium transition-colors duration-300 ${tone}`}
      >
        {label}
        <svg className="h-[10px] w-[12px]" viewBox="0 0 12 10" fill="none" aria-hidden="true">
          <path
            d="M0.8 5h10M7.1 1.4 10.9 5l-3.8 3.6"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </Magnet>
  );
}
