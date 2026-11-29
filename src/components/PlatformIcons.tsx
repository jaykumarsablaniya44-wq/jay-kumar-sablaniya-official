import type { PlatformId, SocialPlatformId } from '../data/artistConfig';

interface IconProps {
  className?: string;
}

export function PlatformIcon({ id, className = 'w-5 h-5' }: { id: PlatformId } & IconProps) {
  switch (id) {
    case 'spotify':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.58 14.42a.62.62 0 0 1-.85.2c-2.34-1.43-5.29-1.75-8.76-.96a.62.62 0 1 1-.27-1.22c3.8-.87 7.06-.49 9.68 1.11.29.18.38.57.2.87Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.68-1.65-6.77-2.12-9.94-1.16a.78.78 0 0 1-.45-1.49c3.62-1.1 8.12-.57 11.2 1.32.37.23.48.71.26 1.07Zm.1-2.83C14.7 8.97 9.4 8.8 6.33 9.73a.93.93 0 1 1-.54-1.78c3.52-1.07 9.37-.86 13.07 1.34a.93.93 0 0 1-.96 1.58Z" />
        </svg>
      );
    case 'youtubeMusic':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 15.5a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11Zm0-9.7a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 0 0 0-8.4Zm-1.4 6.1V10.1l3.4 1.9-3.4 1.9Z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.26 5 12 5 12 5s-6.26 0-7.82.42A2.5 2.5 0 0 0 2.42 7.19C2 8.76 2 12 2 12s0 3.24.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.74 19 12 19 12 19s6.26 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.24 22 12 22 12s0-3.24-.42-4.81ZM10 15V9l5.2 3-5.2 3Z" />
        </svg>
      );
    case 'appleMusic':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M17.5 3.2 9.2 5.04A1.5 1.5 0 0 0 8 6.5v9.12a3.35 3.35 0 0 0-1.6-.4c-1.88 0-3.4 1.3-3.4 2.9s1.52 2.9 3.4 2.9 3.4-1.3 3.4-2.9V9.26l6.7-1.48v5.84a3.35 3.35 0 0 0-1.6-.4c-1.88 0-3.4 1.3-3.4 2.9s1.52 2.9 3.4 2.9 3.4-1.3 3.4-2.9V4.67a1.5 1.5 0 0 0-1.8-1.47Z" />
        </svg>
      );
    case 'jioSaavn':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.25" />
          <path d="M9.5 15.5c1.5 1.2 4.5.8 5-1.5.5-2.1-3.5-2.2-3.5-4.3 0-1.4 1.6-2.2 3.3-1.6" strokeLinecap="round" />
          <circle cx="15.2" cy="8.2" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'amazonMusic':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <path d="M5 16.5c4.2 2.8 9.8 2.8 14 0" strokeLinecap="round" />
          <path d="M17.2 15.2 19.5 16l-.6 2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7.5 12.5V8.8a4.5 4.5 0 0 1 9 0v3.7" strokeLinecap="round" />
          <rect x="6" y="11" width="2.5" height="3.2" rx="1" fill="currentColor" stroke="none" />
          <rect x="15.5" y="11" width="2.5" height="3.2" rx="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'instagramMusic':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="3.8" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'facebookMusic':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.5-1.46h1.5V4.45c-.26-.04-1.15-.11-2.2-.11-2.18 0-3.67 1.33-3.67 3.77v2.39H8.1v3h2.53V21h2.87Z" />
        </svg>
      );
    case 'deezer':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <rect x="3" y="16" width="3.5" height="2.2" rx="0.4" />
          <rect x="7.8" y="16" width="3.5" height="2.2" rx="0.4" />
          <rect x="12.6" y="16" width="3.5" height="2.2" rx="0.4" />
          <rect x="17.4" y="16" width="3.5" height="2.2" rx="0.4" />
          <rect x="7.8" y="12.6" width="3.5" height="2.2" rx="0.4" />
          <rect x="12.6" y="12.6" width="3.5" height="2.2" rx="0.4" />
          <rect x="17.4" y="12.6" width="3.5" height="2.2" rx="0.4" />
          <rect x="12.6" y="9.2" width="3.5" height="2.2" rx="0.4" />
          <rect x="17.4" y="9.2" width="3.5" height="2.2" rx="0.4" />
          <rect x="17.4" y="5.8" width="3.5" height="2.2" rx="0.4" />
        </svg>
      );
    case 'soundcloud':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M11.8 17.5h6.7a3 3 0 0 0 .4-5.97 4.5 4.5 0 0 0-8.66-1.17v7.14h1.56Zm-3.1-5.8v5.8h1.3v-6.4a4.4 4.4 0 0 0-1.3.6Zm-2.5 1.4v4.4h1.3v-5.1a3.2 3.2 0 0 0-1.3.7Zm-2.4 1.6v2.8H5v-3.5a2 2 0 0 0-1.2.7Z" />
        </svg>
      );
    case 'audiomack':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M3 13h2l2-5 3 9 2.5-11 2.5 9 2-4h4" />
        </svg>
      );
    case 'pandora':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M7 4h5.6c3.7 0 6.2 2.1 6.2 5.4 0 3.4-2.5 5.6-6.2 5.6H10.5V20H7V4Zm3.5 3v5h2c1.8 0 2.9-1 2.9-2.5S14.3 7 12.5 7h-2Z" />
        </svg>
      );
    case 'tidal':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M6 6.5 9 9.5 6 12.5 3 9.5l3-3Zm6 0 3 3-3 3-3-3 3-3Zm6 0 3 3-3 3-3-3 3-3Zm-6 6 3 3-3 3-3-3 3-3Z" />
        </svg>
      );
    case 'wynkMusic':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="m4 7 3.2 10L11 9.5l3.8 7.5L18 7" />
          <circle cx="19.5" cy="15.5" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'resso':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M10.5 8.5v7l5-3.5-5-3.5Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'shazam':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden="true">
          <path d="M10.2 14.8 7.8 12.4a3.4 3.4 0 0 1 0-4.8l2.5-2.5a3.4 3.4 0 0 1 4.8 4.8l-1.1 1.1" />
          <path d="m13.8 9.2 2.4 2.4a3.4 3.4 0 0 1 0 4.8l-2.5 2.5a3.4 3.4 0 0 1-4.8-4.8l1.1-1.1" />
        </svg>
      );
  }
}

