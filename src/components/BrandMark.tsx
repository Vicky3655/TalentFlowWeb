interface BrandMarkProps {
  className?: string;
}

const BRAND_LOGO_URL = `${import.meta.env.BASE_URL}assets/aistudio/icons8-bookmark-48_6c9a3b7e.png`;

export function BrandMark({ className = '' }: BrandMarkProps) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap ${className}`}>
      <span
        role="img"
        aria-label="TalentFlow logo"
        className="block h-6 w-6 shrink-0 bg-[var(--action-primary)]"
        style={{
          maskImage: `url('${BRAND_LOGO_URL}')`,
          WebkitMaskImage: `url('${BRAND_LOGO_URL}')`,
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskPosition: 'center',
          WebkitMaskPosition: 'center',
        }}
      />
      <span className="text-lg font-bold leading-7 tracking-[-0.02em] text-[var(--action-primary)]">
        TalentFlow
      </span>
    </span>
  );
}
export function GoogleMeetMark({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M13.5 12L17 8V16L13.5 12Z" fill="#00832D" />
      <path d="M17 8L21.2 4.6C21.6 4.3 22.2 4.6 22.2 5.1V18.9C22.2 19.4 21.6 19.7 21.2 19.4L17 16V8Z" fill="#00AC47" />
      <path d="M13.5 12L17 16V18.2C17 19.2 16.2 20 15.2 20H7.5V15.5H13.5V12Z" fill="#0066DA" />
      <path d="M2 15.5H7.5V20H4.5C3.1 20 2 18.9 2 17.5V15.5Z" fill="#00AC47" />
      <path d="M2 8.5H7.5V15.5H2V8.5Z" fill="#FFBA00" />
      <path d="M7.5 4H15.2C16.2 4 17 4.8 17 5.8V8L13.5 12V8.5H7.5V4Z" fill="#00AC47" />
      <path d="M7.5 4V8.5H2L7.5 4Z" fill="#EA4335" />
    </svg>
  );
}
