import type { PlatformId, SocialPlatformId } from '../data/artistConfig';

export type LinkValidationStatus =
  | 'valid'
  | 'empty'
  | 'placeholder'
  | 'generic-homepage'
  | 'search-url'
  | 'wrong-domain'
  | 'invalid-format';

export type LinkKind = 'profile' | 'song' | 'video' | 'social' | 'email' | 'website';

export interface LinkValidationResult {
  valid: boolean;
  status: LinkValidationStatus;
  reason?: string;
}

const PLACEHOLDER_MARKERS = [
  'placeholder',
  'username',
  'repository',
  'your_',
  'your-',
  'example.com',
  'yourdomain',
  'not configured',
  'todo',
  'changeme',
  'replace_with',
  '<',
  '>',
];

const EXPECTED_PLATFORM_DOMAINS: Record<PlatformId, string[]> = {
  spotify: ['open.spotify.com', 'spotify.com', 'spotify.link'],
  youtubeMusic: ['music.youtube.com'],
  youtube: ['youtube.com', 'www.youtube.com', 'youtu.be', 'm.youtube.com'],
  appleMusic: ['music.apple.com', 'itunes.apple.com'],
  jioSaavn: ['jiosaavn.com', 'www.jiosaavn.com', 'saavn.com'],
  amazonMusic: ['music.amazon.com', 'music.amazon.in', 'amazon.com', 'amazon.in'],
  instagramMusic: ['instagram.com', 'www.instagram.com'],
  facebookMusic: ['facebook.com', 'www.facebook.com', 'fb.watch'],
  deezer: ['deezer.com', 'www.deezer.com', 'deezer.page.link'],
  soundcloud: ['soundcloud.com', 'www.soundcloud.com', 'on.soundcloud.com'],
  audiomack: ['audiomack.com', 'www.audiomack.com'],
  pandora: ['pandora.com', 'www.pandora.com'],
  tidal: ['tidal.com', 'listen.tidal.com'],
  wynkMusic: ['wynk.in', 'www.wynk.in'],
  resso: ['resso.com', 'www.resso.com', 'm.resso.com'],
  shazam: ['shazam.com', 'www.shazam.com'],
};

const EXPECTED_SOCIAL_DOMAINS: Record<Exclude<SocialPlatformId, 'email' | 'website'>, string[]> = {
  youtube: ['youtube.com', 'www.youtube.com', 'youtu.be', 'm.youtube.com'],
  instagram: ['instagram.com', 'www.instagram.com'],
  facebook: ['facebook.com', 'www.facebook.com'],
  spotify: ['open.spotify.com', 'spotify.com'],
  twitter: ['x.com', 'www.x.com', 'twitter.com', 'www.twitter.com'],
  threads: ['threads.net', 'www.threads.net', 'threads.com'],
  snapchat: ['snapchat.com', 'www.snapchat.com', 't.snapchat.com'],
  tiktok: ['tiktok.com', 'www.tiktok.com'],
};

/**
 * Checks whether a URL is a bare platform homepage (e.g. "https://open.spotify.com" or "https://www.youtube.com/")
 * rather than a specific artist profile, channel, or song URL.
 */
function isGenericPlatformHomepage(parsed: URL): boolean {
  const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
  const cleanPath = parsed.pathname.replace(/\/+$/, '');
  const hasQuery = Array.from(parsed.searchParams.keys()).length > 0;

  if (!cleanPath && !hasQuery) {
    return true;
  }

  // Platform-specific generic landing paths without an artist/song identifier
  if (host === 'wynk.in' && cleanPath === '/music') {
    return true;
  }
  if (host === 'music.apple.com' && /^\/[a-z]{2}(\/browse|\/listen-now|\/radio)?$/i.test(cleanPath)) {
    return true;
  }
  if (host === 'open.spotify.com' && /^\/(browse|search|intl-[a-z-]+)?$/i.test(cleanPath)) {
    return true;
  }
  if ((host === 'youtube.com' || host === 'music.youtube.com') && /^\/(feed|explore|shorts|music)?$/i.test(cleanPath) && !hasQuery) {
    return true;
  }

  return false;
}

function isSearchUrl(parsed: URL): boolean {
  const pathLower = parsed.pathname.toLowerCase();
  if (pathLower.startsWith('/search') || pathLower.startsWith('/results')) {
    return true;
  }
  const searchKeys = ['q', 'query', 'search_query', 'k'];
  return searchKeys.some((key) => parsed.searchParams.has(key));
}

function matchesAllowedDomain(hostname: string, allowedDomains: string[]): boolean {
  const cleanHost = hostname.toLowerCase();
  return allowedDomains.some(
    (domain) => cleanHost === domain || cleanHost.endsWith(`.${domain}`)
  );
}