export function SocialIcon({ id, className = 'w-5 h-5' }: { id: SocialPlatformId } & IconProps) {
  switch (id) {
    case 'youtube':
      return <PlatformIcon id="youtube" className={className} />;
    case 'instagram':
      return <PlatformIcon id="instagramMusic" className={className} />;
    case 'facebook':
      return <PlatformIcon id="facebookMusic" className={className} />;
    case 'spotify':
      return <PlatformIcon id="spotify" className={className} />;
    case 'twitter':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 3H21l-6.56 7.5L22 21h-5.95l-4.66-6.1L6.06 21H3.3l7.02-8.02L3 3h6.1l4.21 5.57L18.24 3Zm-1.04 16.2h1.65L8.22 4.71H6.45L17.2 19.2Z" />
        </svg>
      );
    case 'threads':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={className} aria-hidden="true">
          <path d="M19.2 11.4c-.3-4.3-3-7-7.1-7-4.5 0-7.6 3.3-7.6 7.6 0 4.5 3.1 7.6 7.7 7.6 2.7 0 4.8-.9 6.2-2.4" />
          <path d="M15.4 11.8c0 2.2-1.3 3.6-3.3 3.6-1.8 0-3-1.2-3-2.9 0-1.8 1.3-3 3.2-3 1.4 0 2.5.6 3 1.5.5.9.5 2.5.4 3.4-.1 1 .5 1.8 1.5 1.8 1.4 0 2.2-1.6 2.2-4.3" />
        </svg>
      );
    case 'snapchat':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3.5c-2.6 0-4.3 1.9-4.3 4.6v1.6c-.7-.2-1.3 0-1.5.5-.2.5.2 1 .8 1.2.4.1.6.4.4.8-.6 1.4-2 2.4-3.4 2.8-.4.1-.5.6-.2.9.9.7 2.1 1 3 1.2.2.6.6 1.1 1.4 1.2.9.1 1.7.7 3.8.7s2.9-.6 3.8-.7c.8-.1 1.2-.6 1.4-1.2.9-.2 2.1-.5 3-1.2.3-.3.2-.8-.2-.9-1.4-.4-2.8-1.4-3.4-2.8-.2-.4 0-.7.4-.8.6-.2 1-.7.8-1.2-.2-.5-.8-.7-1.5-.5V8.1C16.3 5.4 14.6 3.5 12 3.5Z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19.3 6.9a4.8 4.8 0 0 1-3.4-3.5V3h-3.1v12.1a2.7 2.7 0 1 1-1.9-2.6V9.3a5.8 5.8 0 1 0 5 5.8V9a7.8 7.8 0 0 0 4.5 1.4V7.3c-.4 0-.8-.1-1.1-.4Z" />
        </svg>
      );
    case 'website':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
        </svg>
      );
    case 'email':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );
  }
}
