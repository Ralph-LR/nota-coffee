/**
 * Минималистичные монохромные SVG-логотипы платёжных систем под тёмную тему:
 * МИР, Visa, Mastercard, СберPay, СБП.
 */

export function MirLogo({ className = 'h-3.5 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 54 16"
      fill="none"
      aria-label="МИР"
      className={className}
    >
      <path
        d="M2 14V2h3.1l3.7 7.6L12.5 2h3.1v12h-2.8V6.7l-3 6h-2l-3-6V14H2Z"
        fill="currentColor"
      />
      <path
        d="M19.5 14V2h2.8v7.6L28.4 2h2.9v12h-2.8V6.4L22.4 14h-2.9Z"
        fill="currentColor"
      />
      <path
        d="M35.4 14V2h6.8c2.7 0 4.4 1.5 4.4 3.9 0 2.4-1.7 3.9-4.4 3.9h-4V14h-2.8Zm2.8-6.6h3.7c1.2 0 1.9-.6 1.9-1.5 0-.9-.7-1.5-1.9-1.5h-3.7v3Z"
        fill="currentColor"
      />
      <path
        d="M47 2.2c2.2 0 4.1.6 5.2 2h-5.6c-.9 0-1.6-.6-1.9-1.4A6.2 6.2 0 0 1 47 2.2Z"
        fill="currentColor"
        opacity="0.55"
      />
    </svg>
  );
}

export function VisaLogo({ className = 'h-3.5 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 46 16" fill="none" aria-label="Visa" className={className}>
      <path
        d="M17.8 2.2 14.5 13.8h-2.8L15 2.2h2.8Zm11.7 7.5c0-1.9-2.5-2-2.5-2.9 0-.3.3-.6.9-.7.3 0 1.1-.1 2.1.4l.4-1.8a5.4 5.4 0 0 0-2-.4c-2.1 0-3.6 1.1-3.6 2.8 0 1.2 1.1 1.9 1.9 2.3.8.4 1.1.7 1.1 1 0 .6-.7.8-1.3.8-1.1 0-1.7-.3-2.2-.5l-.4 1.9c.5.2 1.4.4 2.4.4 2.3 0 3.7-1.1 3.7-2.9Zm6.7 4.1h2.4L36.5 2.2h-2.2c-.5 0-.9.3-1.1.7l-3.9 10.9h2.5l.5-1.4h3l.3 1.4Zm-2.7-3.4 1.3-3.5.7 3.5h-2ZM13 2.2 8.7 13.8H6L3.9 4.5c-.1-.5-.2-.7-.6-.9A9 9 0 0 0 1 2.8l.1-.6h4.5c.6 0 1.1.4 1.2 1l1.1 5.9 2.7-6.9H13Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function MastercardLogo({ className = 'h-4 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 18" fill="none" aria-label="Mastercard" className={className}>
      <circle cx="11" cy="9" r="7" fill="currentColor" fillOpacity="0.88" />
      <circle cx="19" cy="9" r="7" fill="currentColor" fillOpacity="0.42" />
      <path
        d="M15 3.2a7 7 0 0 1 0 11.6 7 7 0 0 1 0-11.6Z"
        fill="currentColor"
        fillOpacity="0.65"
      />
    </svg>
  );
}

export function SberPayLogo({ className = 'h-4 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 18" fill="none" aria-label="СберPay" className={className}>
      <circle
        cx="9"
        cy="9"
        r="7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeOpacity="0.9"
      />
      <path
        d="m6.1 8.8 2.1 1.8 4.4-4.2"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="20"
        y="13"
        fill="currentColor"
        fontFamily="Manrope, sans-serif"
        fontSize="11.5"
        fontWeight="700"
        letterSpacing="-0.02em"
      >
        СберPay
      </text>
    </svg>
  );
}

export function SbpLogo({ className = 'h-4 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 18" fill="none" aria-label="СБП" className={className}>
      <g fill="currentColor">
        <path d="M3 3.2 8.2 9 3 14.8V3.2Z" fillOpacity="0.95" />
        <path d="M3 3.2 10.6 7l-2.4 2L3 3.2Z" fillOpacity="0.6" />
        <path d="M3 14.8 8.2 9l2.4 2L3 14.8Z" fillOpacity="0.45" />
        <path d="M10.6 7 15.2 9l-4.6 2-2.4-2 2.4-2Z" fillOpacity="0.82" />
        <path d="M10.6 1 15.2 9 10.6 7V1Z" fillOpacity="0.35" />
        <path d="M10.6 17 15.2 9l-4.6 2v6Z" fillOpacity="0.68" />
      </g>
      <text
        x="21"
        y="13"
        fill="currentColor"
        fontFamily="Manrope, sans-serif"
        fontSize="12"
        fontWeight="700"
        letterSpacing="0.06em"
      >
        СБП
      </text>
    </svg>
  );
}

export function CardSchemeLogos() {
  return (
    <div className="flex items-center gap-2 shrink-0">
      <span className="inline-flex items-center justify-center h-6 px-2 rounded-md bg-white/[0.06] border border-white/[0.1]">
        <MirLogo className="h-2.5 w-auto" />
      </span>
      <span className="inline-flex items-center justify-center h-6 px-2 rounded-md bg-white/[0.06] border border-white/[0.1]">
        <VisaLogo className="h-2.5 w-auto" />
      </span>
      <span className="inline-flex items-center justify-center h-6 px-1.5 rounded-md bg-white/[0.06] border border-white/[0.1]">
        <MastercardLogo className="h-3.5 w-auto" />
      </span>
    </div>
  );
}