/**
 * Validates any configured URL or email before allowing it to render as a clickable link.
 * - Empty URL -> invalid ('empty') -> hidden in UI
 * - Placeholder URL -> invalid ('placeholder') -> never navigate
 * - Bare platform homepage -> invalid ('generic-homepage') -> never navigate
 * - Search results URL -> invalid ('search-url') -> never navigate
 * - Wrong domain for platform -> invalid ('wrong-domain') -> flagged & disabled
 */
export function validatePlatformUrl(
  rawValue: string | undefined | null,
  platformId?: PlatformId | SocialPlatformId,
  kind: LinkKind = 'profile'
): LinkValidationResult {
  if (!rawValue || !rawValue.trim()) {
    return { valid: false, status: 'empty', reason: 'URL is not configured.' };
  }

  const trimmed = rawValue.trim();
  const lower = trimmed.toLowerCase();

  if (PLACEHOLDER_MARKERS.some((marker) => lower.includes(marker))) {
    return {
      valid: false,
      status: 'placeholder',
      reason: 'Placeholder URL detected. Replace with a verified official link.',
    };
  }

  if (kind === 'email' || platformId === 'email') {
    const emailCandidate = lower.startsWith('mailto:') ? trimmed.slice(7).trim() : trimmed;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailCandidate)) {
      return { valid: false, status: 'invalid-format', reason: 'Invalid email address format.' };
    }
    return { valid: true, status: 'valid' };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, status: 'invalid-format', reason: 'Malformed URL.' };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { valid: false, status: 'invalid-format', reason: 'Only HTTP/HTTPS URLs are permitted.' };
  }

  if (isSearchUrl(parsed)) {
    return {
      valid: false,
      status: 'search-url',
      reason: 'Search result URLs are not allowed. Use a direct profile or song URL.',
    };
  }

  if (kind !== 'website' && isGenericPlatformHomepage(parsed)) {
    return {
      valid: false,
      status: 'generic-homepage',
      reason: 'Generic platform homepage detected. Use your exact official profile or track URL.',
    };
  }

  // Verify domain matches the declared platform when platformId is provided
  if (platformId && platformId !== 'website') {
    const expectedDomains =
      platformId in EXPECTED_PLATFORM_DOMAINS
        ? EXPECTED_PLATFORM_DOMAINS[platformId as PlatformId]
        : EXPECTED_SOCIAL_DOMAINS[platformId as Exclude<SocialPlatformId, 'email' | 'website'>];

    if (expectedDomains && !matchesAllowedDomain(parsed.hostname, expectedDomains)) {
      return {
        valid: false,
        status: 'wrong-domain',
        reason: `URL domain (${parsed.hostname}) does not match ${platformId}.`,
      };
    }
  }

  // Video validation: ensure YouTube watch or youtu.be link has a video identifier
  if (kind === 'video') {
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    const cleanPath = parsed.pathname.replace(/\/+$/, '');
    const hasVideoParam = parsed.searchParams.has('v');
    const isShortOrEmbed =
      host === 'youtu.be'
        ? cleanPath.length > 1
        : cleanPath.startsWith('/shorts/') || cleanPath.startsWith('/embed/') || cleanPath.startsWith('/live/');

    if (!hasVideoParam && !isShortOrEmbed) {
      return {
        valid: false,
        status: 'invalid-format',
        reason: 'YouTube video URL must point to a specific video (watch?v=... or youtu.be/...).',
      };
    }
  }

  return { valid: true, status: 'valid' };
}

export function isValidConfiguredUrl(
  rawValue: string | undefined | null,
  platformId?: PlatformId | SocialPlatformId,
  kind: LinkKind = 'profile'
): boolean {
  return validatePlatformUrl(rawValue, platformId, kind).valid;
}

export function isValidYoutubeEmbedId(embedId: string | undefined | null): boolean {
  if (!embedId || !embedId.trim()) return false;
  return /^[a-zA-Z0-9_-]{11}$/.test(embedId.trim());
}

/**
 * Flags duplicate song URLs reused across distinct songs in the catalog.
 */
export function findDuplicateSongUrls<
  T extends { id: string; title: string; platforms: Partial<Record<PlatformId, string>> }
>(songs: T[]): Record<string, string[]> {
  const seen = new Map<string, { songId: string; title: string }>();
  const duplicatesBySongId: Record<string, string[]> = {};

  for (const song of songs) {
    for (const [platform, rawUrl] of Object.entries(song.platforms)) {
      const check = validatePlatformUrl(rawUrl, platform as PlatformId, 'song');
      if (!check.valid || !rawUrl) continue;

      const normalized = rawUrl.trim().replace(/\/+$/, '').toLowerCase();
      const existing = seen.get(normalized);
      if (existing && existing.songId !== song.id) {
        duplicatesBySongId[song.id] = [
          ...(duplicatesBySongId[song.id] ?? []),
          `${platform} URL matches "${existing.title}"`,
        ];
      } else {
        seen.set(normalized, { songId: song.id, title: song.title });
      }
    }
  }

  return duplicatesBySongId;
}
