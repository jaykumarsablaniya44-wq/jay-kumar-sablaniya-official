/**
 * ============================================================================
 * CENTRALIZED MUSIC & ARTIST CONFIGURATION — JAY KUMAR SABLANIYA
 * ============================================================================
 *
 * HOW TO UPDATE THIS WEBSITE:
 * 1. Official Artist Profiles (`artistProfiles`):
 *    Paste your exact artist profile URLs (never bare platform homepages).
 *    Example: "https://open.spotify.com/artist/YOUR_ARTIST_ID"
 *    Leaving any value as "" marks it NOT CONFIGURED and hides the button.
 *
 * 2. Individual Released Songs (`songs`):
 *    Each song has its own `platforms` object containing song-specific URLs.
 *    Never reuse the same track URL across different songs unless verified.
 *    Any platform set to "" is hidden automatically in both the song card
 *    and the "WHERE WOULD YOU LIKE TO LISTEN?" selector.
 *
 * 3. Validation Rules (enforced automatically by src/utils/linkValidation.ts):
 *    - Empty URL ("")           -> Hidden automatically
 *    - Generic homepage         -> Rejected (never navigates)
 *    - Placeholder text         -> Rejected (never navigates)
 *    - Search URL               -> Rejected (never navigates)
 *    - Wrong platform domain    -> Flagged & disabled
 * ============================================================================
 */

import heroPortraitImg from '../assets/images/hero_artist_portrait_1795971757931.jpg';
import coverLightUpSkyImg from '../assets/images/cover_light_up_sky_1795971758584.jpg';
import coverMidnightRagaImg from '../assets/images/cover_midnight_raga_1795971758607.jpg';
import coverEchoesDelhiImg from '../assets/images/cover_echoes_of_delhi_1795971759766.jpg';
import videoLightUpSkyImg from '../assets/images/video_light_up_sky_1795971759727.jpg';
import videoAcousticSessionImg from '../assets/images/video_acoustic_session_1795971760710.jpg';
import { isValidConfiguredUrl } from '../utils/linkValidation';

export type PlatformId =
  | 'spotify'
  | 'youtubeMusic'
  | 'youtube'
  | 'appleMusic'
  | 'jioSaavn'
  | 'amazonMusic'
  | 'instagramMusic'
  | 'facebookMusic'
  | 'deezer'
  | 'soundcloud'
  | 'audiomack'
  | 'pandora'
  | 'tidal'
  | 'wynkMusic'
  | 'resso'
  | 'shazam';

export type SocialPlatformId =
  | 'youtube'
  | 'instagram'
  | 'facebook'
  | 'spotify'
  | 'twitter'
  | 'threads'
  | 'snapchat'
  | 'tiktok'
  | 'website'
  | 'email';

export type ReleaseType =
  | 'Single'
  | 'Album'
  | 'EP'
  | 'Music Video'
  | 'DJ Mix'
  | 'Featured Song';

export interface PlatformProfileLink {
  id: PlatformId;
  name: string;
  /** Exact official artist profile URL on this platform, or "" when NOT CONFIGURED */
  url: string;
  expectedFormatHint: string;
}

export interface SongPlatforms {
  spotify?: string;
  youtube?: string;
  youtubeMusic?: string;
  appleMusic?: string;
  jiosaavn?: string;
  amazonMusic?: string;
  soundcloud?: string;
  deezer?: string;
  audiomack?: string;
  tidal?: string;
}

export interface SongRecord {
  id: string;
  title: string;
  artist: string;
  /** ISO release date (YYYY-MM-DD) used for accurate newest-first sorting */
  releaseDate: string;
  /** Human-readable release date displayed in the UI */
  displayReleaseDate: string;
  genre?: string;
  releaseType: ReleaseType;
  duration?: string;
  artwork?: string;
  artworkVariant?: 'horizon' | 'vinyl' | 'acoustic';
  description: string;
  /** Optional 11-character YouTube Video ID for privacy-enhanced embedded playback */
  youtubeEmbedId?: string;
  /** Song-specific streaming URLs (leave "" when not yet configured) */
  platforms: SongPlatforms;
}

export interface MusicVideoItem {
  id: string;
  title: string;
  releaseDate: string;
  duration: string;
  description: string;
  thumbnail: string;
  /** Exact official YouTube video URL (e.g. https://www.youtube.com/watch?v=...) or "" */
  youtubeUrl: string;
  /** Optional 11-character YouTube Video ID for embedded playback */
  youtubeEmbedId?: string;
}

export interface SocialLinkItem {
  id: SocialPlatformId;
  name: string;
  url: string;
  expectedFormatHint: string;
}

