/**
 * Минималистичные монохромные SVG-логотипы платёжных систем под тёмную тему
 * с точными пропорциями (viewBox + preserveAspectRatio + shrink-0, без искажений).
 */

export function MirLogo({ className = 'h-4 w-auto shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 20"
      width="60"
      height="20"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-label="МИР"
      className={className}
    >
      <text
        x="30"
        y="14.5"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Manrope, system-ui, sans-serif"
        fontSize="13.5"
        fontWeight="800"
        letterSpacing="0.08em"
      >
        МИР
      </text>
      <path
        d="M42.5 3.6c3.2 0 6.2 1.1 7.6 3.2h-8.2c-1.5 0-2.5-.9-2.9-2.2 1.1-.6 2.3-1 3.5-1Z"
        fill="currentColor"
        fillOpacity="0.65"
      />
    </svg>
  );
}

export function VisaLogo({ className = 'h-4 w-auto shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 54 20"
      width="54"
      height="20"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-label="Visa"
      className={className}
    >
      <text
        x="27"
        y="15"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Manrope, system-ui, sans-serif"
        fontSize="14.5"
        fontWeight="800"
        fontStyle="italic"
        letterSpacing="0.04em"
      >
        VISA
      </text>
    </svg>
  );
}

export function MastercardLogo({ className = 'h-5 w-auto shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 22"
      width="36"
      height="22"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-label="Mastercard"
      className={className}
    >
      <circle cx="13" cy="11" r="8" fill="currentColor" fillOpacity="0.9" />
      <circle cx="23" cy="11" r="8" fill="currentColor" fillOpacity="0.45" />
      <path
        d="M18 4.8a8 8 0 0 1 0 12.4 8 8 0 0 1 0-12.4Z"
        fill="currentColor"
        fillOpacity="0.7"
      />
    </svg>
  );
}

export function SberPayLogo({ className = 'h-5 w-auto shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 92 24"
      width="92"
      height="24"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-label="СберPay"
      className={className}
    >
      <circle
        cx="12"
        cy="12"
        r="8.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeOpacity="0.92"
      />
      <path
        d="m8.2 11.8 2.8 2.5 5.6-5.4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="26"
        y="16.5"
        fill="currentColor"
        fontFamily="Manrope, system-ui, sans-serif"
        fontSize="13.5"
        fontWeight="700"
        letterSpacing="-0.01em"
      >
        СберPay
      </text>
    </svg>
  );
}

export function SbpLogo({ className = 'h-5 w-auto shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 70 24"
      width="70"
      height="24"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-label="СБП"
      className={className}
    >
      <g fill="currentColor">
        <polygon points="4,5.5 11.2,12 4,18.5" fillOpacity="0.95" />
        <polygon points="4,5.5 14,9.8 11.2,12" fillOpacity="0.58" />
        <polygon points="4,18.5 14,14.2 11.2,12" fillOpacity="0.42" />
        <polygon points="14,9.8 19.6,12 14,14.2 11.2,12" fillOpacity="0.82" />
        <polygon points="14,2.8 19.6,12 14,9.8" fillOpacity="0.34" />
        <polygon points="14,21.2 19.6,12 14,14.2" fillOpacity="0.68" />
      </g>
      <text
        x="26"
        y="16.6"
        fill="currentColor"
        fontFamily="Manrope, system-ui, sans-serif"
        fontSize="13.5"
        fontWeight="800"
        letterSpacing="0.06em"
      >
        СБП
      </text>
    </svg>
  );
}

export function CardSchemeLogos() {
  return (
    <div className="inline-flex items-center gap-1.5 shrink-0">
      <span className="inline-flex items-center justify-center h-6 px-2 rounded-md bg-white/[0.06] border border-white/[0.1] text-[#e7ddd2] shrink-0">
        <MirLogo className="h-3.5 w-auto shrink-0" />
      </span>
      <span className="inline-flex items-center justify-center h-6 px-2 rounded-md bg-white/[0.06] border border-white/[0.1] text-[#e7ddd2] shrink-0">
        <VisaLogo className="h-3.5 w-auto shrink-0" />
      </span>
      <span className="inline-flex items-center justify-center h-6 px-1.5 rounded-md bg-white/[0.06] border border-white/[0.1] text-[#e7ddd2] shrink-0">
        <MastercardLogo className="h-4 w-auto shrink-0" />
      </span>
    </div>
  );
}

/** Единые геометрические монохромные/сдержанные 24x24 SVG-логотипы банков для СБП */
export function SberBankIcon({ className = 'w-6 h-6 shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9.5" stroke="#21A038" strokeOpacity="0.92" strokeWidth="1.9" />
      <path
        d="m8.1 12.1 2.7 2.4 5.6-5.2"
        stroke="#21A038"
        strokeOpacity="0.95"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TBankIcon({ className = 'w-6 h-6 shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 4.5h14v7.7c0 3.7-2.6 6.8-7 8.3-4.4-1.5-7-4.6-7-8.3V4.5Z"
        stroke="#E4C14F"
        strokeOpacity="0.95"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="#E4C14F"
        fillOpacity="0.14"
      />
      <path
        d="M8.5 8.5h7M12 8.5v7.2"
        stroke="#F4EFE6"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AlfaBankIcon({ className = 'w-6 h-6 shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 4.2 6.8 16h2.3l1.1-2.6h3.6l1.1 2.6h2.3L12 4.2Zm-1.1 7.2L12 8.7l1.1 2.7h-2.2Z"
        fill="#EF3124"
        fillOpacity="0.95"
      />
      <rect x="6" y="18.2" width="12" height="2" rx="1" fill="#EF3124" fillOpacity="0.9" />
    </svg>
  );
}

export function VtbBankIcon({ className = 'w-6 h-6 shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className={className}
    >
      <path d="M5.6 7h14l-.9 2.5h-14L5.6 7Z" fill="#4B8BFF" fillOpacity="0.95" />
      <path d="M4.8 10.8h14l-.9 2.5h-14l.9-2.5Z" fill="#4B8BFF" fillOpacity="0.78" />
      <path d="M4 14.6h14l-.9 2.5H3.1L4 14.6Z" fill="#4B8BFF" fillOpacity="0.62" />
    </svg>
  );
}

export function BankIcon({
  bankId,
  className = 'w-6 h-6 shrink-0',
}: {
  bankId: 'sber' | 'tbank' | 'alfa' | 'vtb';
  className?: string;
}) {
  if (bankId === 'sber') return <SberBankIcon className={className} />;
  if (bankId === 'tbank') return <TBankIcon className={className} />;
  if (bankId === 'alfa') return <AlfaBankIcon className={className} />;
  return <VtbBankIcon className={className} />;
}

