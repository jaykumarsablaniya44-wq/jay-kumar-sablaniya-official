export type ReleaseType =
  | 'Single'
  | 'Album'
  | 'EP'
  | 'Music Video'
  | 'DJ Mix'
  | 'Featured Song';

export type VerificationStatus = 'verified' | 'unverified';

export type FallbackArtworkKey =
  | 'lightUpSky'
  | 'midnightRaga'
  | 'echoesDelhi'
  | 'videoLightUpSky'
  | 'videoAcoustic';

export interface SongPlatforms {
  spotify?: string;
  youtube?: string;
  youtubeMusic?: string;
  appleMusic?: string;
  jiosaavn?: string;
  amazonMusic?: string;
  audiomack?: string;
  soundcloud?: string;
  deezer?: string;
  tidal?: string;
}

export interface RawSongRecord {
  id: string;
  slug: string;
  title: string;
  artist: string;
  collaboratingArtists?: string;
  /** ISO release date (YYYY-MM-DD) used for accurate newest-first sorting */
  releaseDate: string;
  /** Human-readable release date displayed in the UI */
  displayReleaseDate: string;
  genre?: string;
  releaseType: ReleaseType;
  duration?: string;
  artwork?: string;
  fallbackArtworkKey?: FallbackArtworkKey;
  artworkVariant?: 'horizon' | 'vinyl' | 'acoustic';
  description: string;
  /** Optional 11-character YouTube Video ID for privacy-enhanced embedded playback */
  youtubeEmbedId?: string;
  /** Song-specific streaming URLs (leave "" when not yet verified/available) */
  platforms: SongPlatforms;
  verificationStatus: VerificationStatus;
  sourceUrls: string[];
}

/**
 * ============================================================================
 * VERIFIED RELEASED SONGS + UNVERIFIED ARCHIVE ENTRIES
 * Pure data module (shared by src/data/artistConfig.ts and vite.config.ts SEO
 * pre-rendering). All verified entries below were confirmed against live
 * Spotify, Apple Music, JioSaavn, YouTube, and Audiomack metadata belonging to
 * Jay Kumar Sablaniya.
 * ============================================================================
 */