export interface ArtistConfig {
  artistName: string;
  artistTitle: string;
  artistType: string;
  location: string;
  tagline: string;
  artistBio: string[];
  profileImage: string;
  profileImageAlt: string;
  /** Official YouTube channel URL (e.g. https://www.youtube.com/@handle) or "" when NOT CONFIGURED */
  heroYoutubeWatchUrl: string;
  /** Official artist profiles — independent from individual song links */
  artistProfiles: PlatformProfileLink[];
  /** Complete catalog of released songs, sorted newest-first in the UI */
  songs: SongRecord[];
  /** Featured latest release ID (references Light Up The Sky) */
  latestReleaseId: string;
  musicVideos: MusicVideoItem[];
  socialLinks: SocialLinkItem[];
  contactEmail: {
    bookingEmail: string;
    businessEmail: string;
    collaborationEmail: string;
    locationLabel: string;
    responseNote: string;
  };
}

/** Maps song platform keys to canonical PlatformId values used by icons & validators */
export const SONG_PLATFORM_META: Array<{
  key: keyof SongPlatforms;
  platformId: PlatformId;
  name: string;
}> = [
  { key: 'spotify', platformId: 'spotify', name: 'Spotify' },
  { key: 'youtube', platformId: 'youtube', name: 'YouTube' },
  { key: 'youtubeMusic', platformId: 'youtubeMusic', name: 'YouTube Music' },
  { key: 'appleMusic', platformId: 'appleMusic', name: 'Apple Music' },
  { key: 'jiosaavn', platformId: 'jioSaavn', name: 'JioSaavn' },
  { key: 'amazonMusic', platformId: 'amazonMusic', name: 'Amazon Music' },
  { key: 'soundcloud', platformId: 'soundcloud', name: 'SoundCloud' },
  { key: 'deezer', platformId: 'deezer', name: 'Deezer' },
  { key: 'audiomack', platformId: 'audiomack', name: 'Audiomack' },
  { key: 'tidal', platformId: 'tidal', name: 'Tidal' },
];

/**
 * Helper to verify whether a link or email is validly configured.
 */
export function isConfiguredLink(value?: string | null): boolean {
  return Boolean(value && value.trim().length > 0);
}

export function getValidatedSongPlatforms(song: SongRecord) {
  return SONG_PLATFORM_META.filter(({ key, platformId }) =>
    isValidConfiguredUrl(song.platforms[key], platformId, 'song')
  ).map(({ key, platformId, name }) => ({
    key,
    platformId,
    name,
    url: song.platforms[key]!.trim(),
  }));
}

/**
 * ============================================================================
 * COMPLETE RELEASED SONGS DATA (NO INVENTED TRACKS, NO FAKE URLS)
 * Replace "" with the exact verified URL for each individual song.
 * ============================================================================
 */
