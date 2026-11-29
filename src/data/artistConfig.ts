/**
 * ============================================================================
 * CENTRALIZED VERIFIED ARTIST & DISCOGRAPHY DATABASE — JAY KUMAR SABLANIYA
 * ============================================================================
 *
 * Every release and official profile in this file is tracked with:
 * - `verificationStatus`: 'verified' | 'unverified'
 *   Only 'verified' releases are published automatically on the public website.
 * - `sourceUrls`: Direct official source URLs used to verify artist identity,
 *   credits (℗ Jay Kumar Sablaniya), release dates, and track URLs.
 * - `slug`: Used for SEO-friendly individual song URLs (/music/<slug>).
 *
 * HOW TO UPDATE OR ADD LINKS:
 * 1. Official Artist Profiles (`artistProfiles`):
 *    Add or update exact artist profile URLs (never bare platform homepages).
 * 2. Songs (`songs`):
 *    Add exact song-specific URLs in `platforms` and set
 *    `verificationStatus: 'verified'` once confirmed.
 * 3. Empty strings ("") are automatically hidden by src/utils/linkValidation.ts.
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

import {
  rawCatalogSongs,
  type FallbackArtworkKey,
  type RawSongRecord,
  type ReleaseType,
  type SongPlatforms,
  type VerificationStatus,
} from './catalogData';

export type { ReleaseType, SongPlatforms, VerificationStatus };

export interface PlatformProfileLink {
  id: PlatformId;
  name: string;
  /** Exact official artist profile URL on this platform, or "" when NOT CONFIGURED */
  url: string;
  verificationStatus: VerificationStatus;
  expectedFormatHint: string;
}

export interface SongRecord extends Omit<RawSongRecord, 'fallbackArtworkKey'> {
  fallbackArtwork?: string;
}

export interface MusicVideoItem {
  id: string;
  title: string;
  releaseDate: string;
  duration?: string;
  description: string;
  thumbnail: string;
  fallbackThumbnail?: string;
  youtubeUrl: string;
  youtubeEmbedId?: string;
  verificationStatus: VerificationStatus;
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
  /** Verified Official YouTube Channel URL */
  heroYoutubeWatchUrl: string;
  /** Official verified artist profiles — independent from individual song links */
  artistProfiles: PlatformProfileLink[];
  /** Complete catalog of discovered & existing songs (filtered by verificationStatus in UI) */
  songs: SongRecord[];
  /** Featured latest verified release ID */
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
  { key: 'audiomack', platformId: 'audiomack', name: 'Audiomack' },
  { key: 'soundcloud', platformId: 'soundcloud', name: 'SoundCloud' },
  { key: 'deezer', platformId: 'deezer', name: 'Deezer' },
  { key: 'tidal', platformId: 'tidal', name: 'Tidal' },
];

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

export function getPublishedSongs(songs: SongRecord[]): SongRecord[] {
  return songs.filter((song) => song.verificationStatus === 'verified');
}

const FALLBACK_ARTWORK_MAP: Record<FallbackArtworkKey, string> = {
  lightUpSky: coverLightUpSkyImg,
  midnightRaga: coverMidnightRagaImg,
  echoesDelhi: coverEchoesDelhiImg,
  videoLightUpSky: videoLightUpSkyImg,
  videoAcoustic: videoAcousticSessionImg,
};