export const rawCatalogSongs: RawSongRecord[] = [
  {
    id: 'krishna-aaya-mathura-wala',
    slug: 'krishna-aaya-mathura-wala',
    title: 'Krishna Aaya Mathura Wala',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2026-09-08',
    displayReleaseDate: '08 September 2026',
    genre: 'Devotional & Spiritual',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/3a/d0/93/3ad093ad-e541-0ea9-a56c-d6e9fd684e64/8447845095853.jpg/600x600bb.jpg',
    fallbackArtworkKey: 'midnightRaga',
    artworkVariant: 'horizon',
    description:
      'Devotional single released by Jay Kumar Sablaniya (℗ 2026 Jay Kumar Sablaniya) celebrating Shri Krishna.',
    platforms: {
      spotify: '',
      youtube: '',
      youtubeMusic: '',
      appleMusic:
        'https://music.apple.com/in/album/krishna-aaya-mathura-wala/6807948627?i=6807948630',
      jiosaavn: 'https://www.jiosaavn.com/album/krishna-aaya-mathura-wala/a3eTCBHFOFA',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://music.apple.com/in/album/krishna-aaya-mathura-wala/6807948627?i=6807948630',
      'https://www.jiosaavn.com/album/krishna-aaya-mathura-wala/a3eTCBHFOFA',
    ],
  },
  {
    id: 'light-up-the-sky',
    slug: 'light-up-the-sky',
    title: 'Light Up The Sky',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2026-08-18',
    displayReleaseDate: '18 August 2026',
    genre: 'Pop / Indian Independent',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8c/4f/12/8c4f1241-37fd-4dca-048c-49276ca1f0ea/8447721913929.jpg/600x600bb.jpg',
    fallbackArtworkKey: 'lightUpSky',
    artworkVariant: 'horizon',
    description:
      'Independent pop single by Jay Kumar Sablaniya (℗ 2026 Jay Kumar Sablaniya), verified across Spotify, Apple Music, and JioSaavn.',
    platforms: {
      spotify: 'https://open.spotify.com/track/7zJkBub1xR24WB6GXIzCmV',
      youtube: '',
      youtubeMusic: '',
      appleMusic: 'https://music.apple.com/in/album/light-up-the-sky/6798494105?i=6798494106',
      jiosaavn: 'https://www.jiosaavn.com/album/light-up-the-sky/qctjvuAvZk0',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://open.spotify.com/track/7zJkBub1xR24WB6GXIzCmV',
      'https://open.spotify.com/album/0GmXz25JBgOgZB91EF5c4H',
      'https://music.apple.com/in/album/light-up-the-sky/6798494105?i=6798494106',
      'https://www.jiosaavn.com/album/light-up-the-sky/qctjvuAvZk0',
    ],
  },
  {
    id: 'jai-bhim-bolo',
    slug: 'jai-bhim-bolo',
    title: 'जय भीम बोलों (Jai Bhim Bolo)',
    artist: 'Jay Kumar Sablaniya',
    collaboratingArtists: 'Hari Kishan Sablaniya & Sanatan Dharma Bhakti Hindu',
    releaseDate: '2026-01-23',
    displayReleaseDate: '23 January 2026',
    genre: 'Inspirational',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e5/9a/bb/e59abb3d-2f6b-850d-5a7f-e1d32cf0ceb0/5430439693477.png/600x600bb.jpg',
    fallbackArtworkKey: 'midnightRaga',
    artworkVariant: 'vinyl',
    description:
      'Inspirational single by Jay Kumar Sablaniya with Hari Kishan Sablaniya & Sanatan Dharma Bhakti Hindu (℗ 2026 Jay Kumar Sablaniya).',
    platforms: {
      spotify: '',
      youtube: '',
      youtubeMusic: '',
      appleMusic:
        'https://music.apple.com/in/album/%E0%A4%9C%E0%A4%AF-%E0%A4%AD-%E0%A4%AE-%E0%A4%AC-%E0%A4%B2/1871443442?i=1871443443',
      jiosaavn: '',
      amazonMusic: '',
      audiomack:
        'https://audiomack.com/jay-kumar-sablaniya-and-hari-kishan-sablaniya-1/song/jaya-bhima-bolom',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://music.apple.com/in/album/%E0%A4%9C%E0%A4%AF-%E0%A4%AD-%E0%A4%AE-%E0%A4%AC-%E0%A4%B2/1871443442?i=1871443443',
      'https://audiomack.com/jay-kumar-sablaniya-and-hari-kishan-sablaniya-1/song/jaya-bhima-bolom',
    ],
  },
  {
    id: 'siti-mare-chhora',
    slug: 'siti-mare-chhora',
    title: 'सीटी मारे छोरा (Rajasthani DJ Song 2026)',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2026-01-01',
    displayReleaseDate: '2026',
    genre: 'Rajasthani DJ / Folk',
    releaseType: 'Music Video',
    artwork: 'https://i.ytimg.com/vi/XRV_JGF5-cE/hqdefault.jpg',
    fallbackArtworkKey: 'videoLightUpSky',
    artworkVariant: 'horizon',
    description:
      'Official Rajasthani DJ music video published on Jay Kumar Sablaniya’s verified YouTube channel.',
    youtubeEmbedId: 'XRV_JGF5-cE',
    platforms: {
      spotify: '',
      youtube: 'https://www.youtube.com/watch?v=XRV_JGF5-cE',
      youtubeMusic: '',
      appleMusic: '',
      jiosaavn: '',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: ['https://www.youtube.com/watch?v=XRV_JGF5-cE'],
  },
  {
    id: 'tanha-safar',
    slug: 'tanha-safar',
    title: 'Tanha Safar',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2025-12-30',
    displayReleaseDate: '30 December 2025',
    genre: 'Pop',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cb/cc/70/cbcc707d-aeca-70e2-b639-bff3241116f0/9871160527635.png/600x600bb.jpg',
    fallbackArtworkKey: 'echoesDelhi',
    artworkVariant: 'horizon',
    description:
      'Emotional Hindi independent pop single written and released by Jay Kumar Sablaniya (℗ 2025 Jay Kumar Sablaniya).',
    platforms: {
      spotify: 'https://open.spotify.com/track/2VhydK8TIBihW7TEnzxSQa',
      youtube: '',
      youtubeMusic: '',
      appleMusic: 'https://music.apple.com/in/album/tanha-safar/1865127858?i=1865127861',
      jiosaavn: '',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://open.spotify.com/track/2VhydK8TIBihW7TEnzxSQa',
      'https://music.apple.com/in/album/tanha-safar/1865127858?i=1865127861',
    ],
  },
  {
    id: 'har-insan-hai-rootha',
    slug: 'har-insan-hai-rootha',
    title: 'हर इंसान है रूठा (Har Insan Hai Rootha)',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2025-12-27',
    displayReleaseDate: '27 December 2025',
    genre: 'Pop',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/75/2b/ee/752beee0-963d-c1bd-b827-f3f09f0af9f3/9871160529646.png/600x600bb.jpg',
    fallbackArtworkKey: 'echoesDelhi',
    artworkVariant: 'vinyl',
    description:
      'Reflective Hindi pop single by Jay Kumar Sablaniya (℗ 2025 Jay Kumar Sablaniya).',
    platforms: {
      spotify: '',
      youtube: '',
      youtubeMusic: '',
      appleMusic:
        'https://music.apple.com/in/album/%E0%A4%B9%E0%A4%B0-%E0%A4%87-%E0%A4%B8-%E0%A4%A8-%E0%A4%B9-%E0%A4%B0-%E0%A4%A0/1864495507?i=1864495508',
      jiosaavn: '',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://music.apple.com/in/album/%E0%A4%B9%E0%A4%B0-%E0%A4%87-%E0%A4%B8-%E0%A4%A8-%E0%A4%B9-%E0%A4%B0-%E0%A4%A0/1864495507?i=1864495508',
    ],
  },
  {
    id: 'teri-jawani-hai-2-0',
    slug: 'teri-jawani-hai-2-0',
    title: 'Teri Jawani Hai (2.0)',
    artist: 'Jay Kumar Sablaniya',
    collaboratingArtists: 'Hari Kishan Sablaniya',
    releaseDate: '2025-11-01',
    displayReleaseDate: '01 November 2025',
    genre: 'Pop',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0b/bd/47/0bbd4778-0219-22ec-ba33-aea4af73391e/9871160560540.png/600x600bb.jpg',
    fallbackArtworkKey: 'midnightRaga',
    artworkVariant: 'vinyl',
    description:
      'Updated 2.0 edition single by Jay Kumar Sablaniya and Hari Kishan Sablaniya (℗ 2025 Jay Kumar Sablaniya).',
    platforms: {
      spotify: '',
      youtube: '',
      youtubeMusic: '',
      appleMusic: 'https://music.apple.com/in/album/teri-jawani-hai-2-0/1850089967?i=1850089968',
      jiosaavn: '',
      amazonMusic: '',
      audiomack:
        'https://audiomack.com/jay-kumar-sablaniya-and-hari-kishan-sablaniya-1/song/teri-jawani-hai-20',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://music.apple.com/in/album/teri-jawani-hai-2-0/1850089967?i=1850089968',
      'https://audiomack.com/jay-kumar-sablaniya-and-hari-kishan-sablaniya-1/song/teri-jawani-hai-20',
    ],
  },
  {
    id: 'teri-jawani-hai',
    slug: 'teri-jawani-hai',
    title: 'Teri Jawani Hai',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2025-08-25',
    displayReleaseDate: '25 August 2025',
    genre: 'Pop',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/52/39/31/523931c3-3785-df80-a2a2-30b1ba54b954/9871160598574.png/600x600bb.jpg',
    fallbackArtworkKey: 'midnightRaga',
    artworkVariant: 'vinyl',
    description:
      'Original pop single released by Jay Kumar Sablaniya (℗ 2025 Jay Kumar Sablaniya).',
    platforms: {
      spotify: 'https://open.spotify.com/track/12IbvjnLvWcpEjcgKpc2KR',
      youtube: '',
      youtubeMusic: '',
      appleMusic: 'https://music.apple.com/in/album/teri-jawani-hai/1835336696?i=1835336697',
      jiosaavn: '',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://open.spotify.com/track/12IbvjnLvWcpEjcgKpc2KR',
      'https://music.apple.com/in/album/teri-jawani-hai/1835336696?i=1835336697',
    ],
  },
  {
    id: 'rakshabandhan-aaya-re',
    slug: 'rakshabandhan-aaya-re',
    title: 'रक्षाबंधन आया रे (Rakshabandhan Aaya Re)',
    artist: 'Jay Kumar Sablaniya',
    collaboratingArtists: 'Sanatan Dharma Bhakti Hindu & Hari Kishan Sablaniya',
    releaseDate: '2025-08-11',
    displayReleaseDate: '11 August 2025',
    genre: 'Pop / Cultural',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ed/9d/94/ed9d9441-6a3a-8384-dfc7-88cf70452bad/9871160605609.png/600x600bb.jpg',
    fallbackArtworkKey: 'lightUpSky',
    artworkVariant: 'horizon',
    description:
      'Festive cultural single celebrating Raksha Bandhan by Jay Kumar Sablaniya, Sanatan Dharma Bhakti Hindu & Hari Kishan Sablaniya.',
    platforms: {
      spotify: '',
      youtube: '',
      youtubeMusic: '',
      appleMusic:
        'https://music.apple.com/in/album/%E0%A4%B0%E0%A4%95-%E0%A4%B7-%E0%A4%AC-%E0%A4%A7%E0%A4%A8-%E0%A4%86%E0%A4%AF-%E0%A4%B0/1832404663?i=1832404664',
      jiosaavn: '',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://music.apple.com/in/album/%E0%A4%B0%E0%A4%95-%E0%A4%B7-%E0%A4%AC-%E0%A4%A7%E0%A4%A8-%E0%A4%86%E0%A4%AF-%E0%A4%B0/1832404663?i=1832404664',
    ],
  },
  {
    id: 'hanuman-ji-ki-mahima',
    slug: 'hanuman-ji-ki-mahima',
    title: 'हनुमान जी की महिमा (Hanuman Ji Ki Mahima)',
    artist: 'Jay Kumar Sablaniya',
    collaboratingArtists: 'Sanatan Dharma Bhakti Hindu & Hari Kishan Sablaniya',
    releaseDate: '2025-08-01',
    displayReleaseDate: '01 August 2025',
    genre: 'Devotional / Pop',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a7/4a/b9/a74ab992-1cf2-71da-d4d3-c6f3199b920a/9871160609768.png/600x600bb.jpg',
    fallbackArtworkKey: 'midnightRaga',
    artworkVariant: 'vinyl',
    description:
      'Devotional single dedicated to Lord Hanuman (℗ 2025 Jay Kumar Sablaniya).',
    platforms: {
      spotify: 'https://open.spotify.com/track/0mvb7k0cF7B73P1wPIkzK6',
      youtube: '',
      youtubeMusic: '',
      appleMusic:
        'https://music.apple.com/in/album/%E0%A4%B9%E0%A4%A8-%E0%A4%AE-%E0%A4%A8-%E0%A4%9C-%E0%A4%95-%E0%A4%AE%E0%A4%B9-%E0%A4%AE/1830422822?i=1830422823',
      jiosaavn: '',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://open.spotify.com/track/0mvb7k0cF7B73P1wPIkzK6',
      'https://music.apple.com/in/album/%E0%A4%B9%E0%A4%A8-%E0%A4%AE-%E0%A4%A8-%E0%A4%9C-%E0%A4%95-%E0%A4%AE%E0%A4%B9-%E0%A4%AE/1830422822?i=1830422823',
    ],
  },
  {
    id: 'naam-kamane-aaya',
    slug: 'naam-kamane-aaya',
    title: 'नाम कमाने आया (Naam Kamane Aaya)',
    artist: 'Jay Kumar Sablaniya',
    collaboratingArtists: 'Sanatan Dharma Bhakti Hindu & Hari Kishan Sablaniya',
    releaseDate: '2025-07-31',
    displayReleaseDate: '31 July 2025',
    genre: 'Pop',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/a5/34/0a/a5340a38-253d-6667-aa65-282a39311748/9871160610146.png/600x600bb.jpg',
    fallbackArtworkKey: 'echoesDelhi',
    artworkVariant: 'horizon',
    description:
      'Motivational single released by Jay Kumar Sablaniya, Sanatan Dharma Bhakti Hindu & Hari Kishan Sablaniya.',
    platforms: {
      spotify: '',
      youtube: '',
      youtubeMusic: '',
      appleMusic:
        'https://music.apple.com/in/album/%E0%A4%A8-%E0%A4%AE-%E0%A4%95%E0%A4%AE-%E0%A4%A8-%E0%A4%86%E0%A4%AF/1830208539?i=1830208540',
      jiosaavn: '',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://music.apple.com/in/album/%E0%A4%A8-%E0%A4%AE-%E0%A4%95%E0%A4%AE-%E0%A4%A8-%E0%A4%86%E0%A4%AF/1830208539?i=1830208540',
    ],
  },
  {
    id: 'kaal-bhairav-ki-nigah',
    slug: 'kaal-bhairav-ki-nigah',
    title: 'काल भैरव की निगाह (Kaal Bhairav Ki Nigah)',
    artist: 'Jay Kumar Sablaniya',
    collaboratingArtists: 'Sanatan Dharma Bhakti Hindu & Hari Kishan Sablaniya',
    releaseDate: '2025-07-26',
    displayReleaseDate: '26 July 2025',
    genre: 'Devotional / Pop',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f5/cc/ad/f5ccada3-223b-38c1-53d8-e608181b9abf/9871160612782.png/600x600bb.jpg',
    fallbackArtworkKey: 'midnightRaga',
    artworkVariant: 'vinyl',
    description:
      'Spiritual track verified across Spotify, Apple Music, and Audiomack (℗ 2025 Jay Kumar Sablaniya).',
    platforms: {
      spotify: 'https://open.spotify.com/track/78EEjyPc7FdYIOzztmSEK2',
      youtube: '',
      youtubeMusic: '',
      appleMusic:
        'https://music.apple.com/in/album/%E0%A4%95-%E0%A4%B2-%E0%A4%AD-%E0%A4%B0%E0%A4%B5-%E0%A4%95-%E0%A4%A8-%E0%A4%97-%E0%A4%B9/1829108559?i=1829108560',
      jiosaavn: '',
      amazonMusic: '',
      audiomack: 'https://audiomack.com/jay-kumar-sablaniya/song/kala-bhairava-ki-nigaha',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://open.spotify.com/track/78EEjyPc7FdYIOzztmSEK2',
      'https://music.apple.com/in/album/%E0%A4%95-%E0%A4%B2-%E0%A4%AD-%E0%A4%B0%E0%A4%B5-%E0%A4%95-%E0%A4%A8-%E0%A4%97-%E0%A4%B9/1829108559?i=1829108560',
      'https://audiomack.com/jay-kumar-sablaniya/song/kala-bhairava-ki-nigaha',
    ],
  },
  {
    id: 'hanuman-ka-hunkar',
    slug: 'hanuman-ka-hunkar',
    title: 'हनुमान का हुंकार (Hanuman Ka Hunkar)',
    artist: 'Jay Kumar Sablaniya',
    collaboratingArtists: 'Hari Kishan Sablaniya & Sanatan Dharma Bhakti Hindu',
    releaseDate: '2025-07-25',
    displayReleaseDate: '25 July 2025',
    genre: 'Devotional / Pop',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1c/c8/ec/1cc8ec01-4dfc-3e5a-8e1e-f1eb22b376d2/9871160613253.png/600x600bb.jpg',
    fallbackArtworkKey: 'midnightRaga',
    artworkVariant: 'vinyl',
    description:
      'High-energy devotional single by Hari Kishan Sablaniya, Jay Kumar Sablaniya & Sanatan Dharma Bhakti Hindu.',
    platforms: {
      spotify: 'https://open.spotify.com/track/5XxX8NpkXVsMaMf5h7ppsz',
      youtube: '',
      youtubeMusic: '',
      appleMusic:
        'https://music.apple.com/in/album/%E0%A4%B9%E0%A4%A8-%E0%A4%AE-%E0%A4%A8-%E0%A4%95-%E0%A4%B9-%E0%A4%95-%E0%A4%B0/1828889863?i=1828889864',
      jiosaavn: '',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://open.spotify.com/track/5XxX8NpkXVsMaMf5h7ppsz',
      'https://music.apple.com/in/album/%E0%A4%B9%E0%A4%A8-%E0%A4%AE-%E0%A4%A8-%E0%A4%95-%E0%A4%B9-%E0%A4%95-%E0%A4%B0/1828889863?i=1828889864',
    ],
  },
  {
    id: 'jai-parshuram-avtaar-hamara',
    slug: 'jai-parshuram-avtaar-hamara',
    title: 'जय परशुराम अवतार हमारा (Jai Parshuram Avtaar Hamara)',
    artist: 'Jay Kumar Sablaniya',
    collaboratingArtists: 'Sanatan Dharma Bhakti Hindu & Hari Kishan Sablaniya',
    releaseDate: '2025-07-24',
    displayReleaseDate: '24 July 2025',
    genre: 'Devotional / Pop',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3c/82/e3/3c82e36e-4308-7de9-0f1f-50b8949104b9/9871160613512.png/600x600bb.jpg',
    fallbackArtworkKey: 'midnightRaga',
    artworkVariant: 'vinyl',
    description:
      'Devotional single credited to Sanatan Dharma Bhakti Hindu, Jay Kumar Sablaniya & Hari Kishan Sablaniya (℗ 2025 Jay Kumar Sablaniya).',
    platforms: {
      spotify: 'https://open.spotify.com/track/3QIH9GamSU2F5nZI9JVXV5',
      youtube: '',
      youtubeMusic: '',
      appleMusic:
        'https://music.apple.com/in/album/%E0%A4%9C%E0%A4%AF-%E0%A4%AA%E0%A4%B0%E0%A4%B6-%E0%A4%B0-%E0%A4%AE-%E0%A4%85%E0%A4%B5%E0%A4%A4-%E0%A4%B0-%E0%A4%B9%E0%A4%AE-%E0%A4%B0/1828638835?i=1828638836',
      jiosaavn: '',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://open.spotify.com/track/3QIH9GamSU2F5nZI9JVXV5',
      'https://music.apple.com/in/album/%E0%A4%9C%E0%A4%AF-%E0%A4%AA%E0%A4%B0%E0%A4%B6-%E0%A4%B0-%E0%A4%AE-%E0%A4%85%E0%A4%B5%E0%A4%A4-%E0%A4%B0-%E0%A4%B9%E0%A4%AE-%E0%A4%B0/1828638835?i=1828638836',
    ],
  },
  {
    id: 'main-kali-ka-deewana-hun',
    slug: 'main-kali-ka-deewana-hun',
    title: 'Main Kali ka Deewana Hun',
    artist: 'Jay Kumar Sablaniya',
    collaboratingArtists: 'Sanatan Dharma Bhakti Hindu & Hari Kishan Sablaniya',
    releaseDate: '2025-07-24',
    displayReleaseDate: '24 July 2025',
    genre: 'Inspirational / Devotional',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d3/54/83/d3548378-a364-9c7c-c537-0ccf2624c275/9871160614038.png/600x600bb.jpg',
    fallbackArtworkKey: 'midnightRaga',
    artworkVariant: 'vinyl',
    description:
      'Inspirational devotional single (℗ 2025 Jay Kumar Sablaniya).',
    platforms: {
      spotify: '',
      youtube: '',
      youtubeMusic: '',
      appleMusic:
        'https://music.apple.com/in/album/main-kali-ka-deewana-hun/1828594535?i=1828594537',
      jiosaavn: '',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://music.apple.com/in/album/main-kali-ka-deewana-hun/1828594535?i=1828594537',
    ],
  },
  {
    id: 'yugon-ka-rahasya',
    slug: 'yugon-ka-rahasya',
    title: 'युगों का रहस्य – सतयुग से कलयुग तक',
    artist: 'Jay Kumar Sablaniya',
    collaboratingArtists: 'Sanatan Dharma Bhakti Hindu & Hari Kishan Sablaniya',
    releaseDate: '2025-07-24',
    displayReleaseDate: '24 July 2025',
    genre: 'Inspirational',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d6/c4/b1/d6c4b137-3bf8-0202-924f-d796686a6cff/9871160613499.png/600x600bb.jpg',
    fallbackArtworkKey: 'lightUpSky',
    artworkVariant: 'horizon',
    description:
      'Spiritual narrative track exploring the four Yugas (℗ 2025 Jay Kumar Sablaniya).',
    platforms: {
      spotify: 'https://open.spotify.com/track/5ewjffZw2OzkBOW6jqeKnq',
      youtube: '',
      youtubeMusic: '',
      appleMusic:
        'https://music.apple.com/in/album/%E0%A4%AF-%E0%A4%97-%E0%A4%95-%E0%A4%B0%E0%A4%B9%E0%A4%B8-%E0%A4%AF-%E0%A4%B8%E0%A4%A4%E0%A4%AF-%E0%A4%97-%E0%A4%B8-%E0%A4%95%E0%A4%B2%E0%A4%AF-%E0%A4%97-%E0%A4%A4%E0%A4%95/1828647198?i=1828647199',
      jiosaavn: '',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://open.spotify.com/track/5ewjffZw2OzkBOW6jqeKnq',
      'https://music.apple.com/in/album/%E0%A4%AF-%E0%A4%97-%E0%A4%95-%E0%A4%B0%E0%A4%B9%E0%A4%B8-%E0%A4%AF-%E0%A4%B8%E0%A4%A4%E0%A4%AF-%E0%A4%97-%E0%A4%B8-%E0%A4%95%E0%A4%B2%E0%A4%AF-%E0%A4%97-%E0%A4%A4%E0%A4%95/1828647198?i=1828647199',
    ],
  },
  {
    id: 'mere-mahadev-ka-mere-sar-par-haath-rahai',
    slug: 'mere-mahadev-ka-mere-sar-par-haath-rahai',
    title: 'Mere Mahadev Ka Mere Sar Par Haath Rahai',
    artist: 'Jay Kumar Sablaniya',
    collaboratingArtists: 'Hari Kishan Sablaniya',
    releaseDate: '2025-07-18',
    displayReleaseDate: '18 July 2025',
    genre: 'Devotional / Pop',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/31/5a/d5/315ad581-a3f5-35e6-5d42-9db96e1602e6/9871153794952.png/600x600bb.jpg',
    fallbackArtworkKey: 'midnightRaga',
    artworkVariant: 'vinyl',
    description:
      'Devotional collaboration by Jay Kumar Sablaniya & Hari Kishan Sablaniya (℗ 2025 Jay Kumar Sablaniya).',
    platforms: {
      spotify: 'https://open.spotify.com/track/0xIRm9bUK1oWW9zSx3If01',
      youtube: '',
      youtubeMusic: '',
      appleMusic:
        'https://music.apple.com/in/album/mere-mahadev-ka-mere-sar-par-haath-rahai/1827482003?i=1827482005',
      jiosaavn: '',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://open.spotify.com/track/0xIRm9bUK1oWW9zSx3If01',
      'https://music.apple.com/in/album/mere-mahadev-ka-mere-sar-par-haath-rahai/1827482003?i=1827482005',
    ],
  },
  {
    id: 'mere-mahadev-har-saans-me-shiv',
    slug: 'mere-mahadev-har-saans-me-shiv',
    title: 'Mere Mahadev (Har Saans Me Shiv)',
    artist: 'Jay Kumar Sablaniya',
    collaboratingArtists: 'Hari Kishan Sablaniya',
    releaseDate: '2025-07-18',
    displayReleaseDate: '18 July 2025',
    genre: 'Devotional / Pop',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/75/1b/b2/751bb244-3beb-3d37-d515-fddc3b1494dd/9871153795300.png/600x600bb.jpg',
    fallbackArtworkKey: 'midnightRaga',
    artworkVariant: 'vinyl',
    description:
      'Shiv bhakti single by Jay Kumar Sablaniya & Hari Kishan Sablaniya verified on Apple Music and Audiomack.',
    platforms: {
      spotify: '',
      youtube: '',
      youtubeMusic: '',
      appleMusic:
        'https://music.apple.com/in/album/mere-mahadev-har-saans-me-shiv/1827408299?i=1827408300',
      jiosaavn: '',
      amazonMusic: '',
      audiomack:
        'https://audiomack.com/jay-kumar-sablaniya-and-hari-kishan-sablaniya/song/mere-mahadev-har-saans-me-shiv',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://music.apple.com/in/album/mere-mahadev-har-saans-me-shiv/1827408299?i=1827408300',
      'https://audiomack.com/jay-kumar-sablaniya-and-hari-kishan-sablaniya/song/mere-mahadev-har-saans-me-shiv',
    ],
  },
  {
    id: 'jeen-bhawani-ki-jay-bolo',
    slug: 'jeen-bhawani-ki-jay-bolo',
    title: 'Jeen Bhawani Ki Jay Bolo',
    artist: 'Jay Kumar Sablaniya',
    collaboratingArtists: 'Hari Kishan Sablaniya',
    releaseDate: '2025-07-16',
    displayReleaseDate: '16 July 2025',
    genre: 'Devotional / Folk',
    releaseType: 'Single',
    fallbackArtworkKey: 'midnightRaga',
    artworkVariant: 'vinyl',
    description:
      'Devotional single by Jay Kumar Sablaniya and Hari Kishan Sablaniya verified on Spotify.',
    platforms: {
      spotify: 'https://open.spotify.com/track/1bOvrRQmlcJNMKIjClHcw7',
      youtube: '',
      youtubeMusic: '',
      appleMusic: '',
      jiosaavn: '',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: ['https://open.spotify.com/track/1bOvrRQmlcJNMKIjClHcw7'],
  },
  {
    id: 'mahadev-mere',
    slug: 'mahadev-mere',
    title: 'Mahadev Mere',
    artist: 'Jay Kumar Sablaniya',
    collaboratingArtists: 'Hari Kishan Sablaniya',
    releaseDate: '2025-07-15',
    displayReleaseDate: '15 July 2025',
    genre: 'Devotional / Pop',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/29/0a/78/290a78b7-080f-7747-41db-990dd37c8cea/5430439703916.png/600x600bb.jpg',
    fallbackArtworkKey: 'midnightRaga',
    artworkVariant: 'vinyl',
    description:
      'Devotional single by Jay Kumar Sablaniya & Hari Kishan Sablaniya (℗ 2025 Jay Kumar Sablaniya).',
    platforms: {
      spotify: '',
      youtube: '',
      youtubeMusic: '',
      appleMusic: 'https://music.apple.com/in/album/mahadev-mere/1826742428?i=1826742429',
      jiosaavn: '',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: ['https://music.apple.com/in/album/mahadev-mere/1826742428?i=1826742429'],
  },
  {
    id: 'mahadev-mere-mahadev-mere',
    slug: 'mahadev-mere-mahadev-mere',
    title: 'Mahadev Mere Mahadev Mere',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2025-02-18',
    displayReleaseDate: '18 February 2025',
    genre: 'Folk / Devotional',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c0/16/d1/c016d186-44bb-13dc-6913-a2a9549c0487/5430439761497.png/600x600bb.jpg',
    fallbackArtworkKey: 'midnightRaga',
    artworkVariant: 'vinyl',
    description:
      'Folk devotional single released by Jay Kumar Sablaniya (℗ 2025 Jay Kumar Sablaniya).',
    platforms: {
      spotify: 'https://open.spotify.com/track/120Vvr3SzAmzXXafomEKXs',
      youtube: '',
      youtubeMusic: '',
      appleMusic:
        'https://music.apple.com/in/album/mahadev-mere-mahadev-mere/1796998885?i=1796998887',
      jiosaavn: '',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://open.spotify.com/track/120Vvr3SzAmzXXafomEKXs',
      'https://music.apple.com/in/album/mahadev-mere-mahadev-mere/1796998885?i=1796998887',
    ],
  },
  {
    id: 'rah-gaya',
    slug: 'rah-gaya',
    title: 'Rah Gaya',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2024-07-17',
    displayReleaseDate: '17 July 2024',
    genre: 'Classical / Independent',
    releaseType: 'Single',
    artwork:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/e0/7f/03/e07f035a-2735-bfa0-f79b-3a49bbe22236/5063381277787_cover.jpg/600x600bb.jpg',
    fallbackArtworkKey: 'echoesDelhi',
    artworkVariant: 'acoustic',
    description:
      'Debut verified streaming single by Jay Kumar Sablaniya (℗ 2024 Jay Kumar Sablaniya), available across Spotify, Apple Music, and JioSaavn.',
    platforms: {
      spotify: 'https://open.spotify.com/track/03TOWgrsbO1rQjV40wXrLj',
      youtube: '',
      youtubeMusic: '',
      appleMusic: 'https://music.apple.com/in/album/rah-gaya/1756894798?i=1756894800',
      jiosaavn: 'https://www.jiosaavn.com/song/rah-gaya/JDwtVkRodF4',
      amazonMusic: '',
      audiomack: '',
    },
    verificationStatus: 'verified',
    sourceUrls: [
      'https://open.spotify.com/track/03TOWgrsbO1rQjV40wXrLj',
      'https://music.apple.com/in/album/rah-gaya/1756894798?i=1756894800',
      'https://www.jiosaavn.com/song/rah-gaya/JDwtVkRodF4',
    ],
  },

  /**
   * UNVERIFIED ENTRIES (Preserved from earlier project structure; NOT published publicly
   * until verified platform URLs are added and verificationStatus is set to 'verified')
   */
  {
    id: 'light-up-the-sky-visual',
    slug: 'light-up-the-sky-official-video',
    title: 'Light Up The Sky (Official Video)',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2026-08-18',
    displayReleaseDate: '18 August 2026',
    genre: 'Indian Independent / Visual',
    releaseType: 'Music Video',
    fallbackArtworkKey: 'videoLightUpSky',
    artworkVariant: 'horizon',
    description: 'Official video entry awaiting verified YouTube video link.',
    platforms: {},
    verificationStatus: 'unverified',
    sourceUrls: [],
  },
  {
    id: 'midnight-raga-sessions',
    slug: 'midnight-raga-sessions',
    title: 'Midnight Raga Sessions',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2026-05-14',
    displayReleaseDate: '14 May 2026',
    genre: 'Indie Fusion / Electronic',
    releaseType: 'EP',
    fallbackArtworkKey: 'midnightRaga',
    artworkVariant: 'vinyl',
    description: 'Unverified catalog placeholder pending official streaming metadata.',
    platforms: {},
    verificationStatus: 'unverified',
    sourceUrls: [],
  },
  {
    id: 'afterhours-indian-club-mix',
    slug: 'afterhours-indian-club-mix',
    title: 'Afterhours Indian Club Mix',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2026-02-02',
    displayReleaseDate: '02 February 2026',
    genre: 'Melodic House / DJ Mix',
    releaseType: 'DJ Mix',
    artworkVariant: 'vinyl',
    description: 'Unverified catalog placeholder pending official streaming metadata.',
    platforms: {},
    verificationStatus: 'unverified',
    sourceUrls: [],
  },
  {
    id: 'echoes-of-monsoon',
    slug: 'echoes-of-monsoon',
    title: 'Echoes of Monsoon',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2025-10-10',
    displayReleaseDate: '10 October 2025',
    genre: 'Indian Independent / Contemporary',
    releaseType: 'Album',
    fallbackArtworkKey: 'echoesDelhi',
    artworkVariant: 'horizon',
    description: 'Unverified catalog placeholder pending official streaming metadata.',
    platforms: {},
    verificationStatus: 'unverified',
    sourceUrls: [],
  },
  {
    id: 'unplugged-studio-tapes',
    slug: 'unplugged-studio-tapes',
    title: 'Unplugged Studio Tapes',
    artist: 'Jay Kumar Sablaniya',
    releaseDate: '2025-07-22',
    displayReleaseDate: '22 July 2025',
    genre: 'Acoustic / Singer-Songwriter',
    releaseType: 'Featured Song',
    fallbackArtworkKey: 'videoAcoustic',
    artworkVariant: 'acoustic',
    description: 'Unverified catalog placeholder pending official streaming metadata.',
    platforms: {},
    verificationStatus: 'unverified',
    sourceUrls: [],
  },
];