const releasedSongs: SongRecord[] = [
  {
    id: 'light-up-the-sky',
    title: 'Light Up The Sky',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2026-08-18',
    displayReleaseDate: '18 August 2026',
    genre: 'Indian Independent / Pop',
    releaseType: 'Single',
    duration: '3:44',
    artwork: coverLightUpSkyImg,
    artworkVariant: 'horizon',
    description:
      'An emotive independent anthem pairing warm Indian vocal expression with widescreen nocturnal instrumentation and rising horizon dynamics.',
    youtubeEmbedId: '',
    platforms: {
      // NOT CONFIGURED — Paste exact track/video URLs for "Light Up The Sky" below
      spotify: '',
      youtube: '',
      youtubeMusic: '',
      appleMusic: '',
      jiosaavn: '',
      amazonMusic: '',
      soundcloud: '',
    },
  },
  {
    id: 'light-up-the-sky-visual',
    title: 'Light Up The Sky (Official Video)',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2026-08-18',
    displayReleaseDate: '18 August 2026',
    genre: 'Indian Independent / Visual',
    releaseType: 'Music Video',
    duration: '4:05',
    artwork: videoLightUpSkyImg,
    artworkVariant: 'horizon',
    description:
      'Cinematic performance visual shot under warm tungsten stage beams, highlighting the raw emotion behind the single.',
    youtubeEmbedId: '',
    platforms: {
      // NOT CONFIGURED — Paste exact music video URLs below
      youtube: '',
      youtubeMusic: '',
    },
  },
  {
    id: 'midnight-raga-sessions',
    title: 'Midnight Raga Sessions',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2026-05-14',
    displayReleaseDate: '14 May 2026',
    genre: 'Indie Fusion / Electronic',
    releaseType: 'EP',
    duration: '14:20',
    artwork: coverMidnightRagaImg,
    artworkVariant: 'vinyl',
    description:
      'A four-track late-night EP weaving soulful Hindustani melodic motifs into contemporary electronic and ambient textures.',
    youtubeEmbedId: '',
    platforms: {
      // NOT CONFIGURED — Paste exact EP URLs below
      spotify: '',
      youtubeMusic: '',
      appleMusic: '',
      jiosaavn: '',
      amazonMusic: '',
    },
  },
  {
    id: 'afterhours-indian-club-mix',
    title: 'Afterhours Indian Club Mix',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2026-02-02',
    displayReleaseDate: '02 February 2026',
    genre: 'Melodic House / DJ Mix',
    releaseType: 'DJ Mix',
    duration: '28:40',
    artworkVariant: 'vinyl',
    description:
      'Continuous late-night DJ set blending melodic house grooves, deep basslines, and signature independent vocal edits.',
    youtubeEmbedId: '',
    platforms: {
      // NOT CONFIGURED — Paste exact DJ Mix URLs below
      soundcloud: '',
      audiomack: '',
      youtube: '',
    },
  },
  {
    id: 'echoes-of-monsoon',
    title: 'Echoes of Monsoon',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2025-10-10',
    displayReleaseDate: '10 October 2025',
    genre: 'Indian Independent / Contemporary',
    releaseType: 'Album',
    duration: '36:15',
    artwork: coverEchoesDelhiImg,
    artworkVariant: 'horizon',
    description:
      'Full-length studio album chronicling city nights, rain-washed streets, solitude, and creative resilience across nine original compositions.',
    youtubeEmbedId: '',
    platforms: {
      // NOT CONFIGURED — Paste exact Album URLs below
      spotify: '',
      youtubeMusic: '',
      appleMusic: '',
      amazonMusic: '',
      jiosaavn: '',
    },
  },
  {
    id: 'unplugged-studio-tapes',
    title: 'Unplugged Studio Tapes',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2025-07-22',
    displayReleaseDate: '22 July 2025',
    genre: 'Acoustic / Singer-Songwriter',
    releaseType: 'Featured Song',
    duration: '4:12',
    artwork: videoAcousticSessionImg,
    artworkVariant: 'acoustic',
    description:
      'Stripped-back live vocal and acoustic guitar recording captured in a single room take with natural studio warmth.',
    youtubeEmbedId: '',
    platforms: {
      // NOT CONFIGURED — Paste exact track/session URLs below
      spotify: '',
      youtube: '',
      youtubeMusic: '',
      appleMusic: '',
    },
  },
];