const catalogSongs: SongRecord[] = rawCatalogSongs.map(
  ({ fallbackArtworkKey, ...song }) => {
    const fallbackArtwork = fallbackArtworkKey
      ? FALLBACK_ARTWORK_MAP[fallbackArtworkKey]
      : undefined;
    return {
      ...song,
      artwork: song.artwork || fallbackArtwork,
      fallbackArtwork,
    };
  }
);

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

  // Verified official YouTube channel handle
  heroYoutubeWatchUrl: 'https://www.youtube.com/@JaykumarSablaniya',

  /**
   * VERIFIED OFFICIAL ARTIST PROFILE URLS
   * Populated only with URLs confirmed to belong to Jay Kumar Sablaniya.
   * Platforms without a verified public URL remain "" (NOT CONFIGURED) and hidden.
   */
  artistProfiles: [
    {
      id: 'spotify',
      name: 'Spotify',
      url: 'https://open.spotify.com/artist/7CrIQrHC80R64mlXwMjcLn',
      verificationStatus: 'verified',
      expectedFormatHint: 'https://open.spotify.com/artist/<ARTIST_ID>',
    },
    {
      id: 'youtube',
      name: 'YouTube',
      url: 'https://www.youtube.com/@JaykumarSablaniya',
      verificationStatus: 'verified',
      expectedFormatHint: 'https://www.youtube.com/@<CHANNEL_HANDLE>',
    },
    {
      id: 'youtubeMusic',
      name: 'YouTube Music',
      url: '',
      verificationStatus: 'unverified',
      expectedFormatHint: 'https://music.youtube.com/channel/<CHANNEL_ID>',
    },
    {
      id: 'appleMusic',
      name: 'Apple Music',
      url: 'https://music.apple.com/in/artist/jay-kumar-sablaniya/1756894799',
      verificationStatus: 'verified',
      expectedFormatHint: 'https://music.apple.com/artist/<SLUG>/<ID>',
    },
    {
      id: 'jioSaavn',
      name: 'JioSaavn',
      url: 'https://www.jiosaavn.com/artist/jay-kumar-sablaniya-songs/9aN0tU6jl2I',
      verificationStatus: 'verified',
      expectedFormatHint: 'https://www.jiosaavn.com/artist/<ARTIST_SLUG>/<ID>',
    },
    {
      id: 'audiomack',
      name: 'Audiomack',
      url: 'https://audiomack.com/jay-kumar-sablaniya',
      verificationStatus: 'verified',
      expectedFormatHint: 'https://audiomack.com/<ARTIST_SLUG>',
    },
    {
      id: 'amazonMusic',
      name: 'Amazon Music',
      url: '',
      verificationStatus: 'unverified',
      expectedFormatHint: 'https://music.amazon.com/artists/<ARTIST_ID>',
    },
    {
      id: 'soundcloud',
      name: 'SoundCloud',
      url: '',
      verificationStatus: 'unverified',
      expectedFormatHint: 'https://soundcloud.com/<USERNAME>',
    },
    {
      id: 'instagramMusic',
      name: 'Instagram',
      url: '',
      verificationStatus: 'unverified',
      expectedFormatHint: 'https://www.instagram.com/<HANDLE>/',
    },
    {
      id: 'facebookMusic',
      name: 'Facebook',
      url: '',
      verificationStatus: 'unverified',
      expectedFormatHint: 'https://www.facebook.com/<PAGE_NAME>',
    },
    {
      id: 'deezer',
      name: 'Deezer',
      url: '',
      verificationStatus: 'unverified',
      expectedFormatHint: 'https://www.deezer.com/artist/<ID>',
    },
    {
      id: 'tidal',
      name: 'Tidal',
      url: '',
      verificationStatus: 'unverified',
      expectedFormatHint: 'https://tidal.com/browse/artist/<ID>',
    },
  ],

  songs: catalogSongs,
  latestReleaseId: 'light-up-the-sky',

  musicVideos: [
    {
      id: 'video-siti-mare-chhora',
      title: 'सीटी मारे छोरा — Rajasthani DJ Song 2026 | Jay Kumar Sablaniya',
      releaseDate: '2026',
      description:
        'Official music video published on Jay Kumar Sablaniya’s official YouTube channel.',
      thumbnail: 'https://i.ytimg.com/vi/XRV_JGF5-cE/hqdefault.jpg',
      fallbackThumbnail: videoLightUpSkyImg,
      youtubeUrl: 'https://www.youtube.com/watch?v=XRV_JGF5-cE',
      youtubeEmbedId: 'XRV_JGF5-cE',
      verificationStatus: 'verified',
    },
  ],

  socialLinks: [
    {
      id: 'youtube',
      name: 'YouTube',
      url: 'https://www.youtube.com/@JaykumarSablaniya',
      expectedFormatHint: 'https://www.youtube.com/@<HANDLE>',
    },
    {
      id: 'spotify',
      name: 'Spotify',
      url: 'https://open.spotify.com/artist/7CrIQrHC80R64mlXwMjcLn',
      expectedFormatHint: 'https://open.spotify.com/artist/<ID>',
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
    locationLabel: 'Rajasthan, India · Available Worldwide',
    responseNote:
      'For live performances, sync licensing, press, and creative collaborations, add your official management or booking email in src/data/artistConfig.ts.',
  },
};
