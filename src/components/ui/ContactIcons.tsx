/**
 * Vivid, glossy, popping official-style vector icons for Contact & Mobile Dock.
 */

export function WhatsAppIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={`${className} drop-shadow-[0_6px_14px_rgba(37,211,102,0.35)]`} aria-hidden>
      <defs>
        <linearGradient id="wa-bg" x1="24" y1="2" x2="24" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#60FA7E" />
          <stop offset="1" stopColor="#16A34A" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#wa-bg)" />
      <rect x="2.75" y="2.75" width="42.5" height="42.5" rx="12.25" fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.5" />
      <path
        fill="#FFFFFF"
        d="M24 10.5c-7.4 0-13.5 6-13.5 13.4 0 2.6.8 5.1 2.1 7.2L11 37.5l6.6-1.7c2 1.1 4.2 1.6 6.4 1.6 7.4 0 13.5-6 13.5-13.4S31.4 10.5 24 10.5zm0 24.4c-2.1 0-4.1-.6-5.9-1.6l-.4-.2-3.9 1 1-3.8-.3-.4a11 11 0 0 1-1.7-5.9c0-6.1 5-11 11.2-11s11.2 4.9 11.2 11-5 10.9-11.2 10.9z"
      />
      <path
        fill="#FFFFFF"
        d="M30.1 26.8c-.3-.2-2-.9-2.3-1-.3-.1-.5-.2-.8.2-.2.3-.9 1-1.1 1.3-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7.2-.2.3-.4.5-.6.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6-.1-.2-.8-1.9-1.1-2.6-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.6c.2.2 2.4 3.7 5.8 5.2.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4z"
      />
    </svg>
  );
}

export function CallIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={`${className} drop-shadow-[0_6px_14px_rgba(34,197,94,0.35)]`} aria-hidden>
      <defs>
        <linearGradient id="call-bg" x1="24" y1="2" x2="24" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#34D399" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#call-bg)" />
      <rect x="2.75" y="2.75" width="42.5" height="42.5" rx="12.25" fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.5" />
      <path
        fill="#FFFFFF"
        d="M32.8 29.4c-1.7 0-3.3-.3-4.8-.8-.5-.2-1.1 0-1.4.3l-2.2 2.2c-4-2-7.2-5.2-9.2-9.2l2.2-2.2c.4-.4.5-1 .3-1.5-.5-1.5-.8-3.1-.8-4.8 0-.8-.7-1.4-1.4-1.4H11c-.8 0-1.5.7-1.5 1.5 0 11.9 9.6 21.5 21.5 21.5.8 0 1.5-.7 1.5-1.5v-4.5c0-.8-.7-1.4-1.5-1.4z"
      />
    </svg>
  );
}

export function MailIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={`${className} drop-shadow-[0_6px_14px_rgba(234,67,53,0.3)]`} aria-hidden>
      <rect x="2" y="2" width="44" height="44" rx="13" fill="#FFFFFF" />
      <rect x="2.5" y="2.5" width="43" height="43" rx="12.5" fill="none" stroke="#E2E8F0" strokeWidth="1" />
      <path fill="#4285F4" d="M10.5 34.5h4.5V22.8l-6.5-4.9v14.6c0 1.1.9 2 2 2z" />
      <path fill="#34A853" d="M33 34.5h4.5c1.1 0 2-.9 2-2V17.9l-6.5 4.9v11.7z" />
      <path fill="#FBBC04" d="M33 15.2v7.6l6.5-4.9v-1.7c0-2.5-2.8-3.9-4.8-2.4L33 15.2z" />
      <path fill="#EA4335" d="M15 22.8v-7.6l9 6.8 9-6.8v7.6l-9 6.8-9-6.8z" />
      <path fill="#C5221F" d="M8.5 16.2v1.7l6.5 4.9v-7.6l-1.7-1.4c-2-1.5-4.8-.1-4.8 2.4z" />
    </svg>
  );
}

export function WebsiteIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={`${className} drop-shadow-[0_6px_14px_rgba(56,189,248,0.35)]`} aria-hidden>
      <defs>
        <linearGradient id="web-bg" x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#38BDF8" />
          <stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#web-bg)" />
      <rect x="2.75" y="2.75" width="42.5" height="42.5" rx="12.25" fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.5" />
      <g fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="24" cy="24" r="12" />
        <ellipse cx="24" cy="24" rx="5.5" ry="12" />
        <path d="M12.5 20h23M12.5 28h23" />
      </g>
    </svg>
  );
}

export function AddressIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={`${className} drop-shadow-[0_6px_14px_rgba(239,68,68,0.35)]`} aria-hidden>
      <defs>
        <linearGradient id="pin-bg" x1="24" y1="2" x2="24" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FB7185" />
          <stop offset="1" stopColor="#E11D48" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#pin-bg)" />
      <rect x="2.75" y="2.75" width="42.5" height="42.5" rx="12.25" fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.5" />
      <path
        fill="#FFFFFF"
        d="M24 11c-5.5 0-10 4.4-10 9.9 0 7.1 8.8 15.2 9.2 15.6.5.4 1.2.4 1.6 0 .4-.4 9.2-8.5 9.2-15.6C34 15.4 29.5 11 24 11zm0 13.5a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2z"
      />
    </svg>
  );
}
