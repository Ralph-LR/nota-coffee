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
