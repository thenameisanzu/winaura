/**
 * Official-style, colorful brand logos for all tools & platforms on the Expertise page.
 */
export function TechLogo({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  switch (name) {
    case "WordPress":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <circle cx="16" cy="16" r="15" fill="#21759B" />
          <path
            fill="#FFFFFF"
            d="M5.4 16c0 4.2 2.4 7.8 6 9.6L6.3 11.7A10.6 10.6 0 0 0 5.4 16zm17.8-.5c0-1.3-.5-2.2-.9-2.9-.5-.9-1-1.6-1-2.5 0-1 .7-1.9 1.8-1.9h.1A10.6 10.6 0 0 0 7.4 10c.5 0 1 0 1.4 0 1.2 0 3-.1 3-.1.6 0 .7.8.1.9 0 0-.6.1-1.3.1l4.1 12.2 2.5-7.4-1.8-4.8c-.6 0-1.2-.1-1.2-.1-.6 0-.5-.9.1-.9 0 0 1.8.1 2.9.1 1.2 0 3-.1 3-.1.6 0 .7.8.1.9 0 0-.6.1-1.3.1l4.1 12.1 1.1-3.8c.5-1.6.9-2.7.9-3.7zm-7 1.5l-3.4 9.8a10.6 10.6 0 0 0 6.5-.2l-.1-.2-3-9.4zm9.1-5.9c0 .4.1.8.1 1.2 0 1.2-.2 2.5-.9 4.2l-3.5 10.2A10.6 10.6 0 0 0 25.3 11.1z"
          />
        </svg>
      );

    case "HTML5, CSS3 and JavaScript":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#E34F26" />
          <path fill="#FFFFFF" d="M8 7h16l-1.5 15.8L16 25l-6.5-2.2L8 7zm3.4 3.4l.4 4.2h6.8l-.2 2.6-2.4.7-2.4-.7-.1-1.6h-2.5l.3 3.6 4.7 1.4 4.7-1.4.6-6.8H14l-.2-2h7.6l.2-2.2H11.4z" />
          <circle cx="25" cy="25" r="6" fill="#F7DF1E" />
          <text x="25" y="27.3" textAnchor="middle" fontSize="7" fontWeight="800" fill="#111827" fontFamily="sans-serif">JS</text>
        </svg>
      );

    case "React.js and Next.js":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#0B1220" />
          <circle cx="16" cy="16" r="2.2" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.4">
            <ellipse cx="16" cy="16" rx="10.5" ry="4.2" />
            <ellipse cx="16" cy="16" rx="10.5" ry="4.2" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="10.5" ry="4.2" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );

    case "PHP and MySQL":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#4F5B93" />
          <text x="16" y="19.5" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif">PHP</text>
        </svg>
      );

    case "Shopify":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#95BF47" />
          <path
            fill="#FFFFFF"
            d="M21.8 9.2c0-.2-.2-.3-.4-.3h-1.8c-.3-1.4-1.3-2.4-2.6-2.4-.2 0-.4 0-.6.1-.4-.5-.9-.8-1.5-.8-1.5 0-2.6 1.8-3 3.4l-2 .6c-.5.2-.5.2-.6.7L7.5 24l12 2.2 4.8-1.2-2.5-15.8zM16.5 8.1c.6.2 1 .8 1.2 1.6l-2.8.9c.3-1.2.9-2.2 1.6-2.5z"
          />
          <text x="14.5" y="20.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#5E8E3E" fontFamily="sans-serif">S</text>
        </svg>
      );

    case "Webflow":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#146EF5" />
          <path
            fill="#FFFFFF"
            d="M24.8 10.5l-3.6 11h-3.4l-1.5-5.6-2.1 5.6h-3.4L7.2 10.5h3.5l1.9 6.6 2.2-6.6h3l1.7 6.5 2-6.5h3.3z"
          />
        </svg>
      );

    case "Vercel":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#111827" stroke="#ffffff" strokeOpacity="0.2" />
          <polygon points="16,8 25,23 7,23" fill="#FFFFFF" />
        </svg>
      );

    case "OpenAI ChatGPT":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#10A37F" />
          <g fill="none" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="16" cy="16" r="4" />
            <path d="M16 7.5a4.5 4.5 0 0 1 4.2 3M23.4 11.8a4.5 4.5 0 0 1-.5 5.2M23.4 20.2a4.5 4.5 0 0 1-4.8 2.2M16 24.5a4.5 4.5 0 0 1-4.2-3M8.6 20.2a4.5 4.5 0 0 1 .5-5.2M8.6 11.8a4.5 4.5 0 0 1 4.8-2.2" />
          </g>
        </svg>
      );

    case "Google Gemini":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <defs>
            <linearGradient id="gem-g" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="50%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#FFFFFF" />
          <path
            fill="url(#gem-g)"
            d="M16 5c.6 5.8 5.2 10.4 11 11-5.8.6-10.4 5.2-11 11-.6-5.8-5.2-10.4-11-11 5.8-.6 10.4-5.2 11-11z"
          />
        </svg>
      );

    case "Claude":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#D97757" />
          <g stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round">
            <line x1="16" y1="6.5" x2="16" y2="25.5" />
            <line x1="6.5" y1="16" x2="25.5" y2="16" />
            <line x1="9.3" y1="9.3" x2="22.7" y2="22.7" />
            <line x1="22.7" y1="9.3" x2="9.3" y2="22.7" />
          </g>
        </svg>
      );

    case "Microsoft Copilot":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <defs>
            <linearGradient id="cop-g" x1="4" y1="6" x2="28" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#F8FAFC" />
          <path fill="url(#cop-g)" d="M9 12c0-2.5 2-4.5 4.5-4.5h5c2.5 0 4.5 2 4.5 4.5v8c0 2.5-2 4.5-4.5 4.5h-5C11 24.5 9 22.5 9 20v-8z" />
          <circle cx="13.2" cy="16" r="1.8" fill="#FFFFFF" />
          <circle cx="18.8" cy="16" r="1.8" fill="#FFFFFF" />
        </svg>
      );

    case "AI-powered automation tools":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <defs>
            <linearGradient id="auto-g" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="url(#auto-g)" />
          <path fill="#FFFFFF" d="M17.5 6.5L9.5 17.5h6l-1 8 8-11h-6l1-8z" />
        </svg>
      );

    case "Google Ads":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#FFFFFF" />
          <path d="M18.2 7.5l6.3 11a3 3 0 1 1-5.2 3l-6.3-11a3 3 0 1 1 5.2-3z" fill="#4285F4" />
          <path d="M13.8 7.5L7.5 18.5a3 3 0 1 0 5.2 3l6.3-11a3 3 0 1 0-5.2-3z" fill="#FBBC04" />
          <circle cx="10.1" cy="20" r="3" fill="#34A853" />
        </svg>
      );

    case "Meta Ads":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#0081FB" />
          <path
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            d="M11 21c-2.8 0-4.5-2.2-4.5-4.8 0-3 2-5.2 4.6-5.2 2.4 0 3.9 2.2 4.9 4.2 1-2 2.5-4.2 4.9-4.2 2.6 0 4.6 2.2 4.6 5.2 0 2.6-1.7 4.8-4.5 4.8-2.3 0-3.8-1.7-5-4-1.2 2.3-2.7 4-5 4z"
          />
        </svg>
      );

    case "Google Analytics 4":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#FFFFFF" />
          <rect x="20" y="7" width="4.5" height="18" rx="2.25" fill="#F9AB00" />
          <rect x="13.8" y="12.5" width="4.5" height="12.5" rx="2.25" fill="#E37400" />
          <circle cx="9.8" cy="22.8" r="2.3" fill="#E37400" />
        </svg>
      );

    case "Google Tag Manager":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#FFFFFF" />
          <path fill="#8AB4F8" d="M16 6l8.5 8.5-3.2 3.2L12.8 9.2z" />
          <path fill="#4285F4" d="M16 6L7.5 14.5l8.5 8.5 3.2-3.2-5.3-5.3L19.2 9.2z" />
          <circle cx="16" cy="23" r="2.5" fill="#246FDB" />
        </svg>
      );

    case "Google Search Console":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#FFFFFF" />
          <circle cx="14.5" cy="14.5" r="6" fill="none" stroke="#4285F4" strokeWidth="2.5" />
          <line x1="19" y1="19" x2="24" y2="24" stroke="#34A853" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="14.5" cy="14.5" r="2" fill="#FBBC04" />
        </svg>
      );

    case "Adobe Photoshop":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#001E36" />
          <text x="16" y="20.5" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#31A8FF" fontFamily="sans-serif">Ps</text>
        </svg>
      );

    case "Adobe Illustrator":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#330000" />
          <text x="16" y="20.5" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#FF9A00" fontFamily="sans-serif">Ai</text>
        </svg>
      );

    case "Canva":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <defs>
            <linearGradient id="canva-g" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="16" cy="16" r="15" fill="url(#canva-g)" />
          <text x="16" y="20.5" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif">C</text>
        </svg>
      );

    case "Adobe InDesign":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#49021F" />
          <text x="16" y="20.5" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#FF3366" fontFamily="sans-serif">Id</text>
        </svg>
      );

    case "Microsoft Word":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#185ABD" />
          <text x="16" y="20.5" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif">W</text>
        </svg>
      );

    case "Amazon Kindle Direct Publishing (KDP)":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="1" y="1" width="30" height="30" rx="8" fill="#232F3E" />
          <path fill="#FF9900" d="M8 20.5c4.5 3.2 11.5 3.2 16 0 .4-.3.8.2.4.6-4.8 4-12 4-16.8 0-.4-.4 0-.9.4-.6z" />
          <text x="16" y="16.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif">KDP</text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <circle cx="16" cy="16" r="14" fill="#38BDF8" />
        </svg>
      );
  }
}