export const artistConfig: ArtistConfig = {
  artistName: 'Jay Kumar Sablaniya',
  artistTitle: 'Official Music Artist',
  artistType: 'Independent Indian Singer, Music Artist, Songwriter and Creator',
  location: 'India',
  tagline: 'Music. Emotion. Identity.',

  artistBio: [
    'Jay Kumar Sablaniya is an independent Indian music artist creating music across different genres, emotions, and musical identities. His music represents creativity, passion, individuality, and the journey of an independent artist. Explore his latest releases and connect with his music across all major streaming platforms.',
  ],

  profileImage: heroPortraitImg,
  profileImageAlt: 'Jay Kumar Sablaniya — Independent Indian Music Artist portrait in studio',

  // NOT CONFIGURED — Paste your official YouTube Channel URL (e.g. "https://www.youtube.com/@JayKumarSablaniya")
  heroYoutubeWatchUrl: '',

  /**
   * VERIFIED OFFICIAL ARTIST PROFILE URLS
   * Every URL here must point directly to Jay Kumar Sablaniya's official artist profile.
   * Empty ("") or generic homepage URLs are automatically hidden from the UI.
   */
  artistProfiles: [
    {
      id: 'spotify',
      name: 'Spotify',
      url: '',
      expectedFormatHint: 'https://open.spotify.com/artist/<ARTIST_ID>',
    },
    {
      id: 'youtube',
      name: 'YouTube',
      url: '',
      expectedFormatHint: 'https://www.youtube.com/@<CHANNEL_HANDLE>',
    },
    {
      id: 'youtubeMusic',
      name: 'YouTube Music',
      url: '',
      expectedFormatHint: 'https://music.youtube.com/channel/<CHANNEL_ID>',
    },
    {
      id: 'appleMusic',
      name: 'Apple Music',
      url: '',
      expectedFormatHint: 'https://music.apple.com/artist/<SLUG>/<ID>',
    },
    {
      id: 'jioSaavn',
      name: 'JioSaavn',
      url: '',
      expectedFormatHint: 'https://www.jiosaavn.com/artist/<ARTIST_SLUG>/<ID>',
    },
    {
      id: 'amazonMusic',
      name: 'Amazon Music',
      url: '',
      expectedFormatHint: 'https://music.amazon.com/artists/<ARTIST_ID>',
    },
    {
      id: 'soundcloud',
      name: 'SoundCloud',
      url: '',
      expectedFormatHint: 'https://soundcloud.com/<USERNAME>',
    },
    {
      id: 'instagramMusic',
      name: 'Instagram',
      url: '',
      expectedFormatHint: 'https://www.instagram.com/<HANDLE>/',
    },
    {
      id: 'facebookMusic',
      name: 'Facebook',
      url: '',
      expectedFormatHint: 'https://www.facebook.com/<PAGE_NAME>',
    },
    {
      id: 'deezer',
      name: 'Deezer',
      url: '',
      expectedFormatHint: 'https://www.deezer.com/artist/<ID>',
    },
    {
      id: 'audiomack',
      name: 'Audiomack',
      url: '',
      expectedFormatHint: 'https://audiomack.com/<ARTIST_SLUG>',
    },
    {
      id: 'tidal',
      name: 'Tidal',
      url: '',
      expectedFormatHint: 'https://tidal.com/browse/artist/<ID>',
    },
    {
      id: 'pandora',
      name: 'Pandora',
      url: '',
      expectedFormatHint: 'https://www.pandora.com/artist/<SLUG>',
    },
    {
      id: 'wynkMusic',
      name: 'Wynk Music',
      url: '',
      expectedFormatHint: 'https://wynk.in/music/artist/<SLUG>/<ID>',
    },
    {
      id: 'shazam',
      name: 'Shazam',
      url: '',
      expectedFormatHint: 'https://www.shazam.com/artist/<SLUG>/<ID>',
    },
  ],

  songs: releasedSongs,
  latestReleaseId: 'light-up-the-sky',

  musicVideos: [
    {
      id: 'video-light-up-the-sky',
      title: 'Light Up The Sky — Official Music Video',
      releaseDate: '18 August 2026',
      duration: '4:05',
      description:
        'A nocturnal performance film capturing the solitude, warmth, and emotional lift of Light Up The Sky.',
      thumbnail: videoLightUpSkyImg,
      // NOT CONFIGURED — Paste exact YouTube video URL (e.g. "https://www.youtube.com/watch?v=...")
      youtubeUrl: '',
      // Optional 11-character YouTube Video ID for embedded playback
      youtubeEmbedId: '',
    },
    {
      id: 'video-acoustic-session',
      title: 'Unplugged Studio Session — Live Acoustic Take',
      releaseDate: '22 July 2025',
      duration: '4:18',
      description:
        'Intimate one-take acoustic vocal and guitar performance recorded live in studio under tungsten light.',
      thumbnail: videoAcousticSessionImg,
      // NOT CONFIGURED — Paste exact YouTube video URL (e.g. "https://www.youtube.com/watch?v=...")
      youtubeUrl: '',
      youtubeEmbedId: '',
    },
  ],

  /**
   * CONNECT WITH ME — OFFICIAL SOCIAL MEDIA PROFILES
   * Leave "" until your official profile URL is ready.
   */
  socialLinks: [
    {
      id: 'youtube',
      name: 'YouTube',
      url: '',
      expectedFormatHint: 'https://www.youtube.com/@<HANDLE>',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      url: '',
      expectedFormatHint: 'https://www.instagram.com/<HANDLE>/',
    },
    {
      id: 'facebook',
      name: 'Facebook',
      url: '',
      expectedFormatHint: 'https://www.facebook.com/<PAGE>',
    },
    {
      id: 'spotify',
      name: 'Spotify',
      url: '',
      expectedFormatHint: 'https://open.spotify.com/artist/<ID>',
    },
    {
      id: 'twitter',
      name: 'X / Twitter',
      url: '',
      expectedFormatHint: 'https://x.com/<HANDLE>',
    },
    {
      id: 'threads',
      name: 'Threads',
      url: '',
      expectedFormatHint: 'https://www.threads.net/@<HANDLE>',
    },
    {
      id: 'snapchat',
      name: 'Snapchat',
      url: '',
      expectedFormatHint: 'https://www.snapchat.com/add/<HANDLE>',
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      url: '',
      expectedFormatHint: 'https://www.tiktok.com/@<HANDLE>',
    },
    {
      id: 'website',
      name: 'Official Website',
      url: '',
      expectedFormatHint: 'https://your-custom-domain.com',
    },
    {
      id: 'email',
      name: 'Email',
      url: '',
      expectedFormatHint: 'mailto:booking@yourdomain.com',
    },
  ],

  contactEmail: {
    bookingEmail: '',
    businessEmail: '',
    collaborationEmail: '',
    locationLabel: 'Based in India · Available Worldwide',
    responseNote:
      'For live performances, sync licensing, press, and creative collaborations, add your official management or booking email in src/data/artistConfig.ts.',
  },
};
